export type Severity = "high" | "medium" | "low";

export interface Rule {
  id: string;
  title: string;
  description: string;
  citation: string;
  sourceUrl: string;
  severity: Severity;
  appliesTo: "advertising" | "packaging" | "both";
  channels: string[]; // "all" or channel ids
  detect: {
    keywords?: string[];
    patterns?: string[];
    reminder?: string;
    alwaysOnChannels?: string[];
    requiresWarning?: boolean;
    requiresBusinessIdentity?: boolean;
    edibleLimits?: { perServingMg: number; perPackageMg: number };
  };
  sourceVerified: boolean;
  needsLegalReview: boolean;
  suggestedFix: string;
}

export interface RuleSet {
  state: string;
  name: string;
  version: string;
  effectiveNote: string;
  requiredWarning: string;
  rules: Rule[];
}

export type OverallStatus = "likely_compliant" | "needs_changes" | "high_risk";

export interface Finding {
  ruleId: string;
  ruleTitle: string;
  citation: string;
  severity: Severity;
  kind: "violation" | "confirm"; // confirm = a human must verify something
  why: string;
  location: string;
  suggestedFix: string;
}

export interface CheckResult {
  status: OverallStatus;
  summary: string;
  findings: Finding[];
  engine: "demo-rules" | "claude";
  model?: string;
  ruleSetVersion: string;
  analyzedAt: string;
  notes: string[];
}

export const STATUS_LABEL: Record<OverallStatus, string> = {
  likely_compliant: "Likely compliant",
  needs_changes: "Needs changes",
  high_risk: "High risk",
};
