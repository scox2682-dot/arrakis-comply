import { PLANS, TRIAL } from "@/config/plans";
import type { Org } from "./demo-store";
import { checksThisMonth, useDB } from "./demo-store";

type DB = ReturnType<typeof useDB>;

/** Plan limits. Returns null when allowed, or a reason string when blocked. */
export function usageGate(db: DB, org: Org): { blocked: string | null; label: string } {
  if (org.plan === "trial") {
    const used = db.checks.filter((c) => c.orgId === org.id).length;
    const daysLeft = Math.ceil((new Date(org.trialEndsAt).getTime() - Date.now()) / 864e5);
    const label = `Free trial: ${Math.max(0, TRIAL.checks - used)} of ${TRIAL.checks} checks left · ${Math.max(0, daysLeft)} day${daysLeft === 1 ? "" : "s"} left`;
    if (daysLeft <= 0) return { blocked: "Your free trial has ended. Choose a plan to keep checking.", label };
    if (used >= TRIAL.checks) return { blocked: `You've used all ${TRIAL.checks} free-trial checks. Choose a plan to keep checking.`, label };
    return { blocked: null, label };
  }
  const plan = PLANS.find((p) => p.id === org.plan)!;
  const used = checksThisMonth(db, org.id);
  if (plan.checksPerMonth === null) return { blocked: null, label: `${plan.name} plan · unlimited checks (${used} this month)` };
  const label = `${plan.name} plan · ${used} of ${plan.checksPerMonth} checks used this month`;
  if (used >= plan.checksPerMonth) return { blocked: `You've reached your ${plan.checksPerMonth} checks for this month. Upgrade to Pro for unlimited checks.`, label };
  return { blocked: null, label };
}

export function approvalWorkflowEnabled(org: Org) {
  if (org.plan === "trial") return true; // trial shows the full experience
  return PLANS.find((p) => p.id === org.plan)!.approvalWorkflow;
}
