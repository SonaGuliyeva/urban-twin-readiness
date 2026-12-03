/**
 * Turin worked example: which data the city already had, what was added, how it was joined,
 * and what came out. All facts and figures are from thesis Chapter 3.
 */
type Row = { data: string; source: string; detail: string; gives: string };

const BASE: Row[] = [
  {
    data: "CityGML city model",
    source: "LOD1 solids, EPSG:25832",
    detail:
      "5,918 objects in six classes: buildings 1,988, land use 1,800, vegetation 1,258, squares 828, water 39, bridges 5",
    gives: "The single 3D model every value is attached to, with identifiers and class but no environmental data.",
  },
  {
    data: "Street-tree census (Alberate)",
    source: "City of Turin",
    detail: "Street trees",
    gives: "The trees shown in the 3D view.",
  },
  {
    data: "Road network (roads_82)",
    source: "Regional topographic map (CTC)",
    detail: "82 segments; type, surface, lanes, name",
    gives: "Screened for all four criteria alongside the six object classes.",
  },
  {
    data: "Geodata catalogue (Catalogo_geodati)",
    source: "Lab registry",
    detail: "Living registry of datasets",
    gives: "Drives the automatic selection and attachment of each dataset.",
  },
];

const ADDED: Row[] = [
  {
    data: "Airborne thermal survey (AVT)",
    source: "Day 15 Aug 2025, night 16 Aug 2025",
    detail: "LWIR 7.5–14.0 µm, 1 m",
    gives:
      "Object-level day and night surface temperature, amplitude, SUHII and UTFVI; the 2025 surface-heat criterion.",
  },
  {
    data: "Thermal satellite image",
    source: "SDGSAT-1 TIS, 22 July 2022",
    detail: "30 m; land surface temperature",
    gives: "The 2022 surface-heat criterion and the change-of-support comparison.",
  },
  {
    data: "Sentinel-2 images",
    source: "Copernicus. 22 Jan, 19 Apr, 02 Aug, 18 Sep 2022",
    detail: "10–20 m; NDVI, NDWI, NDMI",
    gives: "Plant health, plant water and open water.",
  },
  {
    data: "Sentinel-2 multi-year series",
    source: "April and August, 2018–2025",
    detail: "10–20 m; needs SWIR",
    gives: "Interannual drought z-scores (NDVI and NDMI z ≥ 1): the drought-impact criterion.",
  },
  {
    data: "PlanetScope imagery",
    source: "15 Aug 2025 (same day as the airborne)",
    detail: "8-band SR + udm2, 3 m",
    gives: "The 2025 low-greenness criterion (NDVI < 0.15), finer than Sentinel-2.",
  },
  {
    data: "Flood hazard maps",
    source: "Po River District (PGRA)",
    detail: "Scenarios H and M, plan in force",
    gives: "The flood-exposure criterion.",
  },
  {
    data: "Observed flood of 2016",
    source: "Copernicus Emergency Management Service, EMSR192",
    detail: "Mapped flood extent, November 2016",
    gives: "Validation of the flood criterion.",
  },
  {
    data: "LiDAR DTM / DSM",
    source: "Regional",
    detail: "HAND (height above nearest drainage), slope, elevation; nDSM",
    gives: "A terrain flood proxy and canopy height.",
  },
];

const STEPS = [
  {
    t: "Give every object an ID",
    d: "Turin's own IDs stayed in the 3D model, for road segments and for city objects such as buildings and green areas, so every new value knows which object it belongs to.",
  },
  {
    t: "Measure around each object",
    d: "For roads, a 10 m strip for the 5 cm photos and a 30 m strip for the satellite pixels. An object smaller than a satellite pixel is measured over a 30 m ring around it. Either way several pixels count and one odd pixel does not mislead.",
  },
  {
    t: "Store the value with its date",
    d: "Each value keeps its acquisition date and a label: measured, if the strip covers a whole satellite pixel, or context, if it does not.",
  },
];

const CHECKS = [
  {
    n: 21,
    t: "Surface heat",
    d: "Among the hottest segments on the 2025 airborne thermal survey (1 m, day and night). Treated as a stress linked to drought.",
  },
  {
    n: 17,
    t: "Drought impact on roadside plants",
    d: "Plants dried out more in 2025 than across 2018 to 2025 (Sentinel-2 NDVI and NDMI z-scores).",
  },
  {
    n: 12,
    t: "Low summer greenness",
    d: "Little summer vegetation, NDVI below 0.15 on the 3 m PlanetScope scene of 15 August 2025.",
  },
  {
    n: 9,
    t: "Flood exposure",
    d: "At least 10% of the strip inside the medium-probability flood zone (PGRA). Where no official map exists, a terrain index from LiDAR can stand in.",
  },
];

