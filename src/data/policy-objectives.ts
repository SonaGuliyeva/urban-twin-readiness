import type { PolicyObjective, EoFit } from "@/data/types";

/**
 * Environmental objectives for UrbanTwinReadiness.
 *
 * The objectives are grouped under the environmental themes of the European Green Capital
 * Award (EGCA), mapped to the targets of SDG 11, and validated against the climate strategies
 * of eight European cities (Turin, Barcelona, Bologna, Milan, Copenhagen, Paris, Vienna,
 * Rotterdam). The wording is the author's own, kept short while remaining traceable to each
 * source. Srinivas (GDRC Concept Note E-259) provides the conceptual background.
 *
 * `eoFit` records the satellite EO contribution to the objective. Direct and indirect follow the
 * distinction between a direct contribution and an indirect but significant support of EO that
 * the IAEG-SDGs Working Group on Geospatial Information applied to the SDG indicators (reported in
 * O'Connor et al., 2020, EO Compendium for the SDGs, ESA); partial is added for objectives that
 * satellites cover only in part. Decision rule: (1) do satellite data observe the variable the
 * objective targets? If only a related variable, the contribution is indirect. (2) Do they cover
 * all main components of the objective? If yes, direct; if not, partial.
 *   direct   = satellite data observe the variable the objective targets
 *   indirect = satellite data observe a related variable that serves as a proxy
 *   partial  = satellite data observe the target variable for some components only
 *
 * `source` names the EGCA theme; `sdg` the SDG 11 target.
 */
export const POLICY_THEMES: { theme: string; blurb?: string; objectives: PolicyObjective[] }[] = [
  {
    theme: "Climate & hazards",
    blurb: "Floods, droughts and urban heat: the focus of the current version.",
    objectives: [
      {
        id: "flood-risk",
        label: "Reduce river and coastal flood risk",
        theme: "Climate & hazards",
        source: "EGCA: Climate change adaptation",
        sdg: "SDG 11.5",
        eoFit: "partial",
      },
      {
        id: "stormwater",
        label: "Manage stormwater and rainfall flooding",
        theme: "Climate & hazards",
        source: "EGCA: Water / Adaptation",
        sdg: "SDG 11.5",
        eoFit: "indirect",
      },
      {
        id: "drought",
        label: "Prepare for drought and water scarcity",
        theme: "Climate & hazards",
        source: "EGCA: Water / Adaptation",
        sdg: "SDG 11.5",
        eoFit: "partial",
      },
      {
        id: "uhi",
        label: "Reduce urban heat",
        theme: "Climate & hazards",
        source: "EGCA: Climate change adaptation",
        sdg: "SDG 11.b",
        eoFit: "indirect",
        alsoUses: ["thermal-comfort"],
      },
      {
        id: "landslides",
        label: "Reduce landslide risk",
        theme: "Climate & hazards",
        source: "Srinivas: Natural hazards; city plans",
        sdg: "SDG 11.5",
        eoFit: "direct",
      },
      {
        id: "subsidence",
        label: "Monitor land subsidence",
        theme: "Climate & hazards",
        source: "Srinivas: Natural hazards; city plans",
        sdg: "SDG 11.5",
        eoFit: "direct",
      },
      {
        id: "wildfire",
        label: "Reduce wildfire risk",
        theme: "Climate & hazards",
        source: "Srinivas: Natural hazards; city plans",
        sdg: "SDG 11.5",
        eoFit: "direct",
      },
    ],
  },
  {
    theme: "Water",
    objectives: [
      {
        id: "water-resources",
        label: "Monitor water resources",
        theme: "Water",
        source: "EGCA: Water",
        sdg: "SDG 11.6",
        eoFit: "partial",
      },
      {
        id: "water-quality",
        label: "Protect surface water quality",
        theme: "Water",
        source: "EGCA: Water",
        sdg: "SDG 11.6",
        eoFit: "partial",
      },
    ],
  },
  {
    theme: "Land",
    objectives: [
      {
        id: "land-use",
        label: "Limit land degradation and soil sealing",
        theme: "Land",
        source: "EGCA: Biodiversity, green areas & land use",
        sdg: "SDG 11.3",
        eoFit: "direct",
        alsoUses: ["spatial-planning", "regeneration"],
      },
    ],
  },
  {
    theme: "Green & biodiversity",
    objectives: [
      {
        id: "green-infra",
        label: "Expand green and blue infrastructure",
        theme: "Green & biodiversity",
        source: "EGCA: Biodiversity, green areas & land use",
        sdg: "SDG 11.7",
        eoFit: "direct",
      },
      {
        id: "biodiversity",
        label: "Protect biodiversity and nature",
        theme: "Green & biodiversity",
        source: "EGCA: Biodiversity, green areas & land use",
        sdg: "SDG 11.4",
        eoFit: "indirect",
        alsoUses: ["nbs"],
      },
    ],
  },
  {
    theme: "Air",
    objectives: [
      {
        id: "air-quality",
        label: "Improve air quality",
        theme: "Air",
        source: "EGCA: Air quality",
        sdg: "SDG 11.6",
        eoFit: "indirect",
        alsoUses: ["urban-emissions", "pollution"],
      },
    ],
  },
];

/** The objectives available (selectable) in the current version. */
export const CORE_OBJECTIVE_IDS: readonly string[] = [
  "uhi",
  "stormwater",
  "flood-risk",
  "drought",
  "water-resources",
  "green-infra",
];

export const SOURCE_NOTE =
  "Objectives are grouped under the European Green Capital Award themes, mapped to SDG 11, and checked against the climate strategies of eight European cities.";

export const EO_FIT_SHORT: Record<EoFit, string> = {
  direct: "Direct",
  indirect: "Indirect",
  partial: "Partial",
};

export const EO_FIT_LABEL: Record<EoFit, string> = {
  direct: "Direct: satellite data observe what the objective targets",
  indirect: "Indirect: satellite data observe a related variable that serves as a proxy",
  partial:
    "Partial: satellite data cover part of the objective; other data are needed for the rest",
};

/** Objective ids whose dataset lists are merged into a selected objective. */
export const OBJECTIVE_ALIASES: Record<string, string[]> = Object.fromEntries(
  POLICY_THEMES.flatMap((g) => g.objectives)
    .filter((o) => o.alsoUses?.length)
    .map((o) => [o.id, o.alsoUses as string[]]),
);
