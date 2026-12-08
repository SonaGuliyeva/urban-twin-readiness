/**
 * Release versions of UrbanTwinReadiness: what was released, and what is planned.
 * The full list of changes is in CHANGELOG.md.
 */
export const VERSIONS: {
  version: string;
  date?: string;
  title: string;
  description: string;
  status: "released" | "current" | "planned";
}[] = [
  {
    version: "v0.1",
    date: "April 2026",
    title: "First prototype",
    description:
      "Built with base44 and rebuilt with Lovable: objectives in, data profile out, with flood and drought datasets.",
    status: "released",
  },
  {
    version: "v0.2",
    date: "August 2026",
    title: "Independent repository",
    description:
      "Moved to the author's own repository and Cloudflare Workers; five-level maturity model; PolyForm Noncommercial licence.",
    status: "released",
  },
  {
    version: "v0.3",
    date: "November 2026",
    title: "Readiness check and water-cycle focus",
    description:
      "Six objectives on floods, droughts and the urban water cycle; starting point and data checklist; plain-language results; links to data portals; Turin worked example.",
    status: "released",
  },
  {
    version: "v1.0",
    date: "December 2026",
    title: "Policy-based objectives and the Turin digital twin",
    description:
      "Thirteen objectives grouped under the European Green Capital Award, mapped to SDG 11 and checked against eight city plans; yes/no budget for commercial imagery; five-step adoption pathway; interactive 3D view of the Turin digital twin.",
    status: "released",
  },
  {
    version: "v2.0",
    date: "December 2026",
    title: "Budget levels and satellite EO contribution",
    description:
      "Four budget levels for commercial satellite data, shown with relative cost and how each product is bought; commercial data in the readiness check as a separate line; satellite EO contribution of each objective as Direct, Indirect or Partial.",
    status: "current",
  },
  {
    version: "v3.0",
    title: "Water module",
    description:
      "Starts from concrete municipal decisions on floods and droughts, for example which roads to prioritise in a civil protection plan or which green spaces to irrigate first, and returns the object-level indicator, its satellite source and update cycle, and the Turin reference result.",
    status: "planned",
  },
  {
    version: "v4.0",
    title: "Data catalogue and map viewer",
    description:
      "A catalogue with provider, resolution, temporal coverage, licence and access endpoint for every dataset and open spatial layer, and a map to explore them and preview their integration into a digital twin.",
    status: "planned",
  },
];
