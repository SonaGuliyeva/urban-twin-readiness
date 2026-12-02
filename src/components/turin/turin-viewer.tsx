import { useEffect, useRef } from "react";
import { mountTurinViewer } from "./turin-engine";
import "./turin-viewer.css";

// Satellite scenes actually behind the screening numbers.
const SAT_SOURCES: string[][] = [
  [
    "SDGSAT-1 TIS",
    "22 Jul 2022",
    "B2, B3 (L4B thermal)",
    "30 m",
    "surface-heat criterion (relative LST threshold); scene KX10_TIS_20220722",
  ],
  [
    "Sentinel-2 MSI",
    "21 Jan · 19 Apr · 02 Aug · 18 Sep 2022",
    "B04, B08, B11, B8A",
    "10–20 m",
    "NDVI / NDWI / NDMI; the 02 Aug scene drives low summer greenness",
  ],
  [
    "Sentinel-2 MSI, summer baseline",
    "summers 2018–2025",
    "B04, B08, B11, B8A",
    "10–20 m",
    "interannual drought z-scores",
  ],
  [
    "PlanetScope SuperDove",
    "2025: 15 Aug, 29 Sep, 25 Oct, 22 Nov, 14 Dec · 2026: 11 Jan, 24 Feb, 26 Mar, 25 Apr, 10 Jul",
    "8-band SR + udm2",
    "3 m",
    "object-level greenness and declared support (measured vs context); 15 Aug 2025 and 10 Jul 2026 give the measured greenness",
  ],
];

// Vector / model inputs behind two criteria — not satellite scenes.
const NON_SAT_SOURCES: string[][] = [
  ["PGRA flood-hazard maps", "in force", "vector", "—", "flood exposure"],
  [
    "City of Turin CityGML + street-tree census",
    "2025",
    "vector / model",
    "—",
    "the city objects and street trees themselves",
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
              Environmental digital twin of the Po&ndash;Stura confluence study area. Press{" "}
              <b>Stress</b> to highlight the objects under environmental stress; click any object for
              its values.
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
          22&nbsp;July&nbsp;2022) &middot; PlanetScope SuperDove (3&nbsp;m) &middot; PGRA
          flood-hazard maps. City objects and street trees from Citt&agrave; di Torino CityGML and
          the street-tree census,{" "}
          <a href="https://creativecommons.org/licenses/by/4.0/">CC&nbsp;BY&nbsp;4.0</a>. Meant for
          spotting and prioritising problems, not for detailed design.
        </p>
        <details>
          <summary>The sources behind these numbers</summary>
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
                {SAT_SOURCES.map((r) => (
                  <tr key={r[0]}>
                    {r.map((c, i) => (
                      <td key={i}>{c}</td>
                    ))}
                  </tr>
                ))}
                <tr className="tv-group">
                  <td colSpan={5}>Non-satellite inputs, behind two criteria</td>
                </tr>
                {NON_SAT_SOURCES.map((r) => (
                  <tr key={r[0]}>
                    {r.map((c, i) => (
                      <td key={i}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="tv-note">
            Also in the archive but not used for these numbers: a Tanager hyperspectral scene
            (20&nbsp;March&nbsp;2026).
          </p>
        </details>
      </div>
    </div>
  );
}
