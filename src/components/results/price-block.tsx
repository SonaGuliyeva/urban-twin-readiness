import {
  COMMERCIAL_PRICES,
  budgetFit,
  coverageCost,
  money,
  type CommercialPrice,
  type SpendId,
} from "@/data/commercial-prices";

const FIT_TEXT = {
  fits: { text: "Within your budget", cls: "bg-primary/10 text-primary" },
  maybe: { text: "Possibly within your budget", cls: "bg-amber-500/15 text-amber-800" },
  beyond: {
    text: "Above your budget: start with a pilot area",
    cls: "bg-muted text-foreground/80",
  },
} as const;

/** Indicative prices of one commercial product, and what one coverage of the area would cost. */
export function PriceBlock({
  name,
  price,
  area,
  spend,
}: {
  name?: string;
  price?: CommercialPrice;
  area?: number;
  spend?: SpendId;
}) {
  const p = price ?? (name ? COMMERCIAL_PRICES[name] : undefined);
  if (!p) return null;
  return (
    <div className="mt-4 rounded-md bg-muted/40 p-3 text-sm">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        Indicative price
      </p>
      {p.note && <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{p.note}</p>}
      <ul className="mt-1.5 space-y-2">
        {p.options.map((o) => {
          const unit = o.unit === "scene" ? `per scene of about ${o.sceneKm2} km²` : "per km²";
          const kind = o.newImage !== undefined ? "newImage" : "archive";
          const cost = area ? coverageCost(o, area, kind) : undefined;
          const fit = cost !== undefined && spend ? budgetFit(cost, spend) : undefined;
          return (
            <li key={o.product}>
              <p className="font-medium text-foreground">{o.product}</p>
              <p className="text-xs text-muted-foreground">
                {o.archive !== undefined && `archive ${money(o.archive, o.currency)}`}
                {o.archive !== undefined && o.newImage !== undefined && " · "}
                {o.newImage !== undefined && `new image ${money(o.newImage, o.currency)}`} {unit}
                {o.minKm2 ? ` · minimum order ${o.minKm2.toLocaleString("en-GB")} km²` : ""}
              </p>
              {cost !== undefined && (
                <p className="mt-0.5 text-xs text-foreground/85">
                  {kind === "newImage" ? "One new image" : "One coverage"} of your{" "}
                  {area!.toLocaleString("en-GB")} km²: about{" "}
                  <span className="font-semibold">{money(cost, o.currency)}</span>
                  {fit && (
                    <span
                      className={`ml-2 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${FIT_TEXT[fit].cls}`}
                    >
                      {FIT_TEXT[fit].text}
                    </span>
                  )}
                </p>
              )}
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-[11px] text-muted-foreground">
        Indicative price; source: {p.source}. Excludes taxes and priority tasking.
      </p>
    </div>
  );
}
