import { useT } from "@/i18n";
import { COST_ASSUMPTIONS, roundCost, type PilotEstimate } from "@/data/cost-model";
import { mailto } from "@/data/contact";

/**
 * One-page summary for decision-makers, at the top of the profile: three findings, three first
 * steps, an indicative first-year cost with the people and time it needs, and how to go on.
 * It is the part a mayor or a council reads; the technical lists follow below.
 */
export function DecisionSummary({
  city,
  findings,
  steps,
  estimate,
  area,
  hasBudget,
  profileUrl,
}: {
  city?: string;
  findings: string[];
  steps: string[];
  estimate: PilotEstimate;
  area?: number;
  hasBudget: boolean;
  profileUrl: string;
}) {
  const { t, num } = useT();
  const eur = (v: number) => `€ ${num(roundCost(v))}`;
  const low = estimate.staffCostEur;
  const high = low + (estimate.commercialEur ?? 0);
  const a = COST_ASSUMPTIONS;

  const subject = t(
    `Digital twin pilot${city ? ` for ${city}` : ""}: UrbanTwinReadiness`,
    `Progetto pilota gemello digitale${city ? ` per ${city}` : ""}: UrbanTwinReadiness`,
  );
  const body = t(
    `Hello,\n\nwe used UrbanTwinReadiness and would like to discuss a pilot${city ? ` for ${city}` : ""}.\n\nOur profile: ${profileUrl}\n\nBest regards,`,
    `Buongiorno,\n\nabbiamo usato UrbanTwinReadiness e vorremmo parlare di un progetto pilota${city ? ` per ${city}` : ""}.\n\nIl nostro profilo: ${profileUrl}\n\nCordiali saluti,`,
  );

  return (
    <section
      id="summary"
      className="mt-8 rounded-xl border-2 border-primary/40 bg-card p-6 shadow-card break-inside-avoid sm:p-8 print:border print:p-4"
    >
      <p className="text-xs font-semibold text-accent">
        {t("Summary for decision-makers", "Sintesi per gli amministratori")}
      </p>
      <h2 className="mt-1 font-serif text-2xl text-foreground sm:text-3xl print:text-xl">
        {t("What this means for the city", "Che cosa significa per la città")}
      </h2>

      <div className="mt-6 grid gap-8 md:grid-cols-2 print:mt-3 print:grid-cols-2 print:gap-4">
        <div>
          <h3 className="text-sm font-semibold text-foreground">
            {t("Three key findings", "Tre risultati principali")}
          </h3>
          <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-foreground/85">
            {findings.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-foreground">
            {t("Three first steps", "I primi tre passi")}
          </h3>
          <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-foreground/85">
            {steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3 print:mt-3">
        <div className="rounded-lg bg-muted/50 p-4 print:border print:border-black/20 print:p-2">
          <p className="text-xs text-muted-foreground">
            {t("Indicative cost of a pilot, first year", "Costo indicativo del pilota, primo anno")}
          </p>
          <p className="mt-1 font-serif text-2xl leading-tight text-foreground tabular-nums">
            <span className="whitespace-nowrap">{eur(low)}</span>
            {estimate.commercialEur ? (
              <>
                {" – "}
                <span className="whitespace-nowrap">{eur(high)}</span>
              </>
            ) : null}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {estimate.commercialEur
              ? t(
                  "Open data only, up to one coverage of your area with each commercial product.",
                  "Solo dati aperti, fino a una copertura della vostra area con ciascun prodotto commerciale.",
                )
              : hasBudget && !area
                ? t(
                    "Open data only. Enter the area to cover in the configurator to add commercial imagery.",
                    "Solo dati aperti. Inserisci l'area da coprire nel configuratore per aggiungere le immagini commerciali.",
                  )
                : t(
                    "Staff time only: the open satellite data are free.",
                    "Solo tempo del personale: i dati satellitari aperti sono gratuiti.",
                  )}
          </p>
        </div>
        <div className="rounded-lg bg-muted/50 p-4 print:border print:border-black/20 print:p-2">
          <p className="text-xs text-muted-foreground">{t("People", "Persone")}</p>
          <p className="mt-1 font-serif text-2xl leading-tight text-foreground tabular-nums">
            {t(
              `1 person at ${Math.round(a.staffShare * 100)}%`,
              `1 persona al ${Math.round(a.staffShare * 100)}%`,
            )}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {t(
              `About ${estimate.personDays} person-days of a GIS analyst, ideally with a university partner.`,
              `Circa ${estimate.personDays} giornate-persona di un analista GIS, meglio con un partner universitario.`,
            )}
          </p>
        </div>
        <div className="rounded-lg bg-muted/50 p-4 print:border print:border-black/20 print:p-2">
          <p className="text-xs text-muted-foreground">{t("Time", "Tempi")}</p>
          <p className="mt-1 font-serif text-2xl leading-tight text-foreground tabular-nums">
            {t(`About ${estimate.months} months`, `Circa ${estimate.months} mesi`)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {t(
              "For a pilot on one district and the essential data.",
              "Per un pilota su un quartiere con i dati essenziali.",
            )}
          </p>
        </div>
      </div>

      <details className="mt-3 text-xs text-muted-foreground print:hidden">
        <summary className="cursor-pointer">
          {t("How the cost is estimated", "Come è stimato il costo")}
        </summary>
        <p className="mt-2 max-w-3xl leading-relaxed">
          {t(
            `A rule of thumb, not a quotation: ${a.setupDays} days to set up the project, ${a.daysPerNewDataset} days for each essential dataset the city does not have yet and ${a.daysPerHeldDataset} days to link one it already holds, at €${a.dayRateEur} per day. Commercial imagery: the cheapest option of each product for one coverage of the area, with US dollar prices converted at ${a.usdToEur}. Adapt the rates to your city; taxes, software and hardware are not included.`,
            `Una stima di massima, non un preventivo: ${a.setupDays} giorni per avviare il progetto, ${a.daysPerNewDataset} giorni per ogni dato essenziale che la città non ha ancora e ${a.daysPerHeldDataset} giorni per collegarne uno già disponibile, a ${a.dayRateEur} € al giorno. Immagini commerciali: l'opzione più economica di ciascun prodotto per una copertura dell'area, con i prezzi in dollari convertiti a ${String(a.usdToEur).replace(".", ",")}. Adatta le tariffe alla tua città; IVA, software e hardware non sono inclusi.`,
          )}
        </p>
      </details>

      <div className="mt-6 flex flex-wrap items-center gap-3 print:hidden">
        <a
          href={mailto(subject, body)}
          className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          {t(
            "Discuss a pilot with Politecnico di Torino",
            "Parla di un pilota con il Politecnico di Torino",
          )}
        </a>
        <a
          href="#funding"
          className="text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          {t("Where the funding can come from ↓", "Da dove possono arrivare i fondi ↓")}
        </a>
      </div>
    </section>
  );
}
