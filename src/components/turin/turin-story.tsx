/**
 * Turin worked example: which data the city already had, what was added, how it was joined,
 * and what came out. All facts and figures are from thesis Chapter 3.
 */
type Row = { data: string; source: string; detail: string; gives: string };

const BASE: Row[] = [
  {
    data: "CityGML city model",
    source: "Prepared by a colleague. LOD1 solids, EPSG:25832",
    detail:
      "5,918 objects in six classes: buildings 1,988, land use 1,800, vegetation 1,258, squares 828, water 39, bridges 5",
    gives: "The 3D objects every value is attached to, with identifiers and class but no environmental data.",
  },
  {
    data: "Road segments (roads_82)",
    source: "Regional topographic map (CTC)",
    detail: "82 segments; type, surface, number of lanes, name",
    gives: "The road network screened alongside the city objects.",
  },
];

const ADDED: Row[] = [
  {
    data: "Sentinel-2 images",
    source: "Copernicus. Four seasons of 2022: January, April, August, September",
    detail: "10–20 m; NDVI, NDWI, NDMI",
    gives:
      "Plant health, plant water and open water, plus interannual drought z-scores from a multi-year summer series.",
  },
  {
    data: "PlanetScope imagery",
    source: "8-band surface reflectance, from the Turin catalogue",
    detail: "3 m; impervious and canopy fractions",
    gives: "Share of sealed ground and tree canopy at object level.",
  },
  {
    data: "Thermal satellite image",
    source: "SDGSAT-1 TIS, 22 July 2022 (summer)",
    detail: "30 m; land surface temperature",
    gives: "Surface temperature. Shows the hottest objects and road segments.",
  },
  {
    data: "Airborne imagery",
    source: "Winter aerial survey",
    detail: "NDVI_Air, NDWI_Air",
    gives: "Plant health and moisture from the air; also the survey behind the 3D geometry.",
  },
  {
    data: "Flood hazard maps",
    source: "Po River District (PGRA)",
    detail: "Medium and low probability scenarios",
    gives: "Which objects lie in flood-prone areas.",
  },
  {
    data: "Observed flood of 2016",
    source: "Copernicus Emergency Management Service, EMSR192",
    detail: "Mapped flood extent",
    gives: "An independent check of the flood result.",
  },
  {
    data: "Terrain models (DTM / DSM)",
    source: "Airborne survey",
    detail: "HAND (height above nearest drainage), slope, height",
    gives: "A terrain flood proxy where no official map exists.",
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
    n: 40,
    t: "Drought impact on roadside plants",
    d: "Plants dried out more between April and August 2022 than in the seven other years (Sentinel-2).",
  },
  {
    n: 24,
    t: "Low summer greenness",
    d: "Little vegetation in summer and more than 80% of the ground sealed (Sentinel-2 and airborne photos).",
  },
  {
    n: 21,
    t: "Surface heat",
    d: "Surface temperature in the hottest quarter of segments, above 41.2 °C (SDGSAT-1). Treated as a stress linked to drought.",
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
        Turin started from a CityGML city model prepared by a colleague: the 3D geometry and class of
        5,918 objects, with identifiers but no environmental information, and a separate layer of 82
        road segments from the regional topographic map. The study added environmental information
        from satellites, airborne imagery and official hazard maps, and attached it to each object
        and road segment as new attributes.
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
            Each of the 82 road segments was checked against four criteria. 61 segments (74%) meet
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
            land use, vegetation, squares, water and bridges). 1,808 of them, 31%, meet at least
            one. The share is lower than the 74% of the road network because a check is run only
            where the sensor resolves the object: many objects are smaller than a single 30 m
            thermal pixel, so their temperature describes the surroundings and the heat check is not
            run on them. An eight-year record picked out 2022 and 2025 as the unusual summers,
            without being told which years to look for.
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
