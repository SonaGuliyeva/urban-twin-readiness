import { useEffect, useMemo, useState } from "react";
import { useT } from "@/i18n";
import { createFileRoute, Link, useLocation } from "@tanstack/react-router";
import { CollapsibleSection } from "@/components/common/collapsible-section";
import { COMPENDIUM, EO_MISSIONS, type EOMission, type Topic } from "@/data/eo-catalogue";

export const Route = createFileRoute("/catalogue")({
  head: () => ({
    meta: [
      { title: "Satellite catalogue — UrbanTwinReadiness" },
      {
        name: "description",
        content:
          "The satellites behind the data UrbanTwinReadiness recommends: detail, coverage, revisit and access, from the USGS/JACIE Earth Observing Satellites Online Compendium.",
      },
    ],
  }),
  component: CataloguePage,
});

const TOPICS: Topic[] = ["Floods", "Heat", "Drought", "Green spaces", "Water", "Air"];

/** Groups of the catalogue, each shown as a section that is collapsed by default. */
const GROUPS: {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  pick: (m: EOMission) => boolean;
}[] = [
  {
    id: "free",
    eyebrow: "Open data",
    title: "Free satellite data",
    intro:
      "Free and open data from the European Copernicus programme, NASA and USGS. The tool always includes these.",
    pick: (m) => m.status === "Operational" && m.access === "Free",
  },
  {
    id: "commercial",
    eyebrow: "With a budget",
    title: "Commercial satellites",
    intro:
      "Paid images with finer detail, more frequent revisit or images taken on request. They add to the free data; they do not replace them.",
    pick: (m) => m.status === "Operational" && m.access === "Commercial",
  },
  {
    id: "agreement",
    eyebrow: "Access by agreement",
    title: "National missions",
    intro:
      "Missions of national space agencies. Whether the data are free or paid depends on the user and the agreement with the operator.",
    pick: (m) => m.status === "Operational" && m.access === "Varies",
  },
  {
    id: "coming",
    eyebrow: "In development",
    title: "Coming in the next years",
    intro:
      "Missions in development that will improve the open data, above all for surface heat. Planned launch dates can change.",
    pick: (m) => m.status === "In development",
  },
];

function groupHint(missions: EOMission[]) {
  const names = missions.slice(0, 3).map((m) => m.name);
  const more = missions.length > 3 ? " and others" : "";
  return `${missions.length} ${missions.length === 1 ? "satellite" : "satellites"}: ${names.join(", ")}${more}`;
}

