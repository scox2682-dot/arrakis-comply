import type { CheckResult, Finding, Rule, RuleSet } from "./types";

/**
 * DEMO ENGINE: a simple rule/keyword scan driven entirely by the rule-set data.
 * It reads TEXT only. In production this is replaced by the Claude vision+text
 * reviewer (same input, same CheckResult output), so the UI does not change.
 */
export interface AnalyzeInput {
  text: string;
  channel: string;
  hasImage: boolean;
  businessName: string;
  licenseNumber: string;
}

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9%]+/g, " ").replace(/\s+/g, " ").trim();
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function snippet(text: string, index: number, len: number) {
  const start = Math.max(0, index - 30);
  const end = Math.min(text.length, index + len + 30);
  return `${start > 0 ? "…" : ""}${text.slice(start, end).replace(/\s+/g, " ")}${end < text.length ? "…" : ""}`;
}

function applies(rule: Rule, channel: string) {
  const isPkg = channel === "packaging";
  if (isPkg && rule.appliesTo === "advertising") return false;
  if (!isPkg && rule.appliesTo === "packaging") return false;
  return rule.channels.includes("all") || rule.channels.includes(channel);
}

function base(rule: Rule, kind: Finding["kind"], why: string, location: string): Finding {
  return {
    ruleId: rule.id,
    ruleTitle: rule.title,
    citation: rule.citation,
    severity: kind === "confirm" ? "low" : rule.severity,
    kind,
    why,
    location,
    suggestedFix: rule.suggestedFix,
  };
}

export function analyzeDemo(input: AnalyzeInput, ruleSet: RuleSet): CheckResult {
  const { text, channel, hasImage } = input;
  const findings: Finding[] = [];
  const notes: string[] = [];
  const nText = norm(text);
  const noText = nText.length === 0;

  if (hasImage) {
    notes.push(
      "Demo mode reviews the text you typed. The uploaded image is attached to the record, but its contents (characters, consumption, warning size) are reviewed by the AI engine once it is connected. Please inspect the image yourself."
    );
  }

  for (const rule of ruleSet.rules) {
    if (!applies(rule, channel)) continue;
    const d = rule.detect;

    if (d.requiresWarning) {
      const w = norm(ruleSet.requiredWarning);
      if (nText.includes(w)) {
        // present - fine
      } else if (/pregnant|under (21|twenty one)|out of reach of children/.test(nText)) {
        findings.push(base(rule, "violation", "A warning is present but does not match the required wording exactly.", "Text: warning sentence"));
      } else if (noText && hasImage) {
        findings.push(base(rule, "confirm", "No text was entered, so the warning could not be checked. Confirm the exact warning appears in the image.", "Image"));
      } else {
        findings.push(base(rule, "violation", "The required warning was not found.", "Entire ad"));
      }
    }

    if (d.requiresBusinessIdentity) {
      const missing: string[] = [];
      const name = norm(input.businessName);
      if (name && !nText.includes(name)) missing.push("business name");
      const lic = input.licenseNumber.trim();
      const hasLic = lic ? text.toLowerCase().includes(lic.toLowerCase()) : /(licen[cs]e|lic\.?|reg(istration)?)\s*(no\.?|number|#)?\s*[:#]?\s*[a-z0-9-]{5,}/i.test(text);
      if (!hasLic) missing.push("license/registration number");
      if (missing.length) {
        if (noText && hasImage) {
          findings.push(base(rule, "confirm", `Confirm the image shows your ${missing.join(" and ")}.`, "Image"));
        } else {
          findings.push(base(rule, "violation", `Missing: ${missing.join(" and ")}.`, "Entire ad"));
        }
      }
    }

    const hits: { term: string; idx: number; len: number }[] = [];
    for (const kw of d.keywords ?? []) {
      const m = new RegExp(`\\b${esc(kw)}\\b`, "i").exec(text);
      if (m) hits.push({ term: m[0], idx: m.index, len: m[0].length });
    }
    for (const p of d.patterns ?? []) {
      const m = new RegExp(p, "i").exec(text);
      if (m) hits.push({ term: m[0], idx: m.index, len: m[0].length });
    }
    if (hits.length) {
      const terms = Array.from(new Set(hits.map((h) => `"${h.term}"`))).slice(0, 5).join(", ");
      findings.push(base(rule, "violation", `Found ${terms}, which may conflict with this rule.`, `Text: ${snippet(text, hits[0].idx, hits[0].len)}`));
    } else if (d.alwaysOnChannels?.includes(channel)) {
      findings.push(base(rule, "confirm", rule.description, "Placement"));
    }

    if (d.edibleLimits) {
      const per = /(\d+(?:\.\d+)?)\s?mg\s*(?:thc\s*)?(?:per|\/|each|a)\s*(serving|piece|gummy|chew|square|dose)/i.exec(text);
      const all = Array.from(text.matchAll(/(\d+(?:\.\d+)?)\s?mg/gi)).map((m) => parseFloat(m[1]));
      if (per && parseFloat(per[1]) > d.edibleLimits.perServingMg) {
        findings.push(base(rule, "violation", `${per[0]} exceeds ${d.edibleLimits.perServingMg} mg per serving.`, `Text: ${snippet(text, per.index, per[0].length)}`));
      } else if (all.some((n) => n > d.edibleLimits!.perPackageMg)) {
        findings.push(base(rule, "violation", `A total over ${d.edibleLimits.perPackageMg} mg THC per package was found.`, "Text"));
      }
    }

    if (d.reminder) findings.push(base(rule, "confirm", d.reminder, "Placement / layout"));
  }

  const violations = findings.filter((f) => f.kind === "violation");
  const status = violations.some((f) => f.severity === "high")
    ? "high_risk"
    : violations.length
    ? "needs_changes"
    : "likely_compliant";

  const summary =
    status === "likely_compliant"
      ? "No rule conflicts were found in the text. Review the confirmation items before approving."
      : `${violations.length} possible issue${violations.length === 1 ? "" : "s"} found. Review each one and fix before publishing.`;

  return { status, summary, findings, engine: "demo-rules", ruleSetVersion: ruleSet.version, analyzedAt: new Date().toISOString(), notes };
}
