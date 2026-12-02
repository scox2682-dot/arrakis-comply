import type { CheckResult } from "./types";
import { SeverityBadge } from "@/components/status";

export function FindingsList({ result, print = false }: { result: CheckResult; print?: boolean }) {
  const violations = result.findings.filter((f) => f.kind === "violation");
  const confirms = result.findings.filter((f) => f.kind === "confirm");
  const box = print ? "border border-gray-300 rounded p-3 break-inside-avoid" : "rounded-lg border border-navy-700 bg-navy-950/60 p-4";
  const muted = print ? "text-gray-600" : "text-sand-300";
  return (
    <div className="space-y-6">
      <section>
        <h3 className="mb-2 font-semibold">Flagged issues ({violations.length})</h3>
        {violations.length === 0 && <p className={`text-sm ${muted}`}>No rule conflicts found.</p>}
        <div className="space-y-3">
          {violations.map((f, i) => (
            <div key={i} className={box}>
              <div className="flex flex-wrap items-center gap-2">
                <SeverityBadge severity={f.severity} />
                <span className="font-medium">{f.ruleTitle}</span>
                <span className={`text-xs ${muted}`}>{f.ruleId} · {f.citation}</span>
              </div>
              <p className="mt-2 text-sm"><b>Why:</b> {f.why}</p>
              <p className={`mt-1 text-sm ${muted}`}><b>Where:</b> {f.location}</p>
              <p className="mt-1 text-sm"><b>Suggested fix:</b> {f.suggestedFix}</p>
            </div>
          ))}
        </div>
      </section>
      {confirms.length > 0 && (
        <section>
          <h3 className="mb-2 font-semibold">Please confirm before approving ({confirms.length})</h3>
          <ul className={`space-y-2 text-sm ${print ? "" : ""}`}>
            {confirms.map((f, i) => (
              <li key={i} className={box}>
                <span className="font-medium">☐ {f.ruleTitle}</span> <span className={`text-xs ${muted}`}>({f.citation})</span>
                <div className={`mt-1 ${muted}`}>{f.why}</div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
