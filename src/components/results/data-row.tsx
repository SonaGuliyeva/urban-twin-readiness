import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { AccessBadge, MissionFacts } from "@/components/catalogue/mission-facts";
import { PORTAL_INFO, type DataLink } from "@/data/dataset-links";
import { portalFor } from "@/data/eo-catalogue";
import type { EOMission } from "@/data/eo-catalogue";
import { useT } from "@/i18n";

/**
 * Short form of a mission's detail for a list: the first value, without the sensor name. For
 * thermal datasets the detail of the thermal sensor is shown, which is often much coarser than
 * the optical one (Landsat: 30 m optical, 100 m thermal).
 */
function detail(m: EOMission, thermal = false) {
  if (thermal && m.thermalResolution) return m.thermalResolution;
  return m.resolution === "Not listed" ? "" : m.resolution.split(" (")[0].split(";")[0];
}

/** Satellites that provide a dataset. Selecting one shows its main facts in place. */
export function MissionList({
  missions,
  other = [],
  tone = "eo",
  thermal = false,
}: {
  missions: EOMission[];
  other?: string[];
  tone?: "eo" | "commercial";
  thermal?: boolean;
}) {
  const [openId, setOpenId] = useState<string | null>(null);
  const { t } = useT();
  if (missions.length === 0 && other.length === 0) return null;
  const nameClass =
    tone === "commercial" ? "text-amber-800 decoration-amber-800/30" : "text-eo decoration-eo/30";
  return (
    <ul className="space-y-1 text-sm">
      {missions.map((m) => {
        const open = openId === m.id;
        return (
          <li key={m.id}>
            <button
              type="button"
              onClick={() => setOpenId(open ? null : m.id)}
              aria-expanded={open}
              className="flex w-full items-baseline justify-between gap-3 text-left"
            >
              <span
                className={`font-medium underline decoration-dotted underline-offset-4 hover:decoration-solid ${nameClass}`}
              >
                {m.name}
              </span>
              <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                {[
                  detail(m, thermal),
                  tone === "commercial"
                    ? ""
                    : m.access === "Free"
                      ? t("free", "gratuito")
                      : m.access.toLowerCase(),
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </span>
            </button>
            {open && (
              <div className="mt-2 mb-3 rounded-lg border border-border bg-card p-3 shadow-card print:hidden">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs text-muted-foreground">
                    {m.operator}
                    <br />
                    {m.satellites}
                  </p>
                  <AccessBadge access={m.access} />
                </div>
                <div className="mt-2.5">
                  <MissionFacts m={m} />
                </div>
                {m.accessNote && (
                  <p className="mt-2 text-xs text-muted-foreground">{m.accessNote}</p>
                )}
                {portalFor(m) && (
                  <a
                    href={portalFor(m)!.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 flex items-center justify-between gap-2 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90"
                  >
                    <span>
                      {t("Download from", "Scarica da")} {portalFor(m)!.label.split(" (")[0]}
                    </span>
                    <span aria-hidden>↗</span>
                  </a>
                )}
                {portalFor(m) && PORTAL_INFO[portalFor(m)!.url]?.register && (
                  <a
                    href={PORTAL_INFO[portalFor(m)!.url]!.register!.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block text-[11px] text-muted-foreground underline decoration-border underline-offset-2 hover:text-primary"
                  >
                    {t("Free account needed", "Serve un account gratuito")}:{" "}
                    {PORTAL_INFO[portalFor(m)!.url]!.register!.label} ↗
                  </a>
                )}
                <Link
                  to="/catalogue"
                  className="mt-2.5 inline-block text-xs font-medium text-primary underline-offset-2 hover:underline"
                >
                  {t("Compare all satellites →", "Confronta tutti i satelliti →")}
                </Link>
              </div>
            )}
          </li>
        );
      })}
      {other.length > 0 && (
        <li className="pt-0.5 text-xs text-muted-foreground">
          {missions.length > 0 ? t("Other sources: ", "Altre fonti: ") : ""}
          {other.join(", ")}
        </li>
      )}
    </ul>
  );
}

/** One dataset in the list of satellite data to add. */
export function DataRow({
  title,
  what,
  objectives,
  partial,
  update = false,
  note,
  missions,
  other,
  links,
  thermal = false,
}: {
  thermal?: boolean;
  title: string;
  what?: string;
  objectives: string[];
  partial: boolean;
  update?: boolean;
  note?: string;
  missions: EOMission[];
  other: string[];
  links: DataLink[];
}) {
  const { t } = useT();
  return (
    <li className="grid gap-x-10 gap-y-3 py-5 break-inside-avoid md:grid-cols-[minmax(0,1fr)_17rem] print:grid-cols-[minmax(0,1fr)_14rem] print:py-2">
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h4 className="text-base font-semibold text-foreground print:text-sm">{title}</h4>
          {partial && (
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">
              {t("You have it, not yet in the twin", "Lo avete, non ancora nel gemello")}
            </span>
          )}
          {update && (
            <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
              {t(
                "You have it, but it is old or not detailed enough: update it",
                "Lo avete, ma è vecchio o poco dettagliato: aggiornatelo",
                "Vous l'avez, mais elle est ancienne ou pas assez détaillée : mettez-la à jour",
              )}
            </span>
          )}
        </div>
        {what && (
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground print:hidden">{what}</p>
        )}
        {objectives.length > 0 && (
          <p className="mt-1.5 text-xs text-muted-foreground">
            <span className="font-semibold text-foreground/70">{t("For: ", "Per: ")}</span>
            {objectives.join(" · ")}
          </p>
        )}
        {note && (
          <p className="mt-3 rounded-md border-l-2 border-recommended bg-recommended/10 px-3 py-2 text-xs leading-relaxed text-foreground/85 print:hidden">
            {note}
          </p>
        )}
      </div>
      {(missions.length > 0 || other.length > 0) && (
        <div className="md:border-l md:border-border md:pl-6 print:border-l print:pl-4">
          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            {missions.length > 0 ? t("Satellites", "Satelliti") : t("Sources", "Fonti")}
          </p>
          <MissionList missions={missions} other={other} thermal={thermal} />
          {/* Products without a satellite of their own: link to the portal that holds them */}
          {missions.length === 0 &&
            links.map((l) => (
              <div key={l.url} className="mt-2 print:hidden">
                <a
                  href={l.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-2 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90"
                >
                  <span>
                    {t("Download from", "Scarica da")} {l.label.split(" (")[0]}
                  </span>
                  <span aria-hidden>↗</span>
                </a>
                {PORTAL_INFO[l.url]?.register && (
                  <a
                    href={PORTAL_INFO[l.url]!.register!.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block text-[11px] text-muted-foreground underline decoration-border underline-offset-2 hover:text-primary"
                  >
                    {t("Free account needed", "Serve un account gratuito")}:{" "}
                    {PORTAL_INFO[l.url]!.register!.label} ↗
                  </a>
                )}
              </div>
            ))}
        </div>
      )}
    </li>
  );
}
