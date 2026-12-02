export const ACTION_LABEL: Record<string, string> = {
  "org.created": "Organization created",
  "org.updated": "Organization profile updated",
  "module.enabled": "Module turned on",
  "module.disabled": "Module turned off",
  "member.added": "Team member added",
  "member.role_changed": "Role changed",
  "member.removed": "Team member removed",
  "billing.plan_changed": "Plan changed",
  "check.submitted": "Check submitted",
  "check.ai_result": "AI review completed",
  "check.approved": "Approved",
  "check.rejected": "Rejected",
  "report.exported": "PDF report opened",
};
export const actionLabel = (a: string) => ACTION_LABEL[a] ?? a;
