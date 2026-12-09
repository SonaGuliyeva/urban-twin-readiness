import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link, useLocation } from "@tanstack/react-router";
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
const ACCESS = ["All", "Free", "Commercial"] as const;

function CataloguePage() {
  const { hash } = useLocation();
  const [topic, setTopic] = useState<Topic | "All">("All");
  const [access, setAccess] = useState<(typeof ACCESS)[number]>("All");

  // Arriving from a results page with #mission-id: clear filters, bring the row into view
  useEffect(() => {
    if (!hash) return;
    setTopic("All");
    setAccess("All");
    requestAnimationFrame(() =>
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "center" }),
    );
  }, [hash]);

  const keep = (m: EOMission) =>
    (topic === "All" || m.uses.includes(topic)) &&
    (access === "All" ||
      (access === "Free" ? m.access !== "Commercial" : m.access === "Commercial"));
  const operating = useMemo(
    () => EO_MISSIONS.filter((m) => m.status === "Operational" && keep(m)),
    [topic, access],
  );
  const coming = useMemo(
    () => EO_MISSIONS.filter((m) => m.status === "In development" && keep(m)),
    [topic, access],
  );

  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <header className="max-w-3xl">
        <p className="text-xs font-semibold text-muted-foreground">Satellite catalogue</p>
        <h1 className="mt-2 text-4xl text-foreground sm:text-5xl">
          The satellites behind the data
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          The missions that provide the satellite data this tool recommends. For each one: how much
          detail it sees, how wide a strip it covers, how often it passes over the same place, and
          whether the data are free.
        </p>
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
        <FilterRow
          label="Access"
          options={[...ACCESS]}
          value={access}
          onChange={(v) => setAccess(v as (typeof ACCESS)[number])}
        />
      </div>

      <MissionTable missions={operating} highlight={hash} />
      {operating.length === 0 && (
        <p className="mt-4 text-sm text-muted-foreground">No satellites match these filters.</p>
      )}

      {coming.length > 0 && (
        <>
          <h2 className="mt-12 font-serif text-2xl text-foreground">Coming in the next years</h2>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
            Missions in development that will improve the open data, above all for surface heat.
            Planned launch dates can change.
          </p>
          <MissionTable missions={coming} highlight={hash} />
        </>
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
