/**
 * Turin worked example: which data the city already had, what was added, how it was joined,
 * and what came out. All facts and figures are from thesis Chapter 3.
 */
type Row = { data: string; source: string; detail: string; gives: string };

const BASE: Row[] = [
  {
    data: "City model and municipal data",
    source: "City of Turin: CityGML 3D model and topographic database",
    detail:
      "6,000 objects in seven classes: buildings 1,988, land-use areas 1,800, vegetation 1,258, pedestrian areas 828, road segments 82, water bodies 39, bridges 5",
    gives: "The model every value is attached to.",
  },
  {
    data: "Airborne survey",
    source: "January 2022",
    detail: "5 cm orthophoto, LiDAR, terrain and surface models (DTM, DSM)",
    gives: "Geometry of the model, terrain and tree height.",
  },
  {
    data: "Mobile mapping",
    source: "January–February 2025",
    detail: "Road surface survey",
    gives: "Condition of road surfaces.",
  },
  {
    data: "Airborne thermal survey",
    source: "Day and night, 15–16 August 2025",
    detail: "About 1 m",
    gives: "Surface temperature of each object.",
  },
  {
    data: "PlanetScope imagery",
    source: "15 August 2025",
    detail: "About 3 m",
    gives: "Summer greenness, also of small objects.",
  },
  {
    data: "Street-tree census",
    source: "City of Turin",
    detail: "Street trees",
    gives: "The trees shown in the 3D view.",
  },
];

const ADDED: Row[] = [
  {
    data: "Sentinel-2",
    source: "Copernicus, April and August 2018–2025",
    detail: "10–20 m, free",
    gives: "Vegetation condition and an eight-year record for drought impact.",
  },
  {
    data: "SDGSAT-1 thermal imagery",
    source: "22 July 2022",
    detail: "30 m, free",
    gives: "An open-data comparison for surface heat.",
  },
  {
    data: "Flood hazard maps",
    source: "Po River District Authority (PGRA)",
    detail: "Official flood scenarios",
    gives: "Flood exposure.",
  },
  {
    data: "Copernicus EMS, EMSR192",
    source: "Flood of November 2016",
    detail: "Mapped flood extent",
    gives: "A check of flood exposure against a real event.",
  },
  {
    data: "European Drought Observatory",
    source: "Copernicus",
    detail: "European drought monitoring",
    gives: "A check of the drought signal.",
  },
];

const STEPS = [
  {
    t: "One ID per object",
    d: "Every value is joined to the object it describes through the city's own identifiers.",
  },
  {
    t: "Each source for what it does best",
    d: "Airborne data give detail on each object, Sentinel-2 a long and regular record, the official maps the flood scenarios.",
  },
  {
    t: "Every value with its date and scale",
    d: "Each value records when it was measured and whether it describes the object itself (measured) or its surroundings (context), so that it is read at the right scale.",
  },
];

const OBJECTIVES = [
  {
    t: "Reduce river flood risk",
    d: "Flood exposure from the official hazard maps: 308 objects exposed.",
  },
  {
    t: "Reduce urban heat",
    d: "Surface heat from the airborne thermal survey: 692 objects among the hottest by day.",
  },
  {
    t: "Prepare for drought",
    d: "Stress of vegetation over eight summers from Sentinel-2: 639 objects affected in 2025.",
  },
  {
    t: "Expand green and blue infrastructure",
    d: "Low summer greenness from PlanetScope: 109 objects.",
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
        Turin already had a CityGML city model and a catalogue of airborne, mobile-mapping and
        commercial data, but none of it was linked to the objects of the model. The work processed
        these data, added open satellite data and official hazard maps, and attached everything to
        each object as new attributes, each with its date and source.
      </p>

      <div className="mt-6 space-y-3">
        <Fold title="What Turin already had">
          <DataTable rows={BASE} />
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            These data were held in the research group's geodata catalogue but were not yet linked to
            the objects of the model.
          </p>
        </Fold>
        <Fold title="What was added from open sources">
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
        <Fold title="Which objectives it addresses">
          <ul className="grid gap-x-8 gap-y-4 md:grid-cols-2">
            {OBJECTIVES.map((o) => (
              <li key={o.t} className="border-t-2 border-primary pt-3">
                <p className="font-serif text-lg text-foreground">{o.t}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{o.d}</p>
              </li>
            ))}
          </ul>
        </Fold>
        <Fold title="What it showed">
          <p className="max-w-3xl text-sm leading-relaxed text-foreground/85">
            In summer 2025, 1,592 of the 6,000 objects (26.5%) meet at least one criterion, and every
            object could be assessed. Only 155 objects (2.6%) combine two stresses, most of them
            land-use areas: these are natural candidates for measures that solve more than one
            problem at once. The eight-year record picked out 2022 and 2025 as unusual summers without
            being told which years to look for: 2022 was the Po drought, whereas 2025 was a wet year in
            which a very green spring was followed by July heat. The results support screening and
            prioritisation, not forecasting.
          </p>
        </Fold>
      </div>
    </section>
  );
}
