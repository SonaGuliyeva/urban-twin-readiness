import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  EO_PLATFORMS,
  EO_SENSOR_FAMILIES,
  EO_INDICATORS,
  EO_HYDRO_SERVICES,
  HYDRO_INTEGRATION_APPROACHES,
  HYDRO_REFERENCE,
  LEVEL_DESCRIPTIONS,
  OPEN_SPATIAL_LAYERS,
  POLICY_THEMES,
  CASE_STUDIES,
  getDatasetsForObjectives,
  type Hazard,
  type ImplementationLevel,
} from "@/data";
import { SectionHeading } from "@/components/common/section-heading";
import { CollapsibleSection } from "@/components/common/collapsible-section";
import { StatCard } from "@/components/common/stat-card";
import { DatasetCard } from "@/components/results/dataset-card";
import { PLAIN_DATASETS } from "@/data/plain-language";
import { EVIDENCE_BASE, LOCAL_ALTERNATIVE, linksFor, type DataLink } from "@/data/dataset-links";
import { ReadinessPanel } from "@/components/results/readiness-panel";
import { decodeStatus, type StatusMap } from "@/components/results/readiness";
import { OSLayerCard } from "@/components/results/os-layer-card";
import { PathwayCard } from "@/components/results/pathway-card";
import { ReadinessSummary } from "@/components/results/readiness-summary";
import { Tier } from "@/components/results/tier";
import { START_OPTIONS } from "@/components/results/readiness";
import { missionsFor } from "@/data/eo-catalogue";
import { AIRBORNE, SPEND_LEVELS, type SpendId } from "@/data/commercial-prices";
import { PriceBlock } from "@/components/results/price-block";
import { DataRow, MissionList } from "@/components/results/data-row";

type Search = {
  objectives: string;
  level: ImplementationLevel;
  start?: string;
  have?: string;
  city?: string;
  budget?: boolean;
  spend?: SpendId;
  area?: number;
};

export const Route = createFileRoute("/results")({
  validateSearch: (search: Record<string, unknown>): Search => {
    const level = (search.level as ImplementationLevel) ?? "predictive";
    const validLevels: ImplementationLevel[] = [
      "status",
      "informative",
      "predictive",
      "optimisation",
      "autonomous",
    ];
    const validLevel: ImplementationLevel = validLevels.includes(level) ? level : "predictive";
    return {
      objectives: typeof search.objectives === "string" ? search.objectives : "",
      level: validLevel,
      start: typeof search.start === "string" ? search.start : undefined,
      have: typeof search.have === "string" ? search.have : undefined,
      city: typeof search.city === "string" ? search.city : undefined,
      budget: search.budget === true || search.budget === "true" || undefined,
      spend: SPEND_LEVELS.some((l) => l.id === search.spend) ? (search.spend as SpendId) : undefined,
      area: Number(search.area) > 0 ? Number(search.area) : undefined,
    };
  },
  head: () => ({
    meta: [
      { title: "Readiness profile — UrbanTwinReadiness" },
      {
        name: "description",
        content:
          "Structured dashboard of minimum datasets, source types, Earth Observation platforms and an implementation pathway for your Urban Digital Twin.",
      },
    ],
  }),
  component: ResultsPage,
});

