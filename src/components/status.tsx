import { Badge } from "./ui";
import type { OverallStatus, Severity } from "@/modules/ads-labels/types";
import { STATUS_LABEL } from "@/modules/ads-labels/types";
import type { CheckStatus, Role } from "@/lib/demo-store";

export function ResultBadge({ status }: { status: OverallStatus }) {
  const tone = status === "likely_compliant" ? "green" : status === "needs_changes" ? "amber" : "red";
  return <Badge tone={tone}>{STATUS_LABEL[status]}</Badge>;
}
export function SeverityBadge({ severity }: { severity: Severity }) {
  return <Badge tone={severity === "high" ? "red" : severity === "medium" ? "amber" : "neutral"}>{severity}</Badge>;
}
export function ApprovalBadge({ status }: { status: CheckStatus }) {
  if (status === "approved") return <Badge tone="green">✓ Approved</Badge>;
  if (status === "rejected") return <Badge tone="red">✕ Rejected</Badge>;
  return <Badge tone="blue">Awaiting approval</Badge>;
}
export const ROLE_LABEL: Record<Role, string> = { owner: "Owner", approver: "Approver", member: "Member" };
