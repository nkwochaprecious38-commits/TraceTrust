export type PaidPlanId = "starter" | "professional" | "enterprise";
export type PlanId = "free" | PaidPlanId;

export interface Plan {
  id: PlanId;
  name: string;
  priceUsd: number; // per month; 0 for free
  tracesPerMonth: number;
  projects: number;
  seats: number;
  checkoutUrl?: string;
  blurb: string;
  features: string[];
}

// Prices match the three Selar subscription pages ($47, $57, $97 per month).
// Usage limits are working defaults chosen by the developer, NOT supplied by the business. Confirm before launch.
export const PLANS: Record<PlanId, Plan> = {
  free: {
    id: "free", name: "Free", priceUsd: 0, tracesPerMonth: 5_000, projects: 1, seats: 1,
    blurb: "Try TraceTrust on a side project or a first agent.",
    features: ["5,000 traces / month", "1 project", "1 seat", "7-day trace retention"],
  },
  starter: {
    id: "starter", name: "Starter", priceUsd: 47, tracesPerMonth: 100_000, projects: 3, seats: 3,
    checkoutUrl: process.env.NEXT_PUBLIC_PLAN_LINK_STARTER,
    blurb: "For small teams shipping their first production agents.",
    features: ["100,000 traces / month", "3 projects", "3 seats", "30-day trace retention", "Email support"],
  },
  professional: {
    id: "professional", name: "Professional", priceUsd: 57, tracesPerMonth: 500_000, projects: 10, seats: 10,
    checkoutUrl: process.env.NEXT_PUBLIC_PLAN_LINK_PROFESSIONAL,
    blurb: "For teams that need more volume, projects and history.",
    features: ["500,000 traces / month", "10 projects", "10 seats", "90-day trace retention", "Priority support"],
  },
  enterprise: {
    id: "enterprise", name: "Enterprise", priceUsd: 97, tracesPerMonth: 2_000_000, projects: 50, seats: 50,
    checkoutUrl: process.env.NEXT_PUBLIC_PLAN_LINK_ENTERPRISE,
    blurb: "For organisations running many agents at scale.",
    features: ["2,000,000 traces / month", "50 projects", "50 seats", "1-year trace retention", "Dedicated support channel"],
  },
};

export const PAID_PLANS: PaidPlanId[] = ["starter", "professional", "enterprise"];

export function planByAmount(usd: number): PaidPlanId | null {
  const hit = PAID_PLANS.find((p) => PLANS[p].priceUsd === Math.round(usd));
  return hit ?? null;
}

export function isPlanId(v: unknown): v is PlanId {
  return typeof v === "string" && v in PLANS;
}
