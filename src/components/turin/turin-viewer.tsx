import { Fragment, useEffect, useRef } from "react";
import { mountTurinViewer } from "./turin-engine";
import "./turin-viewer.css";

// Every source behind the screening, grouped by what it is for.
const SOURCE_GROUPS: { group: string; rows: string[][] }[] = [
  {
    group: "Base city model",
    rows: [
      [
        "CityGML city model",
        "LOD1 solids",
        "—",
        "EPSG:25832",
        "geometry and class of 5,918 objects; the single model everything attaches to",
      ],
      ["Street-tree census (Alberate)", "City of Turin", "—", "—", "the street trees in the 3D view"],
      [
        "Road network (roads_82)",
        "Regional topographic map (CTC)",
        "—",
        "—",
        "82 road segments, screened for all four criteria alongside the object classes",
      ],
    ],
  },
  {
    group: "Thermal — surface heat",
    rows: [
      [
        "Airborne thermal survey (AVT)",
        "day 15 Aug 2025 · night 16 Aug 2025",
        "LWIR 7.5–14.0 µm",
        "1 m",
        "2025 surface-heat criterion; LST day/night, amplitude, SUHII, UTFVI",
      ],
      [
        "SDGSAT-1 TIS",
        "22 Jul 2022",
        "thermal",
        "30 m",
        "2022 surface-heat criterion (contextual); change-of-support comparison",
      ],
      ["RGB camera (PhaseOne iXM150)", "15–16 Aug 2025", "RGB", "16 cm", "albedo / ATI — available, not yet used"],
    ],
  },
  {
    group: "Optical — drought and greenness",
    rows: [
      ["Sentinel-2 MSI", "22 Jan · 19 Apr · 02 Aug · 18 Sep 2022", "B04, B08, B11, B8A", "10–20 m", "NDVI / NDWI / NDMI"],
      [
        "Sentinel-2 MSI, multi-year",
        "April & August, 2018–2025",
        "B04, B08, B11",
        "10–20 m",
        "interannual drought z-scores (NDVI & NDMI z ≥ 1)",
      ],
      [
        "PlanetScope",
        "15 Aug 2025",
        "8-band SR + udm2",
        "3 m",
        "2025 low-greenness criterion (NDVI < 0.15), finer than Sentinel-2",
      ],
    ],
  },
  {
    group: "Flood and terrain",
    rows: [
      ["PGRA flood-hazard maps", "in force", "vector", "—", "flood-exposure criterion (scenarios H / M)"],
      ["Copernicus EMS, EMSR192", "Nov 2016", "vector", "—", "validation of the flood criterion"],
      ["LiDAR DTM / DSM", "regional", "—", "—", "HAND, slope, elevation; nDSM for canopy"],
    ],
  },
  {
    group: "Control",
    rows: [
      [
        "Geodata catalogue (Catalogo_geodati)",
        "lab registry",
        "—",
        "—",
        "drives automatic dataset selection and attachment",
      ],
    ],
  },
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
            <h1>Turin Digital Twin</h1>
            <p>
              Environmental digital twin of the Po&ndash;Stura confluence study area. Press{" "}
              <b>Stress</b> to highlight the objects under environmental stress; click any object for
              its values.
            </p>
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

          <div className="tv-dock tv-panel" hidden>
            <div className="tv-legend">
              <span>low</span>
              <span className="tv-ramp" aria-hidden="true" />
              <span>high &middot; stress</span>
              <span className="tv-it">
                <span className="tv-dot" style={{ background: "#b7bfc2" }} />
                not assessed
              </span>
            </div>
          </div>

          <div className="tv-chip tv-panel" />
          <div className="tv-hint">Drag to turn &middot; scroll to zoom &middot; Recenter to reset</div>
          <div className="tv-load">
            <div>
              <b>Turin Digital Twin</b>Building the digital twin&hellip;
            </div>
          </div>
        </div>
      </div>

      <div className="tv-foot">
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
                {SOURCE_GROUPS.map((g) => (
                  <Fragment key={g.group}>
                    <tr className="tv-group">
                      <td colSpan={5}>{g.group}</td>
                    </tr>
                    {g.rows.map((r) => (
                      <tr key={r[0]}>
                        {r.map((c, i) => (
                          <td key={i}>{c}</td>
                        ))}
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>
    </div>
  );
}