function Fold({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group rounded-lg border border-border bg-card">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-serif text-xl text-foreground [&::-webkit-details-marker]:hidden">
        {title}
        <span
          aria-hidden
          className="text-muted-foreground transition-transform group-open:rotate-180"
        >
          &#9662;
        </span>
      </summary>
      <div className="px-5 pb-5">{children}</div>
    </details>
  );
}

function DataTable({ rows }: { rows: Row[] }) {
  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[44rem] table-fixed border-collapse text-left text-sm">
          <colgroup>
            <col className="w-[17%]" />
            <col className="w-[33%]" />
            <col className="w-[22%]" />
            <col className="w-[28%]" />
          </colgroup>
          <thead>
            <tr className="text-xs text-muted-foreground">
              <th className="py-2 pr-4 font-semibold">Data</th>
              <th className="py-2 pr-4 font-semibold">Source and date</th>
              <th className="py-2 pr-4 font-semibold">Detail</th>
              <th className="py-2 font-semibold">What it gives</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.data} className="border-t border-border align-top">
                <td className="py-3 pr-4 font-medium text-foreground">{r.data}</td>
                <td className="py-3 pr-4 text-foreground/85">{r.source}</td>
                <td className="py-3 pr-4 text-foreground/85">{r.detail}</td>
                <td className="py-3 text-foreground/85">{r.gives}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function TurinStory() {
  return (
    <section aria-labelledby="turin-story" className="mt-12">
      <h2 id="turin-story" className="font-serif text-2xl text-foreground sm:text-3xl">
        How Turin did it
      </h2>
      <p className="mt-3 max-w-3xl leading-relaxed text-foreground/85">
        Turin started from a CityGML city model: the 3D geometry and class of 5,918 objects, with
        identifiers but no environmental information, and a separate layer of 82 road segments from
        the regional topographic map. The study added environmental information from satellite,
        airborne and official hazard data, and attached it to each object and road segment as new
        attributes.
      </p>

      <div className="mt-6 space-y-3">
        <Fold title="What Turin already had">
          <DataTable rows={BASE} />
        </Fold>
        <Fold title="What was added">
          <DataTable rows={ADDED} />
        </Fold>
        <Fold title="How it was put together">
          <ol className="grid gap-x-8 gap-y-5 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.t} className="border-t-2 border-primary pt-3">
                <p className="font-serif text-lg text-foreground">
                  {i + 1}. {s.t}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
              </li>
            ))}
          </ol>
        </Fold>
        <Fold title="What it showed">
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Each of the 82 road segments was checked against four criteria. 50 segments (61%) meet
            at least one. The numbers below are segments out of 82.
          </p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CHECKS.map((c) => (
              <li key={c.t} className="rounded-lg border border-border bg-background p-4">
                <p className="font-serif text-3xl text-primary">{c.n}</p>
                <p className="mt-1 font-medium text-foreground">{c.t}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{c.d}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-foreground/85">
            The same four checks were then applied to 5,918 city objects of six classes (buildings,
            land use, vegetation, squares, water and bridges). 1,542 of them, 26%, meet at least
            one. The share is lower than the 61% of the road network because the roads run along the
            sealed, flood-prone valley floor, where several stresses concentrate, while most
            buildings and land parcels meet none. The 2025 airborne thermal survey resolves objects
            at 1 m, so the surface-heat check now runs on individual objects and almost none are left
            unassessed. An eight-year record (2018 to 2025) picked out 2022 and 2025 as the unusual
            summers, without being told which years to look for.
          </p>
        </Fold>
      </div>

      <p className="mt-6 max-w-3xl rounded-lg border border-recommended/30 bg-recommended/10 p-4 text-sm leading-relaxed text-foreground/85">
        <span className="font-semibold">Where this stands.</span> The result is an enriched 3D
        model, not yet a live digital twin. How each source would update the model (Sentinel-2 every
        five days, SDGSAT-1 every 11 days, flood maps when the authorities revise them) is
        specified, but the update loop is not running.
      </p>

      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        The road digital twin is the work of Scolamiero and Boccardo (
        <a
          href="https://doi.org/10.3390/s26030947"
          target="_blank"
          rel="noreferrer"
          className="text-eo underline-offset-2 hover:underline"
        >
          2026
        </a>
        ); the environmental enrichment is the work presented in this thesis. Your city can follow
        the same path: keep the detailed data you have, and add satellite data to see how things
        change. The 3D view above shows the result on individual city objects.
      </p>
    </section>
  );
}
