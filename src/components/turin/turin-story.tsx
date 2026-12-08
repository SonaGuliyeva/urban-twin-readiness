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
      "6,000 objects in seven classes: buildings 1,988, land-use areas 1,800, vegetation 1,258, pedestrian areas 828, road segments 82, water bodies 39, bridges 5",
    gives:
      "The single 3D model every value is attached to, with identifiers and class but no environmental data.",
  },
  {
    data: "Street-tree census (Alberate)",
    source: "City of Turin",
    detail: "Street trees",
    gives: "The trees shown in the 3D view.",
  },
];

const ADDED: Row[] = [
  {
    data: "Airborne thermal survey",
    source: "Day and night, 15–16 Aug 2025",
    detail: "Thermal, 1 m",
    gives: "Object-level day and night surface temperature; the 2025 surface-heat criterion.",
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
    data: "Terrain products from LiDAR",
    source: "Airborne LiDAR, January 2022 (the survey the city model was built from)",
    detail: "HAND (height above nearest drainage), slope, elevation; nDSM",
    gives:
      "A terrain flood proxy and canopy height, derived from the terrain model Turin already had.",
  },
];

const STEPS = [
  {
    t: "Give every object an ID",
    d: "Turin's own IDs stayed in the 3D model, for every city object such as buildings and green areas, so every new value knows which object it belongs to.",
  },
  {
    t: "Measure around each object",
    d: "An object smaller than a satellite pixel is measured over a 30 m ring around it, so several pixels count and one odd pixel does not mislead.",
  },
  {
    t: "Store the value with its date",
    d: "Each value keeps its acquisition date and a label: measured, if the ring covers a whole satellite pixel, or context, if it does not.",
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
        Turin started from a CityGML city model: the 3D geometry and class of its objects, with
        identifiers but no environmental information. The study added environmental information from
        satellite, airborne and official hazard data, and attached it to each object as new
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
          <p className="max-w-3xl text-sm leading-relaxed text-foreground/85">
            Each of the 6,000 city objects was checked against four criteria: flood exposure,
            surface heat, drought impact and low summer greenness. In 2025, 1,592 of them (26.5%)
            meet at least one. The airborne thermal survey resolves objects at 1 m, so the
            surface-heat check runs on individual objects and none is left unassessed. With the 30 m
            open thermal data of 2022, 1,869 objects (31.2%) met at least one criterion and 567
            could not be assessed for heat. An eight-year record (2018 to 2025) picked out 2022 and
            2025 as the unusual summers, without being told which years to look for.
          </p>
        </Fold>
      </div>
    </section>
  );
}
