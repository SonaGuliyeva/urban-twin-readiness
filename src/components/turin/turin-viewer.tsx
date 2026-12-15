import { useEffect, useRef } from "react";
import { mountTurinViewer } from "./turin-engine";
import "./turin-viewer.css";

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
              <b>Screening</b> to see where the criteria accumulate, then switch to{" "}
              <b>Criterion met</b> to see which ones; point at any object to read its stored values.
            </p>
          </div>

          <div className="tv-controls" role="group" aria-label="View controls">
            <button type="button" className="tv-ctl tv-stress" aria-pressed="false">
              &#9724; Screening
            </button>
            <button type="button" className="tv-ctl tv-rotate" aria-pressed="true">
              &#8635; Rotate
            </button>
            <button type="button" className="tv-ctl tv-reset">
              Recenter
            </button>
          </div>

          <div className="tv-dock tv-panel" hidden>
            <div className="tv-seg" role="group" aria-label="Colour objects by">
              <button type="button" className="tv-m-count" aria-pressed="true">
                Number of criteria met
              </button>
              <button type="button" className="tv-m-crit" aria-pressed="false">
                Criterion met
              </button>
            </div>
            <div className="tv-legend" />
            <div className="tv-legnote" />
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
    </div>
  );
}
