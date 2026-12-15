import { useEffect, useMemo, useState } from "react";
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
import {
  decodeQuality,
  decodeStatus,
  type QualityMap,
  type StatusMap,
} from "@/components/results/readiness";
import { OSLayerCard } from "@/components/results/os-layer-card";
import { PathwayCard } from "@/components/results/pathway-card";
import { ReadinessSummary } from "@/components/results/readiness-summary";
import { Tier } from "@/components/results/tier";
import { START_OPTIONS } from "@/components/results/readiness";
import { missionsFor } from "@/data/eo-catalogue";
import { AIRBORNE, SPEND_LEVELS, type SpendId } from "@/data/commercial-prices";
import { PriceBlock } from "@/components/results/price-block";
import { DataRow, MissionList } from "@/components/results/data-row";
import { DecisionSummary } from "@/components/results/decision-summary";
import { commercialCoverageEur } from "@/data/cost-model";
import { FUNDING_OPTIONS } from "@/data/funding";
import { CONTACT_EMAIL } from "@/data/contact";
import { useT } from "@/i18n";

type Search = {
  objectives: string;
  level: ImplementationLevel;
  start?: string;
  have?: string;
  q?: string;
  city?: string;
  budget?: boolean;
  spend?: SpendId;
  area?: number;
  lang?: "it" | "fr";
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
      q: typeof search.q === "string" ? search.q : undefined,
      city: typeof search.city === "string" ? search.city : undefined,
      budget: search.budget === true || search.budget === "true" || undefined,
      spend: SPEND_LEVELS.some((l) => l.id === search.spend)
        ? (search.spend as SpendId)
        : undefined,
      area: Number(search.area) > 0 ? Number(search.area) : undefined,
      lang: search.lang === "it" || search.lang === "fr" ? search.lang : undefined,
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
  const {
    objectives,
    level,
    city,
    start,
    have,
    q,
    budget: budgetParam,
    spend,
    area,
  } = Route.useSearch();
  const { t, tr, num } = useT();
  const spendLabelEn = SPEND_LEVELS.find((l) => l.id === spend && l.id !== "unsure")?.label;
  const spendLabel = spendLabelEn ? tr(spendLabelEn) : undefined;
  const budget = budgetParam === true;
  const ids = objectives ? objectives.split(",").filter(Boolean) : [];

  // City's own answers: which datasets are already in its digital twin.
  // Kept per configuration in sessionStorage (optional convenience, never required).
  const storeKey = `utr-status:${objectives ?? ""}:${level}`;
  // Answers given in the configurator arrive in the link and take priority. They are decoded
  // during render, not in an effect, so that the first (server-rendered) page already shows them.
  const statusFromLink = useMemo<StatusMap | undefined>(
    () =>
      have
        ? decodeStatus(
            getDatasetsForObjectives(ids, "predictive", budget).map((d) => d.name),
            have,
          )
        : undefined,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [objectives, have, budget],
  );
  const [status, setStatus] = useState<StatusMap>(statusFromLink ?? {});
  // Age and detail of the data the city holds, from the link only
  const quality = useMemo<QualityMap>(
    () =>
      q
        ? decodeQuality(
            getDatasetsForObjectives(ids, "predictive", budget).map((d) => d.name),
            q,
          )
        : {},
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [objectives, q, budget],
  );
  const [profileUrl, setProfileUrl] = useState("");
  useEffect(() => {
    setProfileUrl(window.location.href);
  }, [objectives, level, have, city, budget, spend, area]);
  useEffect(() => {
    if (statusFromLink) {
      setStatus(statusFromLink);
      return;
    }
    try {
      const raw = window.sessionStorage.getItem(storeKey);
      setStatus(raw ? (JSON.parse(raw) as StatusMap) : {});
    } catch {
      setStatus({});
    }
  }, [storeKey, statusFromLink]);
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
  // Data older than five years or less detailed than needed count as needing an update.
  const isInTwin = (d: { names: string[] }) =>
    d.names.some((n) => status[n] === "have" && !quality[n]);
  const isPartial = (d: { names: string[] }) =>
    d.names.some((n) => status[n] === "partial" && !quality[n]);
  const needsUpdate = (d: { names: string[] }) =>
    !isInTwin(d) &&
    d.names.some((n) => (status[n] === "have" || status[n] === "partial") && quality[n]);
  const inTwin = minimumEO.filter(isInTwin);
  const toAdd = minimumEO
    .filter((d) => !isInTwin(d))
    .sort(
      (a, b) =>
        a.rank - b.rank ||
        Number(isPartial(a) || needsUpdate(a)) - Number(isPartial(b) || needsUpdate(b)),
    );
  const answered = Object.keys(status).length > 0;
  const essentialEO = minimumEO.filter((d) => d.rank === 0);
  const essentialNotIn = essentialEO.filter((d) => !isInTwin(d));
  const tiers = [
    {
      rank: 0,
      title: t("Start with", "Per cominciare"),
      word: t("essential", "essenziali"),
      hint: t("essential for your objectives", "essenziali per i vostri obiettivi"),
    },
    {
      rank: 1,
      title: t("Next", "Poi"),
      word: t("recommended", "consigliati"),
      hint: t(
        "recommended once the essentials are in place",
        "consigliati una volta acquisiti quelli essenziali",
      ),
    },
    {
      rank: 2,
      title: t("Later", "Più avanti"),
      word: t("optional", "facoltativi"),
      hint: t("optional extras", "aggiunte facoltative"),
    },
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
        <h1 className="font-serif text-3xl text-foreground">
          {t("No objectives selected", "Nessun obiettivo selezionato")}
        </h1>
        <p className="mt-3 text-muted-foreground">
          {t(
            "Return to the configurator and select at least one environmental objective to generate a profile.",
            "Torna al configuratore e seleziona almeno un obiettivo ambientale per creare il profilo.",
          )}
        </p>
        <Link
          to="/configure"
          className="mt-6 inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          {t("Back to configurator", "Torna al configuratore")}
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

  // ---- Summary for decision-makers ----
  const essentialToAdd = toAdd.filter((d) => d.rank === 0);
  const essentialHeldNotIn = essentialToAdd.filter(isPartial);
  const commercialEur = budget
    ? commercialCoverageEur(
        commercialDatasets.map((d) => d.name),
        area,
      )
    : undefined;
  const needLocal = selected.filter((o) => o.eoFit === "partial" || o.eoFit === "indirect");
  const findings = [
    answered
      ? essentialNotIn.length === 0
        ? t(
            "All essential satellite data for your objectives are already in your twin.",
            "Tutti i dati satellitari essenziali per i vostri obiettivi sono già nel gemello.",
          )
        : essentialNotIn.length === essentialEO.length
          ? essentialEO.length === 1
            ? t(
                "The essential open satellite dataset for your objectives is not yet in your twin.",
                "Il dato satellitare aperto essenziale per i vostri obiettivi non è ancora nel gemello.",
              )
            : t(
                `None of the ${essentialEO.length} essential open satellite datasets for your objectives is in your twin yet.`,
                `Nessuno dei ${essentialEO.length} dati satellitari aperti essenziali per i vostri obiettivi è ancora nel gemello.`,
                `Aucune des ${essentialEO.length} données satellitaires ouvertes essentielles pour vos objectifs n'est encore dans votre jumeau.`,
              )
          : t(
              `${essentialNotIn.length} of the ${essentialEO.length} essential open satellite datasets for your objectives ${essentialNotIn.length === 1 ? "is" : "are"} not yet in your twin.`,
              `${essentialNotIn.length} dei ${essentialEO.length} dati satellitari aperti essenziali per i vostri obiettivi ${essentialNotIn.length === 1 ? "non è" : "non sono"} ancora nel gemello.`,
              `${essentialNotIn.length} des ${essentialEO.length} données satellitaires ouvertes essentielles pour vos objectifs ${essentialNotIn.length === 1 ? "n'est" : "ne sont"} pas encore dans votre jumeau.`,
            )
      : essentialEO.length === 1
        ? t(
            "One essential open satellite dataset serves your objectives.",
            "Un dato satellitare aperto essenziale serve ai vostri obiettivi.",
          )
        : t(
            `${essentialEO.length} essential open satellite datasets serve your objectives.`,
            `${essentialEO.length} dati satellitari aperti essenziali servono ai vostri obiettivi.`,
            `${essentialEO.length} données satellitaires ouvertes essentielles servent vos objectifs.`,
          ),
    essentialEO.length === 1
      ? t(
          "It is free (Copernicus, NASA or USGS). The main effort is staff time and skills, not data.",
          "È gratuito (Copernicus, NASA o USGS). L'impegno principale è il tempo e le competenze del personale, non i dati.",
        )
      : t(
          "All of them are free (Copernicus, NASA and USGS). The main effort is staff time and skills, not data.",
          "Sono tutti gratuiti (Copernicus, NASA e USGS). L'impegno principale è il tempo e le competenze del personale, non i dati.",
        ),
    essentialHeldNotIn.length > 0
      ? t(
          `You already hold ${essentialHeldNotIn.length} of them outside the twin: linking them is the quickest win.`,
          `Ne avete già ${essentialHeldNotIn.length} fuori dal gemello: collegarli è il risultato più rapido.`,
          `Vous en avez déjà ${essentialHeldNotIn.length} hors du jumeau : les relier est le gain le plus rapide.`,
        )
      : needLocal.length > 0
        ? t(
            `For ${needLocal.map((o) => o.label.charAt(0).toLowerCase() + o.label.slice(1)).join(", ")}, satellites cover only part of the need: local records (rain, rivers, sensors) are needed too.`,
            `Per ${needLocal.map((o) => tr(o.label).charAt(0).toLowerCase() + tr(o.label).slice(1)).join(", ")} i satelliti coprono solo parte del fabbisogno: servono anche dati locali (pioggia, fiumi, sensori).`,
            `Pour ${needLocal.map((o) => tr(o.label).charAt(0).toLowerCase() + tr(o.label).slice(1)).join(", ")}, les satellites ne couvrent qu'une partie du besoin : des données locales (pluie, cours d'eau, capteurs) sont aussi nécessaires.`,
          )
        : t(
            "Satellites observe directly what your objectives target, so they can carry most of the work.",
            "I satelliti osservano direttamente ciò a cui mirano i vostri obiettivi, quindi possono coprire gran parte del lavoro.",
          ),
  ];
  const firstData = [...essentialHeldNotIn, ...essentialToAdd.filter((d) => !isPartial(d))]
    .slice(0, 3)
    .map((d) => tr(d.title).toLowerCase());
  const steps = [
    t(
      `Choose one objective (for example ${selected[0].label.toLowerCase()}) and a pilot district${area ? ` within your ${num(area)} km²` : ""}.`,
      `Scegliete un obiettivo (per esempio ${tr(selected[0].label).toLowerCase()}) e un quartiere pilota${area ? ` nei vostri ${num(area)} km²` : ""}.`,
      `Choisissez un objectif (par exemple ${tr(selected[0].label).toLowerCase()}) et un quartier pilote${area ? ` dans vos ${num(area)} km²` : ""}.`,
    ),
    firstData.length > 0
      ? t(
          `Bring the essential free data into the twin first: ${firstData.join("; ")}.`,
          `Portate prima nel gemello i dati gratuiti essenziali: ${firstData.join("; ")}.`,
          `Intégrez d'abord au jumeau les données gratuites essentielles : ${firstData.join(" ; ")}.`,
        )
      : t(
          "Keep the essential data up to date and add the recommended ones.",
          "Mantenete aggiornati i dati essenziali e aggiungete quelli consigliati.",
        ),
    t(
      "Agree the work with a specialist provider, and apply for EU or regional funding.",
      "Concordate il lavoro con un fornitore specializzato e candidatevi a fondi europei o regionali.",
    ),
  ];

  return (
    <div className="mx-auto max-w-5xl px-6 py-14 print:py-4">
      {/* Header */}
      <header className="border-b border-border pb-8">
        <p className="text-xs font-semibold text-muted-foreground">
          {t("Data requirement profile", "Profilo dei dati necessari")}
        </p>
        <h1 className="mt-2 text-4xl text-foreground sm:text-5xl">
          {city ? `${city} — ` : ""}
          {t("Urban Digital Twin readiness", "Prontezza per il gemello digitale urbano")}
        </h1>
        <p className="mt-3 max-w-3xl text-base text-muted-foreground">
          {selected.length}{" "}
          {selected.length === 1
            ? t("environmental objective", "obiettivo ambientale")
            : t("environmental objectives", "obiettivi ambientali")}{" "}
          · {t("Starting point", "Punto di partenza")}:{" "}
          <span className="font-medium text-foreground">
            {startInfo
              ? tr(startInfo.title).charAt(0).toLowerCase() + tr(startInfo.title).slice(1)
              : levelInfo.title.split(" — ")[1]}
          </span>{" "}
          ·{" "}
          {budget
            ? spendLabel
              ? `${t("budget", "budget")} ${spendLabel.toLowerCase()}`
              : t("open and commercial data", "dati aperti e commerciali")
            : t("open data only", "solo dati aperti")}
          {area ? ` · ${num(area)} km²` : ""}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {selected.map((o) => (
            <span
              key={o.id}
              className="rounded-full border border-border bg-surface-elevated px-3 py-1 text-xs text-foreground"
            >
              {tr(o.label)}
            </span>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3 print:hidden">
          <Link
            to="/configure"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-surface-elevated px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
          >
            ← {t("Adjust configuration", "Modifica la configurazione")}
          </Link>
          <button
            type="button"
            onClick={() => {
              document.body.classList.add("print-summary-only");
              const done = () => {
                document.body.classList.remove("print-summary-only");
                window.removeEventListener("afterprint", done);
              };
              window.addEventListener("afterprint", done);
              window.print();
            }}
            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t("Print the one-page summary", "Stampa la sintesi di una pagina")}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-md border border-border bg-surface-elevated px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
          >
            {t("Export / print everything", "Esporta / stampa tutto")}
          </button>
        </div>
      </header>

      <div className="print-rest">
        {/* Readiness at a glance */}
        <ReadinessSummary
          total={minimumEO.length}
          have={inTwin.length}
          partial={toAdd.filter(isPartial).length}
          update={toAdd.filter(needsUpdate).length}
          essentialTotal={essentialEO.length}
          essentialNotIn={essentialNotIn.length}
          essentialPartial={essentialNotIn.filter(isPartial).length}
          essentialUpdate={essentialNotIn.filter(needsUpdate).length}
          answered={answered}
        />

        {/* 1. Data to add */}
        <CollapsibleSection
          id="data-to-add"
          eyebrow={t("What to add", "Che cosa aggiungere")}
          title={t("Open satellite data to add", "Dati satellitari aperti da aggiungere")}
          hint={
            toAdd.length === 0
              ? t(
                  "Everything on the list is already in your twin",
                  "Tutto ciò che è in elenco è già nel gemello",
                )
              : t("To add: ", "Da aggiungere: ") +
                tiers
                  .map((tier) => [tier, toAdd.filter((d) => d.rank === tier.rank).length] as const)
                  .filter(([, n]) => n > 0)
                  .map(([tier, n]) => `${n} ${tier.word}`)
                  .join(", ")
          }
        >
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {t(
              "These free datasets bring environmental information into your digital twin. Each one shows the objectives it serves and the satellites that provide it. Select a satellite to see how detailed its images are and how often it passes over the city. The",
              "Questi dati gratuiti portano informazioni ambientali nel gemello digitale. Per ciascuno vedi gli obiettivi che serve e i satelliti che lo forniscono. Seleziona un satellite per vedere quanto sono dettagliate le immagini e ogni quanto passa sulla città. Il",
            )}{" "}
            <Link to="/catalogue" className="text-primary underline underline-offset-2">
              {t("satellite catalogue", "catalogo dei satelliti")}
            </Link>{" "}
            {t(
              "compares them all. Where your city already has something more detailed, keep it. Local data such as rain gauges, sensors and official maps are not counted here.",
              "li confronta tutti. Dove la città ha già qualcosa di più dettagliato, lo tenga. I dati locali come pluviometri, sensori e mappe ufficiali non sono contati qui.",
            )}
          </p>
          {toAdd.length === 0 && (
            <p className="mt-5 rounded-lg border border-accent/40 bg-accent/10 p-4 text-sm text-foreground/85">
              {t(
                "Everything on this list is already in your twin. Keep it up to date.",
                "Tutto ciò che è in elenco è già nel gemello. Tenetelo aggiornato.",
              )}
            </p>
          )}
          {tiers.map((tier, k) => {
            const items = toAdd.filter((d) => d.rank === tier.rank);
            return (
              <Tier
                key={tier.rank}
                step={k + 1}
                title={tier.title}
                hint={tier.hint}
                count={items.length}
              >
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
                        title={tr(d.title)}
                        what={tr(PLAIN_DATASETS[d.name]?.what)}
                        objectives={d.objectives.map(tr)}
                        partial={isPartial(d)}
                        update={needsUpdate(d)}
                        note={tr(d.names.map((n) => LOCAL_ALTERNATIVE[n]).find(Boolean))}
                        missions={missionsFor(d.examples).filter((m) => m.access === "Free")}
                        thermal={d.names.some((n) => /Land Surface Temperature/.test(n))}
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
                {t("Already in your twin", "Già nel gemello")}
              </p>
              <p className="mt-1 text-muted-foreground">
                {inTwin.map((d) => tr(d.title)).join(" · ")}.{" "}
                {t(
                  inTwin.length === 1 ? "Keep it up to date." : "Keep them up to date.",
                  inTwin.length === 1 ? "Tenetelo aggiornato." : "Teneteli aggiornati.",
                  inTwin.length === 1 ? "Tenez-la à jour." : "Tenez-les à jour.",
                )}
              </p>
            </div>
          )}
        </CollapsibleSection>

        {/* 2. Commercial imagery — only when the city indicated a budget */}
        {showCommercial && (
          <CollapsibleSection
            id="commercial"
            eyebrow={t("If you have a budget", "Se avete un budget")}
            title={t(
              "Commercial imagery that improves on the open data",
              "Immagini commerciali che migliorano i dati aperti",
            )}
            hint={t(
              `${commercialDatasets.length} paid satellite products, and airborne surveys as an alternative`,
              `${commercialDatasets.length} prodotti satellitari a pagamento e, in alternativa, rilievi aerei`,
              `${commercialDatasets.length} produits satellitaires payants et, en alternative, des relevés aériens`,
            )}
          >
            <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {t(
                "You indicated the city can invest in data. These paid products add detail, revisit or all-weather coverage where the free data fall short. They do not replace the open data above, and they do not change what a satellite can observe.",
                "Avete indicato che la città può investire in dati. Questi prodotti a pagamento aggiungono dettaglio, frequenza o copertura con qualsiasi tempo dove i dati gratuiti non bastano. Non sostituiscono i dati aperti e non cambiano ciò che un satellite può osservare.",
              )}
              {commercialHeld > 0
                ? t(
                    ` Your city already holds ${commercialHeld} of the ${commercialDatasets.length}.`,
                    ` La città ne ha già ${commercialHeld} su ${commercialDatasets.length}.`,
                    ` Votre ville en détient déjà ${commercialHeld} sur ${commercialDatasets.length}.`,
                  )
                : ""}
            </p>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {spendLabel ? `${t("Budget", "Budget")}: ${spendLabel.toLowerCase()}. ` : ""}
              {area
                ? `${t("Area to cover", "Area da coprire")}: ${num(area)} km². `
                : t(
                    "Add the area to cover in the configurator to see what one image of it would cost. ",
                    "Inserisci l'area da coprire nel configuratore per vedere quanto costerebbe un'immagine. ",
                  )}
              {t(
                "Prices are indicative list prices per km²; resellers, discounts and public-sector programmes can lower them, and some of these data are available for research projects through the European Space Agency on project proposal.",
                "I prezzi sono prezzi di listino indicativi al km²; rivenditori, sconti e programmi per il settore pubblico possono ridurli, e alcuni di questi dati sono disponibili per progetti di ricerca tramite proposte di progetto all'Agenzia Spaziale Europea.",
              )}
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
                        {tr(PLAIN_DATASETS[d.name]?.title ?? d.name)}
                      </h3>
                      <span className="shrink-0 rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                        {t("Commercial", "Commerciale")}
                      </span>
                    </div>
                    {d.improves && (
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {tr(d.improves)}
                      </p>
                    )}
                    <PriceBlock name={d.name} area={area} spend={spend} />
                    <div className="mt-auto pt-4">
                      {missionsFor(d.examples).length > 0 && (
                        <div className="border-t border-border pt-3">
                          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                            {t("Satellites", "Satelliti")}
                          </p>
                          <MissionList missions={missionsFor(d.examples)} tone="commercial" />
                        </div>
                      )}
                      {d.access && (
                        <p className="mt-2 text-xs text-muted-foreground">{tr(d.access)}</p>
                      )}
                      {(held === "have" || held === "partial") && (
                        <p className="mt-2 text-xs font-semibold text-primary">
                          {held === "have"
                            ? t("Already in your twin", "Già nel gemello")
                            : t(
                                "You have it, but it is not yet in the twin",
                                "Lo avete, ma non è ancora nel gemello",
                              )}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
              <li className="flex flex-col rounded-lg border border-dashed border-border bg-card p-5 break-inside-avoid print:p-2 print:text-xs">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold text-foreground">{tr(AIRBORNE.title)}</h3>
                  <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold text-foreground/80">
                    {t("Alternative", "Alternativa")}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {tr(AIRBORNE.improves)}
                </p>
                <PriceBlock price={AIRBORNE.price} area={area} spend={spend} />
              </li>
            </ul>
          </CollapsibleSection>
        )}

        {/* 3. Where to start */}
        <CollapsibleSection
          id="roadmap"
          eyebrow={t("Roadmap", "Percorso")}
          title={t("Where to start", "Da dove cominciare")}
          hint={t(
            "Five steps, from one objective to a city-wide twin",
            "Cinque passi, da un obiettivo a un gemello per tutta la città",
          )}
        >
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {t(
              "How cities actually adopt satellite data: the main blockers are skills and budget, not the data itself. Start small and build up.",
              "Come le città adottano davvero i dati satellitari: gli ostacoli principali sono competenze e budget, non i dati. Partite in piccolo e crescete.",
            )}
          </p>
          <ol className="mt-6 print:mt-3">
            {[
              {
                label: t("Start here", "Si parte da qui"),
                title: t("Start with one objective", "Partite da un solo obiettivo"),
                body: t(
                  "Pick the most pressing objective rather than trying everything at once.",
                  "Scegliete l'obiettivo più urgente invece di tentare tutto insieme.",
                ),
              },
              {
                label: t("No budget needed", "Senza budget"),
                title: t("Use the free data first", "Usate prima i dati gratuiti"),
                body: t(
                  "Bring in the open satellite layers above (Copernicus, Landsat). You can begin without spending.",
                  "Inserite gli strati satellitari aperti qui sopra (Copernicus, Landsat). Si può cominciare senza spendere.",
                ),
              },
              {
                label: t("Prove it", "Dimostratelo"),
                title: t("Pilot on a small area", "Pilota su un'area piccola"),
                body: t(
                  "Test it on one district or a set of objects before going city-wide, to show the value, as Turin did.",
                  "Provate su un quartiere o un insieme di oggetti prima di estendere a tutta la città, per mostrarne il valore, come ha fatto Torino.",
                ),
              },
              {
                label: t("Where free is not enough", "Dove il gratuito non basta"),
                title: t("Fill the gaps", "Colmate le lacune"),
                body: t(
                  "Add commercial imagery where the open data fall short (if you have a budget), and work with a specialist provider for the skills.",
                  "Aggiungete immagini commerciali dove i dati aperti non bastano (se avete un budget) e affidatevi a un fornitore specializzato per le competenze.",
                ),
              },
              {
                label: t("Keep it going", "Nel tempo"),
                title: t("Scale and sustain", "Estendete e mantenete"),
                body: t(
                  "Expand to more objects and objectives, and secure a recurring budget and staff training.",
                  "Estendete a più oggetti e obiettivi e assicurate un budget ricorrente e la formazione del personale.",
                ),
              },
            ].map((step, i) => (
              <li
                key={i}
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
                    <h3 className="font-serif text-lg text-foreground print:text-sm">
                      {step.title}
                    </h3>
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

        {/* 4. Funding */}
        <CollapsibleSection
          id="funding"
          eyebrow={t("Funding", "Finanziamenti")}
          title={t("Where the funding can come from", "Da dove possono arrivare i fondi")}
          hint={t(
            "EU and regional programmes that fit a digital twin or adaptation pilot",
            "Programmi europei e regionali adatti a un pilota di gemello digitale o di adattamento",
          )}
        >
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {t(
              "Programmes that can pay for this kind of work, checked in December 2026. Calls open and close often, so check the current call before applying. The profile and its one-page summary can go into the application as evidence of the need.",
              "Programmi che possono finanziare questo tipo di lavoro, verificati a dicembre 2026. I bandi aprono e chiudono spesso: verificate il bando in corso prima di candidarvi. Il profilo e la sua sintesi possono essere allegati alla domanda come prova del fabbisogno.",
            )}
          </p>
          <ul className="mt-5 grid gap-3 md:grid-cols-2 print:grid-cols-2 print:gap-2">
            {FUNDING_OPTIONS.map((f) => (
              <li
                key={f.url}
                className="rounded-lg border border-border bg-card p-4 break-inside-avoid print:p-2 print:text-xs"
              >
                <a
                  href={f.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-foreground underline decoration-border underline-offset-4 hover:text-primary"
                >
                  {t(f.name, f.nameIt, f.nameFr)} ↗
                </a>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {t(f.what, f.whatIt, f.whatFr)}
                </p>
              </li>
            ))}
          </ul>
        </CollapsibleSection>
      </div>

      <DecisionSummary
        city={city}
        findings={findings}
        steps={steps}
        commercialEur={commercialEur}
        area={area}
        hasBudget={budget}
        profileUrl={profileUrl}
      />

      <p className="mt-10 text-sm text-muted-foreground print:hidden">
        {t("Want to see how a real city did it?", "Volete vedere come ha fatto una città vera?")}{" "}
        <Link to="/turin" className="font-medium text-primary underline-offset-4 hover:underline">
          {t(
            "See how Turin added satellite data to its digital twin",
            "Guarda come Torino ha aggiunto i dati satellitari al suo gemello digitale",
          )}
        </Link>
        .
      </p>

      <p className="mt-12 border-t border-border pt-6 text-xs text-muted-foreground print:mt-3 print:pt-2">
        {t(
          "This profile is a research-based decision-support output, intended to inform early scoping and stakeholder discussion, not to replace a formal technical feasibility study. Contact:",
          "Questo profilo è un risultato di ricerca a supporto delle decisioni, pensato per le prime valutazioni e il confronto con i portatori di interesse; non sostituisce uno studio di fattibilità tecnica. Contatti:",
        )}{" "}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="text-primary underline-offset-4 hover:underline"
        >
          {CONTACT_EMAIL}
        </a>
      </p>
    </div>
  );
}
