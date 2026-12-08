/**
 * Versions of UrbanTwinReadiness. v1.0 is the first release; v0.x are the development versions
 * before it, reconstructed from the commit history. The full list of changes is in CHANGELOG.md.
 */
export const VERSIONS: {
  version: string;
  date?: string;
  title: string;
  description: string;
  status: "development" | "current" | "planned";
}[] = [
  {
    version: "v0.1",
    date: "April 2026",
    title: "First prototype",
    description:
      "Built with base44 and rebuilt with Lovable: objectives in, data profile out, with flood and drought datasets.",
    status: "development",
  },
  {
    version: "v0.2",
    date: "August 2026",
    title: "Independent repository",
    description:
      "Moved to the author's own repository and Cloudflare Workers; five-level maturity model; PolyForm Noncommercial licence.",
    status: "development",
  },
  {
    version: "v0.3",
    date: "November 2026",
    title: "Readiness check and water-cycle focus",
    description:
      "Six objectives on floods, droughts and the urban water cycle; starting point and data checklist; plain-language results; links to data portals; Turin worked example.",
    status: "development",
  },
  {
    version: "v0.4",
    date: "November–December 2026",
    title: "Policy-based objectives and the Turin digital twin",
    description:
      "Thirteen objectives grouped under the European Green Capital Award, mapped to SDG 11 and checked against eight city plans; yes/no budget for commercial imagery; five-step adoption pathway; interactive 3D view of the Turin digital twin.",
    status: "development",
  },
  {
    version: "v1.0",
    date: "December 2026",
    title: "First release",
    description:
      "The first released version. Satellite EO contribution of each objective as Direct, Indirect or Partial; commercial imagery shown whenever the city has a budget, with what each product improves on the open data; commercial data in the readiness check as a separate line; corrected Turin example.",
    status: "current",
  },
  {
    version: "v2.0",
    title: "Budget levels and water module",
    description:
      "Budget levels for commercial data (from a one-off pilot purchase to a city-wide programme) with relative costs; and a water module that starts from concrete municipal decisions on floods and droughts, for example which roads to prioritise in a civil protection plan or which green spaces to irrigate first, and returns the object-level indicator, its satellite source and update cycle, and the Turin reference result.",
    status: "planned",
  },
  {
    version: "v3.0",
    title: "Data catalogue and map viewer",
    description:
      "A catalogue with provider, resolution, temporal coverage, licence and access endpoint for every dataset and open spatial layer, and a map to explore them and preview their integration into a digital twin.",
    status: "planned",
  },
];
