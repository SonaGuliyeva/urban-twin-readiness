import { useEffect, useRef } from "react";
import { mountTurinViewer } from "./turin-engine";
import "./turin-viewer.css";

const S2_DATES: [string, string][] = [
  ["2018-04-22", "spring"],
  ["2018-08-10", "summer"],
  ["2019-04-30", "spring"],
  ["2019-08-03", "summer"],
  ["2020-04-11", "spring"],
  ["2020-08-07", "summer"],
  ["2021-04-14", "spring"],
  ["2021-08-09", "summer"],
  ["2022-04-19", "delivered at 14.40 m, unlike every other date"],
  ["2022-08-02", "summer"],
  ["2023-04-26", "spring"],
  ["2023-08-07", "summer"],
  ["2024-04-13", "spring"],
  ["2024-08-08", "summer"],
  ["2025-04-25", "spring"],
  ["2025-08-05", "summer"],
  ["2022-01-22", "winter reference"],
  ["2022-09-18", "early autumn reference"],
];

const OTHER_SOURCES: string[][] = [
  [
    "SDGSAT-1 TIS",
    "2022-07-22 09:38 UTC",
    "B2, B3 (L4B)",
    "30 m",
    "land surface temperature; one clear-sky scene",
  ],
  ["PlanetScope", "2022 summer", "RGB + NIR", "3 m", "high-cadence greenness and change"],
  [
    "Leica CityMapper-2, airborne",
    "2022-01",
    "RGB + NIR",
    "5 cm / 0.5 m",
    "ground sealing and canopy, flown along the road corridors",
  ],
  ["Airborne LiDAR, DTM and DSM", "2022-01", "—", "2 m", "height above nearest drainage"],
  [
    "PGRA flood hazard maps",
    "in force",
    "vector",
    "—",
    "modelled flood exposure, Po River District Authority",
  ],
  ["Copernicus EMS, EMSR192", "2016-11", "vector", "—", "flood extent actually observed"],
  [
    "City of Turin topographic database + street-tree census",
    "2025",
    "vector",
    "—",
    "the city objects and trees themselves",
  ],
];

export function TurinViewer() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    return mountTurinViewer(rootRef.current, "/data/turin/");
  }, []);

  return (
    <div>
      <div ref={rootRef} className="tv">
        <div className="tv-stage">
          <div className="tv-title tv-panel">
            <h1>Torino Urban Twin</h1>
            <p>
              Environmental digital twin of the Po&ndash;Stura confluence study area. Every city
              object (buildings, vegetation, squares, land-use areas, water and bridges) and street
              tree carries satellite measurements. Press <b>Stress</b> to highlight the objects under
              environmental stress; click any object for its values.
            </p>
            <div className="tv-stats">
              <div className="tv-stat">
                <b className="tv-s-obj">&mdash;</b>
                <span>objects</span>
              </div>
              <div className="tv-stat">
                <b className="tv-s-str">&mdash;</b>
                <span>under stress</span>
              </div>
              <div className="tv-stat">
                <b className="tv-s-tree">&mdash;</b>
                <span>trees</span>
              </div>
            </div>
          </div>

          <div className="tv-controls" role="group" aria-label="View controls">
            <button type="button" className="tv-ctl tv-stress" aria-pressed="false">
              &#9724; Stress
            </button>
            <button type="button" className="tv-ctl tv-rotate" aria-pressed="true">
              &#8635; Rotate
            </button>
            <button type="button" className="tv-ctl tv-reset">
              Recenter
            </button>
          </div>

          <aside className="tv-legend tv-panel" hidden>
            <h2>Screening</h2>
            <div className="tv-leg">
              <div className="tv-it">
                <span className="tv-dot" style={{ background: "#c0392b" }} />
                stressed
              </div>
              <div className="tv-it">
                <span className="tv-dot" style={{ background: "#8fae8f" }} />
                not stressed
              </div>
              <div className="tv-it">
                <span className="tv-dot" style={{ background: "#b7bfc2" }} />
                not assessed
              </div>
            </div>
          </aside>

          <div className="tv-chip tv-panel" />
          <div className="tv-hint">Drag to turn &middot; scroll to zoom &middot; Recenter to reset</div>
          <div className="tv-load">
            <div>
              <b>Torino Urban Twin</b>Building the digital twin&hellip;
            </div>
          </div>
        </div>
      </div>

      <div className="tv-foot">
        <p>
          Sentinel-2 (10&ndash;20&nbsp;m) &middot; SDGSAT-1 thermal (30&nbsp;m,
          22&nbsp;July&nbsp;2022) &middot; PlanetScope (3&nbsp;m) &middot; airborne imagery and LiDAR
          (5&nbsp;cm / 0.5&nbsp;m, January&nbsp;2022) &middot; PGRA flood hazard maps &middot;
          Copernicus EMS EMSR192 (November&nbsp;2016). City objects and street trees derived from
          Citt&agrave; di Torino open geodata,{" "}
          <a href="https://creativecommons.org/licenses/by/4.0/">CC&nbsp;BY&nbsp;4.0</a>. Meant for
          spotting and prioritising problems, not for detailed design.
        </p>
        <details>
          <summary>The satellite scenes behind these numbers</summary>
          <div className="tv-table">
            <table>
              <thead>
                <tr>
                  <th>Source</th>
                  <th>Acquired</th>
                  <th>Bands</th>
                  <th>Resolution</th>
                  <th>What it feeds</th>
                </tr>
              </thead>
              <tbody>
                {S2_DATES.map(([d, n]) => (
                  <tr key={d}>
                    <td>Sentinel-2 MSI</td>
                    <td>{d}</td>
                    <td>B04, B08, B11, B8A</td>
                    <td>10 m / 20 m</td>
                    <td>{n}</td>
                  </tr>
                ))}
                {OTHER_SOURCES.map((r) => (
                  <tr key={r[0]}>
                    {r.map((c, i) => (
                      <td key={i}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>
    </div>
  );
}
