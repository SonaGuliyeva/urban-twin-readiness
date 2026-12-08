export type ImplementationLevel =
  | "status"
  | "informative"
  | "predictive"
  | "optimisation"
  | "autonomous";

export type Priority = "essential" | "recommended" | "optional";

export type SourceType = "satellite" | "ground" | "open-data" | "administrative";

/**
 * Satellite EO contribution to an objective (direct / indirect follows the IAEG-SDGs WGGI
 * distinction reported in the ESA EO Compendium for the SDGs, 2020; partial is added here).
 */
export type EoFit = "direct" | "indirect" | "partial";

export interface PolicyObjective {
  id: string;
  label: string;
  /** Challenge group (Srinivas): Urban risks, Water, Air, Land, Waste, Food security, Energy, Mobility */
  theme: string;
  /** Table and problem area in Srinivas the objective comes from */
  source?: string;
  /** SDG 11 target the objective maps to */
  sdg?: string;
  /** How well satellite data can support the objective (draft judgement) */
  eoFit?: EoFit;
  /** Older objective ids whose data lists are merged into this one */
  alsoUses?: string[];
}

/** Whether a dataset is openly available or needs a commercial budget. */
export type DataCost = "free" | "commercial";

/**
 * How much the city can spend on commercial satellite data.
 *   none         = open data only
 *   pilot        = a one-off purchase (archive imagery or a single acquisition over a pilot area)
 *   subscription = an annual subscription for regular monitoring
 *   programme    = a city-wide programme, including tasking on demand during events
 */
export type BudgetLevel = "none" | "pilot" | "subscription" | "programme";

/** Relative cost of a commercial product: 1 = €, 2 = €€, 3 = €€€ (no prices). */
export type CostClass = 1 | 2 | 3;

export interface Dataset {
  name: string;
  description: string;
  source: SourceType;
  priority: Priority;
  examples: string[];
  provider?: string;
  resolution?: string;
  access?: string;
  /** "free" (open data) by default; "commercial" when it needs a budget. */
  cost?: DataCost;
  /** Commercial only: lowest budget level at which the product becomes realistic. */
  minBudget?: BudgetLevel;
  /** Commercial only: relative cost class. */
  costClass?: CostClass;
  /** Commercial only: what it improves compared with the open data. */
  improves?: string;
  /** Commercial only: how it is bought at each budget level. */
  purchase?: Partial<Record<Exclude<BudgetLevel, "none">, string>>;
}

export interface OpenSpatialLayer {
  name: string;
  description: string;
  provider: string;
  coverage: string;
  access: string;
  url: string;
}

export type Hazard = "flood" | "drought";

export interface EOSensorFamily {
  family: string;
  missions: string[];
  resolution: string;
  roles: { hazard: Hazard; description: string }[];
  scale: string;
  limitations: string;
}

export interface EOIndicator {
  group: "Hydrological" | "Biophysical" | "Meteorological";
  indicator: string;
  flood: string | null;
  drought: string | null;
  sources: string[];
}

export interface TurinSegment {
  id: number;
  street: string;
  lst: number;
  ndviAir: number;
  imperviousPct: number;
  distRiverM: number;
  envStressed: boolean;
  droughtStressed: boolean;
  thermalStressed: boolean;
}

export interface CaseStudy {
  name: string;
  city: string;
  summary: string;
  relatedObjectives: string[];
  source: string;
}

export interface EOService {
  name: string;
  scope: "Global" | "Regional" | "National/Local";
  hazards: Hazard[];
  description: string;
  url: string;
}
