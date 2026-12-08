import { createFileRoute, Link } from "@tanstack/react-router";
import { TurinStory } from "@/components/turin/turin-story";
import { TurinViewer } from "@/components/turin/turin-viewer";
import { getDatasetsForObjectives } from "@/data";
import { encodeStatus, type HaveStatus, type StatusMap } from "@/components/results/readiness";

/**
 * The objectives, starting point and data Turin held before the integration, written as an answer
 * to this tool's own assessment. Data that sat in the research group's geodata catalogue but were
 * not yet linked to the objects of the model (the airborne thermal survey, PlanetScope imagery,
 * the flood hazard maps, the street-tree census) are marked "partial": available, not in the twin. The link below opens the resulting profile, so that what the tool
 * recommends can be read against what Turin in fact added and what came out of it.
 */
const TURIN_OBJECTIVES = ["flood-risk", "uhi", "drought", "green-infra"];
const TURIN_ANSWERS: Record<string, HaveStatus> = {
  "High-Resolution Digital Elevation Model (DEM/DTM)": "have",
  "Urban Morphology & Building Heights": "have",
  "Critical Infrastructure & Exposure Layer": "have",
  "Park & Green Asset Inventory": "have",
  "Flood Hazard & Risk Maps": "partial",
  "Urban Tree Canopy & Green Space Maps": "partial",
  "Land Surface Temperature (LST)": "partial",
  "Vegetation Condition Indices (NDVI / VCI / VHI)": "partial",
  "Daily high-cadence optical imagery": "partial",
};

// Turin's catalogue already held commercial PlanetScope imagery, so the profile is opened with a
// budget for commercial data. The answers are encoded in the order of the full
// dataset pool, the same order the results page uses to read them.
const TURIN_BUDGET = true;

function turinSearch() {
  const pool = getDatasetsForObjectives(TURIN_OBJECTIVES, "predictive", TURIN_BUDGET);
  const status: StatusMap = {};
  for (const d of pool) status[d.name] = TURIN_ANSWERS[d.name] ?? "missing";
  return {
    objectives: TURIN_OBJECTIVES.join(","),
    level: "status" as const,
    start: "status",
    have: encodeStatus(
      pool.map((d) => d.name),
      status,
    ),
    city: "Turin",
    budget: TURIN_BUDGET,
  };
}

export const Route = createFileRoute("/turin")({
  head: () => ({
    meta: [
      { title: "Turin object screening — UrbanTwinReadiness" },
      {
        name: "description",
        content:
          "Interactive 3D view of the Turin city model, with heat, drought, greenness and flood indicators from airborne, satellite and official hazard data attached to each of its 6,000 objects.",
      },
    ],
  }),
  component: TurinPage,
});

function TurinPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <p className="text-xs font-semibold text-accent">Worked example &middot; Turin</p>
      <h1 className="mt-2 text-3xl text-foreground sm:text-4xl">
        Turin: environmental information on every object of the city model
      </h1>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">
        Every building, street, green area and public space in Turin's city model now carries its
        own environmental information.
      </p>

      <div className="mt-8">
        <TurinViewer />
      </div>

      <TurinStory />

      <section className="mt-12 rounded-lg border border-border bg-card p-6">
        <h2 className="font-serif text-2xl text-foreground">Turin's own assessment</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-foreground/85">
          Before this work, Turin's twin was a static 3D model: the data listed above existed, but
          none of them was linked to its objects. Entered into this tool for its four objectives,
          Turin's situation gives a profile of thirteen essential datasets.
        </p>
        <p className="mt-3 max-w-3xl leading-relaxed text-foreground/85">
          After the integration, Turin holds eight of them. The five still missing are exactly what
          limited the work: without soil moisture, precipitation records, a standardised
          precipitation index and an evaporative stress index, the dry signal of 2025 could not be
          attributed to water shortage, and without radar imagery the flood result had to be checked
          against an external emergency map.
        </p>
        <Link
          to="/results"
          search={turinSearch()}
          className="mt-5 inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          Open Turin's data profile &rarr;
        </Link>
      </section>

      <Link
        to="/configure"
        className="mt-8 inline-flex items-center rounded-md border border-border bg-surface-elevated px-4 py-2 text-xs font-medium text-foreground hover:bg-muted"
      >
        Build a data profile for your city &rarr;
      </Link>
    </div>
  );
}