function CataloguePage() {
  const { t, lang } = useT();
  const { hash } = useLocation();
  const [topic, setTopic] = useState<Topic | "All">("All");

  // Arriving from a results page with #mission-id: clear the filter, open its section and
  // bring the row into view
  useEffect(() => {
    if (!hash) return;
    setTopic("All");
    const timer = window.setTimeout(
      () => document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "center" }),
      80,
    );
    return () => window.clearTimeout(timer);
  }, [hash]);

  const groups = useMemo(
    () =>
      GROUPS.map((g) => ({
        ...g,
        missions: EO_MISSIONS.filter(
          (m) => g.pick(m) && (topic === "All" || m.uses.includes(topic)),
        ),
      })).filter((g) => g.missions.length > 0),
    [topic],
  );

  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <header className="max-w-3xl">
        <p className="text-xs font-semibold text-muted-foreground">
          {t("Satellite catalogue", "Catalogo dei satelliti")}
        </p>
        <h1 className="mt-2 text-4xl text-foreground sm:text-5xl">
          {t("The satellites behind the data", "I satelliti dietro i dati")}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          {t(
            "The missions that provide the satellite data this tool recommends. For each one: how much detail it sees, how wide a strip it covers, how often it passes over the same place, and whether the data are free.",
            "Le missioni che forniscono i dati satellitari consigliati dallo strumento. Per ciascuna: quanto dettaglio vede, quanto è larga la fascia ripresa, ogni quanto passa sullo stesso luogo e se i dati sono gratuiti.",
          )}
        </p>
        {lang !== "en" && (
          <p className="mt-4 rounded-md border border-border bg-muted/40 p-3 text-sm text-muted-foreground">
            {lang === "it"
              ? "Le schede tecniche dei satelliti sono per ora disponibili solo in inglese."
              : "Les fiches techniques des satellites ne sont pour l'instant disponibles qu'en anglais."}
          </p>
        )}
      </header>

      <dl className="mt-8 grid gap-3 sm:grid-cols-3">
        {[
          [
            "Detail",
            "The size of one pixel on the ground. 10 m shows a street; 300 m shows a district.",
          ],
          [
            "Strip width",
            "How wide an area one pass covers. A wide strip covers the whole city at once.",
          ],
          [
            "Revisit",
            "How often one satellite images the same place. Several satellites together pass more often.",
          ],
        ].map(([t, d]) => (
          <div key={t} className="rounded-lg border border-border bg-card p-4">
            <dt className="text-sm font-semibold text-foreground">{t}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{d}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 print:hidden">
        <FilterRow
          label="Used for"
          options={["All", ...TOPICS]}
          value={topic}
          onChange={(v) => setTopic(v as Topic | "All")}
        />
      </div>

      {groups.map((g, i) => (
        <CollapsibleSection
          key={g.id}
          id={g.id}
          eyebrow={g.eyebrow}
          title={g.title}
          hint={groupHint(g.missions)}
          forceOpen={!!hash && g.missions.some((m) => m.id === hash)}
          className={i === 0 ? "mt-6" : "mt-4"}
        >
          <p className="max-w-3xl text-sm text-muted-foreground">{g.intro}</p>
          <MissionTable missions={g.missions} highlight={hash} />
        </CollapsibleSection>
      ))}
      {groups.length === 0 && (
        <p className="mt-4 text-sm text-muted-foreground">No satellites match this filter.</p>
      )}

      <section className="mt-12 rounded-xl border border-border bg-card p-6 text-sm leading-relaxed text-muted-foreground">
        <h2 className="font-serif text-lg text-foreground">Source of the specifications</h2>
        <p className="mt-2">
          Launch, detail, strip width, revisit and data cost are taken from the U.S. Geological
          Survey and JACIE{" "}
          <a
            href={COMPENDIUM.url}
            target="_blank"
            rel="noreferrer"
            className="text-primary underline underline-offset-2"
          >
            {COMPENDIUM.name}
          </a>{" "}
          (accessed {COMPENDIUM.accessed}), as listed there for the sensor named. &ldquo;Not
          listed&rdquo; means the Compendium gives no value. The operators, topics and wording are
          this tool&rsquo;s own. Check the operator&rsquo;s terms before ordering data.
        </p>
        <p className="mt-2">
          IRIDE, the Italian programme, is not yet in the Compendium; its values are taken from{" "}
          <a
            href="https://www.esa.int/Applications/Observing_the_Earth/IRIDE/Introducing_IRIDE"
            target="_blank"
            rel="noreferrer"
            className="text-primary underline underline-offset-2"
          >
            ESA
          </a>
          , the{" "}
          <a
            href="https://www.asi.it/en/earth-science/iride/"
            target="_blank"
            rel="noreferrer"
            className="text-primary underline underline-offset-2"
          >
            Italian Space Agency
          </a>{" "}
          and{" "}
          <a
            href="https://space.oscar.wmo.int/instruments/view/eaglet_ii_imager"
            target="_blank"
            rel="noreferrer"
            className="text-primary underline underline-offset-2"
          >
            WMO OSCAR
          </a>{" "}
          (accessed 9 December 2026).
        </p>
        <p className="mt-2 text-xs">{COMPENDIUM.citation}</p>
        <p className="mt-4">
          <Link
            to="/configure"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Find out which of these data your city needs
          </Link>
        </p>
      </section>
    </div>
  );
}

function FilterRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={label}>
      <span className="mr-1 text-xs font-semibold text-muted-foreground">{label}</span>
      {options.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => onChange(o)}
          aria-pressed={value === o}
          className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
            value === o
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-foreground hover:bg-muted"
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

const ACCESS_STYLE: Record<EOMission["access"], string> = {
  Free: "border-primary/30 bg-primary/10 text-primary",
  Commercial: "border-amber-500/40 bg-amber-500/10 text-amber-800",
  Varies: "border-border bg-muted text-foreground/80",
};

function MissionTable({ missions, highlight }: { missions: EOMission[]; highlight?: string }) {
  if (missions.length === 0) return null;
  return (
    <div className="mt-5 overflow-hidden rounded-xl border border-border bg-card shadow-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse text-left text-sm">
          <thead className="bg-muted/50 text-xs font-semibold text-muted-foreground">
            <tr>
              <th className="px-4 py-3">Satellite</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Detail</th>
              <th className="px-4 py-3">Strip width</th>
              <th className="px-4 py-3">Revisit</th>
              <th className="px-4 py-3">Access</th>
              <th className="px-4 py-3">Used for</th>
            </tr>
          </thead>
          <tbody>
            {missions.map((m) => (
              <tr
                key={m.id}
                id={m.id}
                className={`scroll-mt-24 border-t border-border align-top transition-colors ${
                  highlight === m.id ? "bg-primary/10" : ""
                }`}
              >
                <td className="px-4 py-3">
                  <p className="font-medium text-foreground">{m.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {m.operator}
                    {m.status === "In development" ? ` · ${m.launch}` : ""}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {m.satellites}
                    {m.sensors !== m.name ? ` · ${m.sensors}` : ""}
                  </p>
                </td>
                <td className="px-4 py-3 text-foreground/85">{m.types.join(", ")}</td>
                <td className="px-4 py-3 text-foreground/85">{m.resolution}</td>
                <td className="px-4 py-3 text-foreground/85">{m.swath}</td>
                <td className="px-4 py-3 text-foreground/85">{m.revisit}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block rounded border px-1.5 py-0.5 text-[11px] font-semibold ${ACCESS_STYLE[m.access]}`}
                  >
                    {m.access}
                  </span>
                  {m.accessNote && (
                    <p className="mt-1 max-w-[180px] text-xs text-muted-foreground">
                      {m.accessNote}
                    </p>
                  )}
                </td>
                <td className="px-4 py-3 text-xs text-muted-foreground">{m.uses.join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
