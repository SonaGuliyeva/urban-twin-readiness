import { useT } from "@/i18n";
import { CollapsibleSection } from "@/components/common/collapsible-section";
import { EVIDENCE, USD_TO_EUR, roundCost } from "@/data/cost-model";
import { mailto } from "@/data/contact";

/**
 * One-page summary for decision-makers, folded at the end of the profile: three findings, three first
 * steps, the cost of the data, what usually holds cities back, and how to go on.
 * It is the part a mayor or a council reads; the technical lists follow below.
 */
export function DecisionSummary({
  city,
  findings,
  steps,
  commercialEur,
  area,
  hasBudget,
  profileUrl,
}: {
  city?: string;
  findings: string[];
  steps: string[];
  commercialEur?: number;
  area?: number;
  hasBudget: boolean;
  profileUrl: string;
}) {
  const { t, num } = useT();
  // "always": Italian otherwise writes 7700 without the thousands separator
  const eur = (v: number) =>
    `€ ${num(roundCost(v), { useGrouping: "always" } as unknown as Intl.NumberFormatOptions)}`;
  const eu = EVIDENCE.europe;
  const itl = EVIDENCE.italy;
  const src = "text-primary underline-offset-2 hover:underline";

  const subject = t(
    `Digital twin pilot${city ? ` for ${city}` : ""}: UrbanTwinReadiness`,
    `Progetto pilota gemello digitale${city ? ` per ${city}` : ""}: UrbanTwinReadiness`,
    `Projet pilote de jumeau numérique${city ? ` pour ${city}` : ""} : UrbanTwinReadiness`,
  );
  const body = t(
    `Hello,\n\nwe used UrbanTwinReadiness and would like to discuss a pilot${city ? ` for ${city}` : ""}.\n\nOur profile: ${profileUrl}\n\nBest regards,`,
    `Buongiorno,\n\nabbiamo usato UrbanTwinReadiness e vorremmo parlare di un progetto pilota${city ? ` per ${city}` : ""}.\n\nIl nostro profilo: ${profileUrl}\n\nCordiali saluti,`,
    `Bonjour,\n\nnous avons utilisé UrbanTwinReadiness et souhaiterions discuter d'un projet pilote${city ? ` pour ${city}` : ""}.\n\nNotre profil : ${profileUrl}\n\nCordialement,`,
  );

  return (
    <CollapsibleSection
      id="summary"
      eyebrow={t("Summary for decision-makers", "Sintesi per gli amministratori")}
      title={t("What this means for the city", "Che cosa significa per la città")}
      hint={t(
        "Three findings, three first steps, the cost of the data and who usually does the work",
        "Tre risultati, tre primi passi, il costo dei dati e chi di solito fa il lavoro",
        "Trois constats, trois premières étapes, le coût des données et qui fait généralement le travail",
      )}
      className="mt-10 print:mt-4"
    >
      <div className="grid gap-8 md:grid-cols-2 print:mt-3 print:grid-cols-2 print:gap-4">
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
            {t("Cost of the essential satellite data", "Costo dei dati satellitari essenziali")}
          </p>
          <p className="mt-1 font-serif text-2xl leading-tight text-foreground tabular-nums">€ 0</p>
          <p className="mt-1 text-xs text-muted-foreground">
            {t(
              "All essential datasets are open and free (Copernicus, NASA, USGS).",
              "Tutti i dati essenziali sono aperti e gratuiti (Copernicus, NASA, USGS).",
            )}
            {commercialEur
              ? t(
                  ` Optional commercial imagery: about ${eur(commercialEur)} for one coverage of your ${num(area!)} km², at list prices.`,
                  ` Immagini commerciali facoltative: circa ${eur(commercialEur)} per una copertura dei vostri ${num(area!)} km², a prezzi di listino.`,
                  ` Images commerciales facultatives : environ ${eur(commercialEur)} pour une couverture de vos ${num(area!)} km², au prix catalogue.`,
                )
              : hasBudget && !area
                ? t(
                    " Enter the area to cover in the configurator to price commercial imagery.",
                    " Inserisci l'area da coprire nel configuratore per stimare le immagini commerciali.",
                  )
                : ""}
          </p>
        </div>
        <div className="rounded-lg bg-muted/50 p-4 print:border print:border-black/20 print:p-2">
          <p className="text-xs text-muted-foreground">
            {t("What usually holds cities back", "Che cosa frena di solito le città")}
          </p>
          <p className="mt-1 font-serif text-2xl leading-tight text-foreground tabular-nums">
            {t("Skills, not data", "Competenze, non dati")}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {t(
              `${eu.skillsPct}% of European local authorities surveyed name the lack of skilled staff as a main barrier to using satellite data, ${eu.budgetPct}% a limited budget`,
              `Il ${eu.skillsPct}% degli enti locali europei intervistati indica la mancanza di personale qualificato come ostacolo principale all'uso dei dati satellitari, il ${eu.budgetPct}% il budget limitato`,
              `${eu.skillsPct} % des collectivités locales européennes interrogées citent le manque de personnel qualifié comme frein principal à l'usage des données satellitaires, ${eu.budgetPct} % un budget limité`,
            )}{" "}
            (
            <a href={eu.url} target="_blank" rel="noreferrer" className={src}>
              {eu.cite}
            </a>
            ).
          </p>
        </div>
        <div className="rounded-lg bg-muted/50 p-4 print:border print:border-black/20 print:p-2">
          <p className="text-xs text-muted-foreground">
            {t("Who does the work", "Chi fa il lavoro")}
          </p>
          <p className="mt-1 font-serif text-2xl leading-tight text-foreground tabular-nums">
            {t("Often a partner", "Spesso un partner")}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {t(
              `In Italy, ${itl.municipalitiesOutsourcePct}% of municipalities and metropolitan cities that use satellite data have it processed by companies or research centres, and ${itl.untrainedPct}% of respondents say staff are not adequately trained`,
              `In Italia il ${itl.municipalitiesOutsourcePct}% dei comuni e delle città metropolitane che usano dati satellitari li fa elaborare da aziende o centri di ricerca, e il ${itl.untrainedPct}% dei rispondenti dichiara personale non adeguatamente formato`,
              `En Italie, ${itl.municipalitiesOutsourcePct} % des communes et métropoles qui utilisent des données satellitaires les font traiter par des entreprises ou des centres de recherche, et ${itl.untrainedPct} % des répondants jugent le personnel insuffisamment formé`,
            )}{" "}
            (
            <a href={itl.url} target="_blank" rel="noreferrer" className={src}>
              {itl.cite}
            </a>
            ).
          </p>
        </div>
      </div>

      <details className="mt-3 text-xs text-muted-foreground print:hidden">
        <summary className="cursor-pointer">{t("About these figures", "Su queste cifre")}</summary>
        <p className="mt-2 max-w-3xl leading-relaxed">
          {t(
            `Data costs come from published list prices (commercial imagery: the cheapest option of each product for one coverage, US dollars converted at ${USD_TO_EUR}). Staff time and its cost are not estimated: no published benchmark for a city pilot exists yet, and the effort depends on the skills a city already has. Ask a provider for a quote based on this profile.`,
            `I costi dei dati derivano da prezzi di listino pubblicati (immagini commerciali: l'opzione più economica di ciascun prodotto per una copertura, dollari convertiti a ${String(USD_TO_EUR).replace(".", ",")}). Il tempo del personale e il suo costo non sono stimati: non esiste ancora un riferimento pubblicato per un pilota cittadino, e l'impegno dipende dalle competenze già presenti. Chiedete un preventivo a un fornitore sulla base di questo profilo.`,
            `Les coûts des données proviennent de prix catalogue publiés (images commerciales : l'option la moins chère de chaque produit pour une couverture, dollars convertis à ${String(USD_TO_EUR).replace(".", ",")}). Le temps du personnel et son coût ne sont pas estimés : il n'existe pas encore de référence publiée pour un pilote municipal, et l'effort dépend des compétences déjà présentes. Demandez un devis à un prestataire sur la base de ce profil.`,
          )}
        </p>
      </details>

      <div className="mt-6 flex flex-wrap items-center gap-3 print:hidden">
        <a
          href={mailto(subject, body)}
          className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          {t("Request a pilot for your city", "Richiedi un progetto pilota per la tua città")}
        </a>
        <a
          href="#funding"
          className="text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          {t(
            "Where the funding can come from ↑",
            "Da dove possono arrivare i fondi ↑",
            "D'où peuvent venir les financements ↑",
          )}
        </a>
      </div>
    </CollapsibleSection>
  );
}