function ResultsPage() {
  const { objectives, level, city, start, have, budget: budgetParam, spend, area } = Route.useSearch();
  const spendLabel = SPEND_LEVELS.find((l) => l.id === spend && l.id !== "unsure")?.label;
  const budget = budgetParam === true;
  const ids = objectives ? objectives.split(",").filter(Boolean) : [];

  // City's own answers: which datasets are already in its digital twin.
  // Kept per configuration in sessionStorage (optional convenience, never required).
  const storeKey = `utr-status:${objectives ?? ""}:${level}`;
  const [status, setStatus] = useState<StatusMap>({});
  useEffect(() => {
    // Answers given in the configurator arrive in the link and take priority
    if (have) {
      const names = getDatasetsForObjectives(ids, "predictive", budget).map((d) => d.name);
      setStatus(decodeStatus(names, have));
      return;
    }
    try {
      const raw = window.sessionStorage.getItem(storeKey);
      setStatus(raw ? (JSON.parse(raw) as StatusMap) : {});
    } catch {
      setStatus({});
    }
  }, [storeKey, have, budget]);
  useEffect(() => {
    try {
      window.sessionStorage.setItem(storeKey, JSON.stringify(status));
    } catch {
      /* storage unavailable: state stays in memory */
    }
  }, [storeKey, status]);

  const allObjectives = POLICY_THEMES.flatMap((g) => g.objectives);
  const selected = ids
    .map((id) => allObjectives.find((o) => o.id === id))
    .filter((o): o is NonNullable<typeof o> => Boolean(o));

  const datasets = getDatasetsForObjectives(ids, level, budget);
  const levelInfo = LEVEL_DESCRIPTIONS[level];

  // Which of the chosen objectives needs each dataset (aliases such as thermal comfort included)
  const objectivesByName = new Map<string, string[]>();
  for (const o of selected)
    for (const d of getDatasetsForObjectives([o.id], "predictive", budget)) {
      const list = objectivesByName.get(d.name) ?? [];
      if (!list.includes(o.label)) list.push(o.label);
      objectivesByName.set(d.name, list);
    }

  // Minimum step: open satellite datasets for the chosen objectives (one entry per plain title)
  const minimumEO = (() => {
    const byTitle = new Map<
      string,
      {
        title: string;
        name: string;
        names: string[];
        examples: string[];
        objectives: string[];
        links: DataLink[];
        rank: number;
      }
    >();
    const rank = { essential: 0, recommended: 1, optional: 2 } as const;
    getDatasetsForObjectives(ids, "predictive", budget)
      .filter((d) => d.source === "satellite" && d.cost !== "commercial")
      .forEach((d) => {
        const title = PLAIN_DATASETS[d.name]?.title ?? d.name;
        const cur = byTitle.get(title);
        if (cur) {
          cur.names.push(d.name);
          (objectivesByName.get(d.name) ?? []).forEach((o) => {
            if (!cur.objectives.includes(o)) cur.objectives.push(o);
          });
          d.examples.forEach((e) => {
            if (!cur.examples.includes(e)) cur.examples.push(e);
          });
          linksFor(d.name, d.source).forEach((l) => {
            if (!cur.links.some((x) => x.url === l.url)) cur.links.push(l);
          });
        } else
          byTitle.set(title, {
            title,
            name: d.name,
            names: [d.name],
            examples: [...d.examples],
            objectives: [...(objectivesByName.get(d.name) ?? [])],
            links: [...linksFor(d.name, d.source)],
            rank: rank[d.priority],
          });
      });
    return Array.from(byTitle.values()).sort((a, b) => a.rank - b.rank);
  })();
  // Data the city marked as already in its twin leave the to-do list; the rest is ordered
  // by priority, with data that is missing before data that exists but is not yet integrated.
  const isInTwin = (d: { names: string[] }) => d.names.some((n) => status[n] === "have");
  const isPartial = (d: { names: string[] }) => d.names.some((n) => status[n] === "partial");
  const inTwin = minimumEO.filter(isInTwin);
  const toAdd = minimumEO
    .filter((d) => !isInTwin(d))
    .sort((a, b) => a.rank - b.rank || Number(isPartial(a)) - Number(isPartial(b)));
  const answered = Object.keys(status).length > 0;
  const essentialEO = minimumEO.filter((d) => d.rank === 0);
  const essentialNotIn = essentialEO.filter((d) => !isInTwin(d));
  const tiers = [
    { rank: 0, title: "Start with", word: "essential", hint: "essential for your objectives" },
    {
      rank: 1,
      title: "Next",
      word: "recommended",
      hint: "recommended once the essentials are in place",
    },
    { rank: 2, title: "Later", word: "optional", hint: "optional extras" },
  ];
  const startInfo = START_OPTIONS.find((o) => o.id === start);

  // Commercial upgrades available at the city's budget level, counted separately so that a city
  // with no budget is not marked down.
  const commercialDatasets = datasets.filter((d) => d.cost === "commercial");
  const commercialHeld = commercialDatasets.filter(
    (d) => status[d.name] === "have" || status[d.name] === "partial",
  ).length;
  const showCommercial = budget && commercialDatasets.length > 0;
  const LEVEL_ORDER: ImplementationLevel[] = [
    "status",
    "informative",
    "predictive",
    "optimisation",
    "autonomous",
  ];
  const nextLevelId = LEVEL_ORDER[LEVEL_ORDER.indexOf(level) + 1];
  const nextLevelInfo = nextLevelId ? LEVEL_DESCRIPTIONS[nextLevelId] : null;

  if (selected.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="font-serif text-3xl text-foreground">No objectives selected</h1>
        <p className="mt-3 text-muted-foreground">
          Return to the configurator and select at least one environmental objective to generate a
          profile.
        </p>
        <Link
          to="/configure"
          className="mt-6 inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Back to configurator
        </Link>
      </div>
    );
  }

  const essentialCount = datasets.filter((d) => d.priority === "essential").length;
  const satelliteCount = datasets.filter((d) => d.source === "satellite").length;

  // Real-world case studies relevant to at least one selected objective
  const relevantCaseStudies = CASE_STUDIES.filter((cs) =>
    cs.relatedObjectives.some((id) => ids.includes(id)),
  );

  // Curate EO platforms shown — at the Status level, keep it to core Copernicus platforms
  const platforms = level === "status" ? EO_PLATFORMS.slice(0, 5) : EO_PLATFORMS;

  // Hydrological hazards focus — surfaced when flood-risk and/or drought are selected
  const hydroHazards: Hazard[] = [
    ...(ids.includes("flood-risk") ? (["flood"] as Hazard[]) : []),
    ...(ids.includes("drought") ? (["drought"] as Hazard[]) : []),
  ];
  const showHydro = hydroHazards.length > 0;
  const hydroSensors = EO_SENSOR_FAMILIES.filter((f) =>
    f.roles.some((r) => hydroHazards.includes(r.hazard)),
  );
  const hydroIndicators = EO_INDICATORS.filter((i) =>
    hydroHazards.some((h) => (h === "flood" ? i.flood : i.drought)),
  );
  const hydroServices = EO_HYDRO_SERVICES.filter((s) =>
    s.hazards.some((h) => hydroHazards.includes(h)),
  );

  return (
    <div className="mx-auto max-w-5xl px-6 py-14">
      {/* Header */}
      <header className="border-b border-border pb-8">
        <p className="text-xs font-semibold text-muted-foreground">Data requirement profile</p>
        <h1 className="mt-2 text-4xl text-foreground sm:text-5xl">
          {city ? `${city} — ` : ""}Urban Digital Twin readiness
        </h1>
        <p className="mt-3 max-w-3xl text-base text-muted-foreground">
          {selected.length} environmental objective{selected.length === 1 ? "" : "s"} · Starting
          point:{" "}
          <span className="font-medium text-foreground">
            {startInfo
              ? startInfo.title.charAt(0).toLowerCase() + startInfo.title.slice(1)
              : levelInfo.title.split(" — ")[1]}
          </span>{" "}
          · {budget ? (spendLabel ? `budget ${spendLabel.toLowerCase()}` : "open and commercial data") : "open data only"}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {selected.map((o) => (
            <span
              key={o.id}
              className="rounded-full border border-border bg-surface-elevated px-3 py-1 text-xs text-foreground"
            >
              {o.label}
            </span>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            to="/configure"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-surface-elevated px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
          >
            ← Adjust configuration
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-md border border-border bg-surface-elevated px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
          >
            Export / print
          </button>
        </div>
      </header>

      {/* Readiness at a glance */}
      <ReadinessSummary
        total={minimumEO.length}
        have={inTwin.length}
        partial={toAdd.filter(isPartial).length}
        essentialTotal={essentialEO.length}
        essentialNotIn={essentialNotIn.length}
        essentialPartial={essentialNotIn.filter(isPartial).length}
        answered={answered}
      />

      {/* 1. Data to add */}
      <CollapsibleSection
        id="data-to-add"
        eyebrow="What to add"
        title="Satellite data to add"
        hint={
          toAdd.length === 0
            ? "Everything on the list is already in your twin"
            : tiers
                .map((t) => [t, toAdd.filter((d) => d.rank === t.rank).length] as const)
                .filter(([, n]) => n > 0)
                .map(([t, n]) => `${n} ${t.word}`)
                .join(", ")
                .replace(/^/, "To add: ")
        }
      >
        <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
          These datasets bring environmental information into your digital twin. Each one shows the
          objectives it serves and the satellites that provide it. Select a satellite to see how
          detailed its images are and how often it passes over the city. The{" "}
          <Link to="/catalogue" className="text-primary underline underline-offset-2">
            satellite catalogue
          </Link>{" "}
          compares them all. Where your city already has something more detailed, keep it.
        </p>
        {toAdd.length === 0 && (
          <p className="mt-5 rounded-lg border border-accent/40 bg-accent/10 p-4 text-sm text-foreground/85">
            Everything on this list is already in your twin. Keep it up to date.
          </p>
        )}
        {tiers.map((t, k) => {
          const items = toAdd.filter((d) => d.rank === t.rank);
          return (
            <Tier key={t.rank} step={k + 1} title={t.title} hint={t.hint} count={items.length}>
              <ul className="divide-y divide-border">
                {items.map((d) => {
                  // Other sources named for the dataset, without the commercial satellites that
                  // the catalogue does not list (they belong to the commercial section)
                  const other = d.examples.filter(
                    (e) => missionsFor([e]).length === 0 && !/RADARSAT|Gaofen/.test(e),
                  );
                  return (
                    <DataRow
                      key={d.title}
                      title={d.title}
                      what={PLAIN_DATASETS[d.name]?.what}
                      objectives={d.objectives}
                      partial={isPartial(d)}
                      note={d.names.map((n) => LOCAL_ALTERNATIVE[n]).find(Boolean)}
                      missions={missionsFor(d.examples).filter((m) => m.access === "Free")}
                      other={other.slice(0, 2)}
                      links={d.links}
                    />
                  );
                })}
              </ul>
            </Tier>
          );
        })}
        {inTwin.length > 0 && (
          <div className="mt-6 rounded-lg border border-border bg-muted/30 px-4 py-3 text-sm">
            <p className="font-semibold text-foreground">
              <span
                aria-hidden
                className="mr-2 inline-block h-2.5 w-2.5 rounded-sm bg-primary align-middle"
              />
              Already in your twin
            </p>
            <p className="mt-1 text-muted-foreground">
              {inTwin.map((d) => d.title).join(" · ")}. Keep {inTwin.length === 1 ? "it" : "them"}{" "}
              up to date.
            </p>
          </div>
        )}
      </CollapsibleSection>

      {/* 2. Commercial imagery — only when the city indicated a budget */}
      {showCommercial && (
        <CollapsibleSection
          id="commercial"
          eyebrow="If you have a budget"
          title="Commercial imagery that improves on the open data"
          hint={`${commercialDatasets.length} paid satellite products, and airborne surveys as an alternative`}
        >
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            You indicated the city can invest in data. These paid products add detail, revisit or
            all-weather coverage where the free data fall short. They do not replace the open data
            above, and they do not change what a satellite can observe.
            {commercialHeld > 0
              ? ` Your city already holds ${commercialHeld} of the ${commercialDatasets.length}.`
              : ""}
          </p>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {spendLabel ? `Budget: ${spendLabel.toLowerCase()}. ` : ""}
            {area
              ? `Area to cover: ${area.toLocaleString("en-GB")} km². `
              : "Add the area to cover in the configurator to see what one image of it would cost. "}
            Prices are indicative list prices per km²; resellers, discounts and public-sector
            programmes can lower them, and some of these data are available for research projects
            through the European Space Agency on project proposal.
          </p>
          <ul className="mt-5 grid gap-3 md:grid-cols-2 print:mt-3 print:grid-cols-2 print:gap-2">
            {commercialDatasets.map((d) => {
              const held = status[d.name];
              return (
                <li
                  key={d.name}
                  className="flex flex-col rounded-lg border border-border bg-card p-5 break-inside-avoid print:p-2 print:text-xs"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold text-foreground">
                      {PLAIN_DATASETS[d.name]?.title ?? d.name}
                    </h3>
                    <span className="shrink-0 rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                      Commercial
                    </span>
                  </div>
                  {d.improves && (
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {d.improves}
                    </p>
                  )}
                  <PriceBlock name={d.name} area={area} spend={spend} />
                  <div className="mt-auto pt-4">
                    {missionsFor(d.examples).length > 0 && (
                      <div className="border-t border-border pt-3">
                        <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                          Satellites
                        </p>
                        <MissionList missions={missionsFor(d.examples)} tone="commercial" />
                      </div>
                    )}
                    {d.access && <p className="mt-2 text-xs text-muted-foreground">{d.access}</p>}
                    {(held === "have" || held === "partial") && (
                      <p className="mt-2 text-xs font-semibold text-primary">
                        {held === "have"
                          ? "Already in your twin"
                          : "You have it, but it is not yet in the twin"}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
            <li className="flex flex-col rounded-lg border border-dashed border-border bg-card p-5 break-inside-avoid print:p-2 print:text-xs">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-semibold text-foreground">{AIRBORNE.title}</h3>
                <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold text-foreground/80">
                  Alternative
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {AIRBORNE.improves}
              </p>
              <PriceBlock price={AIRBORNE.price} area={area} spend={spend} />
            </li>
          </ul>
        </CollapsibleSection>
      )}

      {/* 3. Where to start */}
      <CollapsibleSection
        id="roadmap"
        eyebrow="Roadmap"
        title="Where to start"
        hint="Five steps, from one objective to a city-wide twin"
      >
        <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
          How cities actually adopt satellite data: the main blockers are skills and budget, not the
          data itself. Start small and build up.
        </p>
        <ol className="mt-6 print:mt-3">
          {[
            {
              label: "Start here",
              title: "Start with one objective",
              body: "Pick the most pressing objective rather than trying everything at once.",
            },
            {
              label: "No budget needed",
              title: "Use the free data first",
              body: "Bring in the open satellite layers above (Copernicus, Landsat). You can begin without spending.",
            },
            {
              label: "Prove it",
              title: "Pilot on a small area",
              body: "Test it on one district or a set of objects before going city-wide, to show the value, as Turin did.",
            },
            {
              label: "Where free is not enough",
              title: "Fill the gaps",
              body: "Add commercial imagery where the open data fall short (if you have a budget), and partner with a university or provider for the skills.",
            },
            {
              label: "Keep it going",
              title: "Scale and sustain",
              body: "Expand to more objects and objectives, and secure a recurring budget and staff training.",
            },
          ].map((step, i) => (
            <li
              key={step.title}
              className="relative grid grid-cols-[2rem_1fr] gap-4 pb-6 last:pb-0 print:pb-2 print:text-xs"
            >
              {i < 4 && (
                <span
                  aria-hidden
                  className="absolute top-8 bottom-0 left-4 w-px -translate-x-1/2 bg-border"
                />
              )}
              <span
                className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                  i === 0
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-card text-foreground/80"
                }`}
              >
                {i + 1}
              </span>
              <div className="pt-1">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-serif text-lg text-foreground print:text-sm">{step.title}</h3>
                  <span className="text-xs font-semibold text-accent">{step.label}</span>
                </div>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </CollapsibleSection>

      <p className="mt-10 text-sm text-muted-foreground print:hidden">
        Want to see how a real city did it?{" "}
        <Link to="/turin" className="font-medium text-primary underline-offset-4 hover:underline">
          See how Turin added satellite data to its digital twin
        </Link>
        .
      </p>

      <p className="mt-12 border-t border-border pt-6 text-xs text-muted-foreground">
        This profile is a research-based decision-support output, intended to inform early scoping
        and stakeholder discussion, not to replace a formal technical feasibility study.
      </p>
    </div>
  );
}
