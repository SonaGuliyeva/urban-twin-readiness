import {
  COMMERCIAL_PRICES,
  budgetFit,
  coverageCost,
  money,
  type CommercialPrice,
  type SpendId,
} from "@/data/commercial-prices";
import { useT } from "@/i18n";

const FIT_TEXT = {
  fits: { text: "Within your budget", it: "Nel vostro budget", cls: "bg-primary/10 text-primary" },
  maybe: {
    text: "Possibly within your budget",
    it: "Forse nel vostro budget",
    cls: "bg-amber-500/15 text-amber-800",
  },
  beyond: {
    text: "Above your budget: start with a pilot area",
    it: "Oltre il vostro budget: partite da un'area pilota",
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
  const { t, tr, locale } = useT();
  const p = price ?? (name ? COMMERCIAL_PRICES[name] : undefined);
  if (!p) return null;
  return (
    <div className="mt-4 rounded-md bg-muted/40 p-3 text-sm">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        {t("Indicative price", "Prezzo indicativo")}
      </p>
      {p.note && <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{tr(p.note)}</p>}
      <ul className="mt-1.5 space-y-2">
        {p.options.map((o) => {
          const unit =
            o.unit === "scene"
              ? t(
                  `per scene of about ${o.sceneKm2} km²`,
                  `per scena di circa ${o.sceneKm2} km²`,
                  `par scène d'environ ${o.sceneKm2} km²`,
                )
              : t("per km²", "al km²");
          const kind = o.newImage !== undefined ? "newImage" : "archive";
          const cost = area ? coverageCost(o, area, kind) : undefined;
          const fit = cost !== undefined && spend ? budgetFit(cost, spend) : undefined;
          return (
            <li key={o.product}>
              <p className="font-medium text-foreground">{tr(o.product)}</p>
              <p className="text-xs text-muted-foreground">
                {o.archive !== undefined &&
                  `${t("archive", "archivio")} ${money(o.archive, o.currency, locale)}`}
                {o.archive !== undefined && o.newImage !== undefined && " · "}
                {o.newImage !== undefined &&
                  `${t("new image", "nuova immagine")} ${money(o.newImage, o.currency, locale)}`}{" "}
                {unit}
                {o.minKm2
                  ? ` · ${t("minimum order", "ordine minimo")} ${o.minKm2.toLocaleString(locale)} km²`
                  : ""}
              </p>
              {cost !== undefined && (
                <p className="mt-0.5 text-xs text-foreground/85">
                  {kind === "newImage"
                    ? t("One new image of your", "Una nuova immagine dei vostri")
                    : t("One coverage of your", "Una copertura dei vostri")}{" "}
                  {area!.toLocaleString(locale)} km²: {t("about", "circa")}{" "}
                  <span className="font-semibold">{money(cost, o.currency, locale)}</span>
                  {fit && (
                    <span
                      className={`ml-2 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${FIT_TEXT[fit].cls}`}
                    >
                      {t(FIT_TEXT[fit].text, FIT_TEXT[fit].it)}
                    </span>
                  )}
                </p>
              )}
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-[11px] text-muted-foreground">
        {t("Indicative price; source", "Prezzo indicativo; fonte")}: {p.source}.{" "}
        {t("Excludes taxes and priority tasking.", "Escluse imposte e acquisizioni prioritarie.")}
      </p>
    </div>
  );
}
