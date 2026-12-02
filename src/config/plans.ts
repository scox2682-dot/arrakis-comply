/** Pricing lives here. Stripe price IDs get attached in Phase 5. */
export type PlanId = "trial" | "starter" | "pro" | "multi";

export interface Plan {
  id: PlanId;
  name: string;
  monthly: number; // USD
  checksPerMonth: number | null; // null = unlimited
  maxUsers: number | null;
  approvalWorkflow: boolean;
  multiLocation: boolean;
  blurb: string;
  features: string[];
}

export const ANNUAL_DISCOUNT = 0.2;
export const TRIAL = { days: 7, checks: 3 };

export const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    monthly: 149,
    checksPerMonth: 25,
    maxUsers: 2,
    approvalWorkflow: false,
    multiLocation: false,
    blurb: "For a single shop getting its marketing in order.",
    features: ["25 checks / month", "Ads & Labels Checker", "Audit log + PDF reports", "Up to 2 users"],
  },
  {
    id: "pro",
    name: "Pro",
    monthly: 299,
    checksPerMonth: null,
    maxUsers: null,
    approvalWorkflow: true,
    multiLocation: false,
    blurb: "For teams that want a real review-and-approve process.",
    features: ["Unlimited checks", "Approval workflow", "Unlimited users", "Monthly compliance summary"],
  },
  {
    id: "multi",
    name: "Multi-location",
    monthly: 499,
    checksPerMonth: null,
    maxUsers: null,
    approvalWorkflow: true,
    multiLocation: true,
    blurb: "For operators running several licenses or locations.",
    features: ["Everything in Pro", "Multiple locations", "Per-location reporting", "Priority support"],
  },
];

export const annualPrice = (monthly: number) => Math.round(monthly * 12 * (1 - ANNUAL_DISCOUNT));
