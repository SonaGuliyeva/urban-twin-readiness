import { COMMERCIAL_PRICES, coverageCost, type Currency } from "@/data/commercial-prices";

/**
 * Indicative data cost for the summary for decision-makers.
 *
 * Only what can be derived from published figures is estimated: open satellite data cost
 * nothing to license, and commercial imagery is priced from resellers' list prices
 * (commercial-prices.ts). Staff time is deliberately not estimated: no published benchmark of
 * person-days or cost for a city pilot was found, and the effort depends on in-house skills.
 * The evidence that skills and budget, not data, are the main barriers is cited in EVIDENCE.
 */
export const USD_TO_EUR = 0.9; // indicative, used only to add up prices quoted in US dollars

function toEur(v: number, c: Currency) {
  return c === "€" ? v : v * USD_TO_EUR;
}

/** One coverage of the area with each priced commercial product (cheapest option of each). */
export function commercialCoverageEur(names: string[], areaKm2?: number): number | undefined {
  if (!areaKm2 || names.length === 0) return undefined;
  let total = 0;
  for (const name of names) {
    const p = COMMERCIAL_PRICES[name];
    if (!p) continue;
    const costs = p.options
      .map((o) => {
        const kind = o.archive !== undefined ? "archive" : "newImage";
        const c = coverageCost(o, areaKm2, kind);
        return c === undefined ? undefined : toEur(c, o.currency);
      })
      .filter((c): c is number => c !== undefined);
    if (costs.length) total += Math.min(...costs);
  }
  return total;
}

/** Rounds a cost to two significant figures, so a range does not look falsely precise. */
export function roundCost(v: number) {
  if (v < 1000) return Math.round(v / 50) * 50;
  const mag = 10 ** (Math.floor(Math.log10(v)) - 1);
  return Math.round(v / mag) * mag;
}

/**
 * Published survey results shown in the summary. Checked December 2026.
 */
export const EVIDENCE = {
  europe: {
    cite: "Filippi & Aiello 2025",
    url: "https://doi.org/10.3390/urbansci9110489",
    // 25 local and regional authorities in 17 EU countries, 2025
    skillsPct: 68,
    budgetPct: 48,
    n: 25,
  },
  italy: {
    cite: "Filippi & Aiello 2025",
    url: "https://doi.org/10.3390/su17010145",
    // Italian regions, metropolitan cities and capitals; 107 complete answers
    untrainedPct: 79,
    municipalitiesOutsourcePct: 77,
  },
};
