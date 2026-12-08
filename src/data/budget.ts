import type { BudgetLevel, CostClass } from "@/data/types";

/**
 * Budget levels for commercial satellite data. The levels describe how a city would buy data,
 * not an amount of money: prices depend on the provider, the area, the licence and negotiation,
 * so the tool shows a relative cost class (€ / €€ / €€€) instead of prices.
 */
export const BUDGET_OPTIONS: { id: BudgetLevel; title: string; desc: string }[] = [
  {
    id: "none",
    title: "Open data only",
    desc: "No spending. Free satellite data such as Copernicus and Landsat.",
  },
  {
    id: "pilot",
    title: "A one-off purchase for a pilot",
    desc: "Buy archive imagery or a single acquisition over one district.",
  },
  {
    id: "subscription",
    title: "An annual subscription",
    desc: "Regular commercial imagery for ongoing monitoring.",
  },
  {
    id: "programme",
    title: "A city-wide programme",
    desc: "Commercial imagery for the whole city, including tasking on demand during events.",
  },
];

export const BUDGET_ORDER: BudgetLevel[] = ["none", "pilot", "subscription", "programme"];

export function budgetRank(b: BudgetLevel): number {
  return BUDGET_ORDER.indexOf(b);
}

/** Reads the budget from a link. Older links used budget=true, read as the widest level. */
export function parseBudget(v: unknown): BudgetLevel {
  if (v === true || v === "true") return "programme";
  return typeof v === "string" && (BUDGET_ORDER as string[]).includes(v)
    ? (v as BudgetLevel)
    : "none";
}

export const BUDGET_LABEL: Record<BudgetLevel, string> = Object.fromEntries(
  BUDGET_OPTIONS.map((o) => [o.id, o.title]),
) as Record<BudgetLevel, string>;

export const COST_CLASS_LABEL: Record<CostClass, string> = { 1: "€", 2: "€€", 3: "€€€" };
