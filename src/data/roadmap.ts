/**
 * Versions of UrbanTwinReadiness shown on the About page. v1.0 is the first release.
 */
export const VERSIONS: {
  version: string;
  date?: string;
  title: string;
  description: string;
  status: "development" | "current" | "planned";
}[] = [
  {
    version: "v0.1–v0.4",
    date: "April–December 2026",
    title: "Development versions",
    description: "Prototype and development versions before the first release.",
    status: "development",
  },
  {
    version: "v1.0",
    date: "December 2026",
    title: "First release",
    description:
      "Thirteen environmental objectives, six of them active, with the satellite contribution of each; five maturity levels; open data always included and commercial imagery when the city has a budget; the Turin worked example.",
    status: "current",
  },
  {
    version: "Next",
    title: "Further versions",
    description: "Further versions are in development.",
    status: "planned",
  },
];
