import { COMMERCIAL_PRICES, coverageCost, type Currency } from "@/data/commercial-prices";

/**
 * Indicative first-year cost of a pilot, for the summary for decision-makers.
 *
 * This is a simple, transparent rule of thumb, not a quotation. Open satellite data cost nothing
 * to license, so the main cost of a pilot is the time of the people who download, process and
 * link the data to the objects of the twin. The assumptions below are shown on the page and
 * should be adapted to local rates; they are the author's working estimates for an Italian city
 * working with an external specialist (the Turin pilot needed a comparable effort).
 */
export const COST_ASSUMPTIONS = {
  /** Project set-up: object IDs, data catalogue, choice of platform, pilot area. */
  setupDays: 15,
  /** Download, process, check and link one open dataset the city does not hold yet. */
  daysPerNewDataset: 8,
  /** Link to the twin a dataset the city already holds. */
  daysPerHeldDataset: 3,
  /** Blended daily rate of a GIS analyst or external specialist, in euro. */
  dayRateEur: 400,
  /** Share of one person's working time given to the pilot. */
  staffShare: 0.5,
  workingDaysPerMonth: 20,
  /** Indicative exchange rate used only to add up prices quoted in US dollars. */
  usdToEur: 0.9,
};

export interface PilotEstimate {
  personDays: number;
  staffCostEur: number;
  months: number;
  /** One coverage of the area with each priced commercial product (cheapest option of each). */
  commercialEur?: number;
}

function toEur(v: number, c: Currency) {
  return c === "€" ? v : v * COST_ASSUMPTIONS.usdToEur;
}

export function estimatePilot({
  newDatasets,
  heldDatasets,
  commercialNames = [],
  areaKm2,
}: {
  newDatasets: number;
  heldDatasets: number;
  commercialNames?: string[];
  areaKm2?: number;
}): PilotEstimate {
  const a = COST_ASSUMPTIONS;
  const personDays =
    a.setupDays + newDatasets * a.daysPerNewDataset + heldDatasets * a.daysPerHeldDataset;
  const months = Math.max(1, Math.ceil(personDays / (a.staffShare * a.workingDaysPerMonth)));

  let commercialEur: number | undefined;
  if (areaKm2 && commercialNames.length > 0) {
    commercialEur = 0;
    for (const name of commercialNames) {
      const p = COMMERCIAL_PRICES[name];
      if (!p) continue;
      const costs = p.options
        .map((o) => {
          const kind = o.archive !== undefined ? "archive" : "newImage";
          const c = coverageCost(o, areaKm2, kind);
          return c === undefined ? undefined : toEur(c, o.currency);
        })
        .filter((c): c is number => c !== undefined);
      if (costs.length) commercialEur += Math.min(...costs);
    }
  }

  return {
    personDays,
    staffCostEur: personDays * a.dayRateEur,
    months,
    commercialEur,
  };
}

/** Rounds a cost to two significant figures, for a range that does not look falsely precise. */
export function roundCost(v: number) {
  if (v < 1000) return Math.round(v / 50) * 50;
  const mag = 10 ** (Math.floor(Math.log10(v)) - 1);
  return Math.round(v / mag) * mag;
}
