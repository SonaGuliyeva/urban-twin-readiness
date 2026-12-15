import { SPEND_LEVELS, type SpendId } from "@/data/commercial-prices";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  CORE_OBJECTIVE_IDS,
  EO_FIT_LABEL,
  EO_FIT_SHORT,
  POLICY_THEMES,
  getDatasetsForObjectives,
  type ImplementationLevel,
} from "@/data";
import { PLAIN_DATASETS } from "@/data/plain-language";
import {
  START_OPTIONS,
  STATUS_OPTIONS,
  QUALITY_YEARS,
  encodeQuality,
  encodeStatus,
  hasFlag,
  prefillFor,
  withFlag,
  type HaveStatus,
  type QualityMap,
  type StartKey,
  type StatusMap,
} from "@/components/results/readiness";
import { useT } from "@/i18n";

export const Route = createFileRoute("/configure")({
  head: () => ({
    meta: [
      { title: "Configurator — UrbanTwinReadiness" },
      {
        name: "description",
        content:
          "Select your environmental objectives and technical maturity level to generate a minimum data requirements profile for your Urban Digital Twin.",
      },
    ],
  }),
  component: ConfigurePage,
});

// Technical Maturity Levels, as used in the author's related Urban Digital Twin survey
// instrument (national and subnational government questionnaires).

function ConfigurePage() {
  const navigate = useNavigate();
  const { t, tr, lang } = useT();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [start, setStart] = useState<StartKey>("status");
  const [status, setStatus] = useState<StatusMap>({});
  const [quality, setQuality] = useState<QualityMap>({});
  const [city, setCity] = useState("");
  const [budget, setBudget] = useState(false);
  const [spend, setSpend] = useState<SpendId | undefined>(undefined);
  const [area, setArea] = useState("");

  const toggle = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const canSubmit = selected.size > 0;
  const totalSelected = selected.size;

  const objectiveById = useMemo(
    () => new Map(POLICY_THEMES.flatMap((g) => g.objectives).map((o) => [o.id, o])),
    [],
  );
  const plannedThemes = useMemo(
    () =>
      POLICY_THEMES.map((g) => ({
        theme: g.theme,
        objectives: g.objectives.filter((o) => !CORE_OBJECTIVE_IDS.includes(o.id)),
      })).filter((g) => g.objectives.length > 0),
    [],
  );

  // All datasets for the chosen objectives (full pool, independent of level)
  const pool = useMemo(
    () => getDatasetsForObjectives(Array.from(selected), "predictive", budget),
    [selected, budget],
  );
  const poolNames = useMemo(() => pool.map((d) => d.name), [pool]);

  const chooseStart = (k: StartKey) => {
    setStart(k);
    setStatus(prefillFor(k, pool));
  };
  // Apply the suggested answers once the first objectives are chosen
  const [prefilled, setPrefilled] = useState(false);
  if (!prefilled && pool.length > 0) {
    setPrefilled(true);
    setStatus(prefillFor(start, pool));
  }
  // English title as the grouping key, so rows merge the same way in every language
  const titleOf = (n: string) => PLAIN_DATASETS[n]?.title ?? n;
  // Rows: one per plain-language title (two datasets can describe the same thing)
  const rows = useMemo(() => {
    const seen = new Set<string>();
    return pool.filter((d) => {
      const t = titleOf(d.name);
      if (seen.has(t)) return false;
      seen.add(t);
      return true;
    });
  }, [pool]);
  const setOne = (name: string, v: HaveStatus | undefined) =>
    setStatus((prev) => {
      const next = { ...prev };
      for (const d of pool) {
        if (titleOf(d.name) !== titleOf(name)) continue;
        if (v) next[d.name] = v;
        else delete next[d.name];
      }
      return next;
    });
  // Age and detail of data the city holds, set for every dataset with the same title
  const setFlag = (name: string, flag: "old" | "coarse", on: boolean) =>
    setQuality((prev) => {
      const next = { ...prev };
      for (const d of pool) {
        if (titleOf(d.name) !== titleOf(name)) continue;
        const v = withFlag(prev[d.name], flag, on);
        if (v) next[d.name] = v;
        else delete next[d.name];
      }
      return next;
    });
  const level: ImplementationLevel = start === "none" ? "status" : start;

  const handleGenerate = () => {
    if (!canSubmit) return;
    navigate({
      to: "/results",
      search: {
        objectives: Array.from(selected).join(","),
        level,
        start,
        have: encodeStatus(poolNames, status),
        q: encodeQuality(poolNames, quality) || undefined,
        city: city.trim() || undefined,
        budget: budget || undefined,
        spend: budget ? spend : undefined,
        area: Number(area) > 0 ? Number(area) : undefined,
        lang: lang !== "en" ? lang : undefined,
      },
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <header className="mb-10">
        <p className="text-xs font-semibold text-muted-foreground">
          {t("Configurator", "Configuratore")}
        </p>
        <h1 className="mt-2 text-4xl text-foreground sm:text-5xl">
          {t("Define your assessment", "Imposta la valutazione")}
        </h1>
        <p className="mt-3 max-w-2xl text-base text-muted-foreground">
          {t(
            "Choose your objectives, say where your city starts, and tell us which data you already have. You get a one-page summary for decision-makers and a list of what to add first.",
            "Scegli gli obiettivi, indica da dove parte la città e quali dati avete già. Riceverai una sintesi di una pagina per gli amministratori e l'elenco di che cosa aggiungere per primo.",
          )}
        </p>
      </header>

      {/* Urban environmental objectives */}
      <section className="rounded-xl border border-border bg-card p-6 shadow-card sm:p-8">
        <div className="flex items-baseline justify-between">
          <h2 className="font-serif text-2xl text-foreground">
            {t("Urban environmental objectives", "Obiettivi ambientali urbani")}
          </h2>
          <span className="font-mono text-xs text-muted-foreground">
            {totalSelected} {t("selected", totalSelected === 1 ? "selezionato" : "selezionati")}
          </span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          {t(
            "Select the objectives that matter to your city. The first version covers the ones that can be selected now.",
            "Seleziona gli obiettivi importanti per la tua città. Questa prima versione copre quelli selezionabili ora.",
          )}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {t(
            "Objectives aligned with EU and UN environmental policy (European Green Capital Award, SDG 11) and checked against city climate strategies.",
            "Obiettivi allineati alle politiche ambientali di UE e ONU (European Green Capital Award, SDG 11) e verificati sulle strategie climatiche delle città.",
          )}
        </p>

        <div className="mt-6 space-y-6">
          {POLICY_THEMES.map((group) => (
            <details key={group.theme} className="group rounded-lg border border-border">
              <summary className="flex cursor-pointer items-center justify-between gap-3 px-4 py-3">
                <span className="min-w-0">
                  <span className="text-sm font-semibold text-foreground">{tr(group.theme)}</span>
                  {group.blurb ? (
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {tr(group.blurb)}
                    </span>
                  ) : null}
                </span>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {group.objectives.filter((o) => selected.has(o.id)).length > 0
                    ? `${group.objectives.filter((o) => selected.has(o.id)).length} ${t("selected", "selezionati")} · `
                    : ""}
                  {group.objectives.filter((o) => CORE_OBJECTIVE_IDS.includes(o.id)).length > 0
                    ? `${group.objectives.filter((o) => CORE_OBJECTIVE_IDS.includes(o.id)).length} ${t("available now", "disponibili ora")}`
                    : `${group.objectives.length} ${t("planned", "in programma")}`}
                </span>
              </summary>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 px-4 pb-4">
                {group.objectives.map((obj) => {
                  const available = CORE_OBJECTIVE_IDS.includes(obj.id);
                  const active = selected.has(obj.id);
                  return (
                    <button
                      key={obj.id}
                      type="button"
                      disabled={!available}
                      onClick={() => toggle(obj.id)}
                      aria-pressed={available ? active : undefined}
                      title={obj.eoFit ? tr(EO_FIT_LABEL[obj.eoFit]) : undefined}
                      className={[
                        "flex items-start gap-3 rounded-md border px-4 py-3 text-left text-sm transition-all",
                        !available
                          ? "cursor-not-allowed border-dashed border-border bg-muted/30 text-muted-foreground"
                          : active
                            ? "border-primary bg-primary/10 text-foreground shadow-card"
                            : "border-border bg-white text-foreground hover:border-primary/50",
                      ].join(" ")}
                    >
                      <span
                        className={[
                          "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border",
                          !available
                            ? "border-border bg-transparent"
                            : active
                              ? "border-primary bg-primary text-white"
                              : "border-border bg-white",
                        ].join(" ")}
                        aria-hidden
                      >
                        {available && active && (
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            className="h-3 w-3"
                            stroke="currentColor"
                            strokeWidth="3"
                          >
                            <path d="M5 12l5 5 9-11" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </span>
                      <span className="leading-snug">
                        {tr(obj.label)}
                        <span className="mt-0.5 block text-xs opacity-70">
                          {obj.eoFit
                            ? `${t("Satellite contribution", "Contributo satellitare")}: ${tr(EO_FIT_SHORT[obj.eoFit])}`
                            : ""}
                          {!available && (obj.eoFit ? " · " : "") + t("Planned", "In programma")}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </details>
          ))}
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          {t(
            "Objectives marked Planned will be added in later versions. Objectives can be combined; the data list merges them.",
            "Gli obiettivi «In programma» arriveranno nelle prossime versioni. Gli obiettivi si possono combinare: l'elenco dei dati li unisce.",
          )}
        </p>
      </section>

      {/* Starting point */}
      <section className="mt-8 rounded-xl border border-border bg-card p-6 shadow-card sm:p-8">
        <h2 className="font-serif text-2xl text-foreground">
          {t("Where does your city start?", "Da dove parte la tua città?")}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {t(
            "Pick the closest description of what you have today: no twin yet, or one of five maturity levels. It fills in the data list below, and you can change any answer.",
            "Scegli la descrizione più vicina a ciò che avete oggi: nessun gemello, oppure uno dei cinque livelli di maturità. Compila l'elenco dei dati qui sotto e ogni risposta si può cambiare.",
          )}
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {START_OPTIONS.map((o) => {
            const active = start === o.id;
            return (
              <button
                key={o.id}
                type="button"
                onClick={() => chooseStart(o.id)}
                aria-pressed={active}
                className={[
                  "rounded-lg border p-4 text-left transition-all",
                  active
                    ? "border-primary bg-primary/5 shadow-card"
                    : "border-border bg-surface-elevated hover:border-primary/40 hover:bg-muted",
                ].join(" ")}
              >
                <span className="font-serif text-lg text-foreground">{tr(o.title)}</span>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{tr(o.desc)}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Budget */}
      <section className="mt-8 rounded-xl border border-border bg-card p-6 shadow-card sm:p-8">
        <h2 className="font-serif text-2xl text-foreground">
          {t("Can the city invest in data?", "La città può investire in dati?")}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {t(
            "Free, open satellite data are always included. If the city has a budget, the profile also suggests commercial imagery where it improves on the open data: finer detail, images on request or all-weather radar.",
            "I dati satellitari gratuiti e aperti sono sempre inclusi. Se la città ha un budget, il profilo suggerisce anche immagini commerciali dove migliorano i dati aperti: più dettaglio, immagini su richiesta o radar con qualsiasi tempo.",
          )}
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {[
            {
              on: false,
              title: t("Open data only", "Solo dati aperti"),
              desc: t(
                "Use freely available satellite data. No spending required.",
                "Usa i dati satellitari gratuiti. Nessuna spesa necessaria.",
              ),
            },
            {
              on: true,
              title: t("Budget for commercial data", "Budget per dati commerciali"),
              desc: t(
                "Also include paid imagery with finer detail or taken on request, where it helps.",
                "Includi anche immagini a pagamento più dettagliate o riprese su richiesta, dove servono.",
              ),
            },
          ].map((o) => {
            const active = budget === o.on;
            return (
              <button
                key={String(o.on)}
                type="button"
                onClick={() => setBudget(o.on)}
                aria-pressed={active}
                className={[
                  "rounded-lg border p-4 text-left transition-all",
                  active
                    ? "border-primary bg-primary/5 shadow-card"
                    : "border-border bg-surface-elevated hover:border-primary/40 hover:bg-muted",
                ].join(" ")}
              >
                <span className="font-serif text-lg text-foreground">{o.title}</span>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{o.desc}</p>
              </button>
            );
          })}
        </div>

        {budget && (
          <div className="mt-6 border-t border-border pt-6">
            <h3 className="font-serif text-lg text-foreground">
              {t(
                "Roughly how much could the city spend on data each year?",
                "Quanto potrebbe spendere la città in dati ogni anno, all'incirca?",
              )}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {t(
                "Used only to compare with indicative prices of commercial imagery. Prices are given per km², so the area to cover matters as much as the budget.",
                "Serve solo per il confronto con i prezzi indicativi delle immagini commerciali. I prezzi sono al km², quindi l'area da coprire conta quanto il budget.",
              )}
            </p>
            <div
              className="mt-4 flex flex-wrap gap-2"
              role="group"
              aria-label={t("Yearly budget", "Budget annuale")}
            >
              {SPEND_LEVELS.map((l) => {
                const active = spend === l.id;
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setSpend(active ? undefined : l.id)}
                    aria-pressed={active}
                    className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                      active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-surface-elevated text-foreground hover:bg-muted"
                    }`}
                  >
                    {tr(l.label)}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Area: used to price commercial imagery in the summary */}
      <section className="mt-8 rounded-xl border border-border bg-card p-6 shadow-card sm:p-8">
        <label className="block max-w-md">
          <span className="font-serif text-2xl text-foreground">
            {t("Area to cover, in km²", "Area da coprire, in km²")}{" "}
            <span className="font-sans text-sm text-muted-foreground">
              ({t("optional", "facoltativo")})
            </span>
          </span>
          <span className="mt-2 block text-sm text-muted-foreground">
            {t(
              "The whole city or a pilot district. Used to price commercial imagery in the summary.",
              "L'intera città o un quartiere pilota. Serve a stimare le immagini commerciali nella sintesi.",
            )}
          </span>
          <input
            type="number"
            min={1}
            inputMode="decimal"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder={t("for example 130", "per esempio 130")}
            className="mt-3 w-full rounded-md border border-border bg-surface-elevated px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
        </label>
      </section>

      {/* Data checklist */}
      <details className="group mt-8 rounded-xl border border-border bg-card p-6 shadow-card sm:p-8">
        <summary className="cursor-pointer list-none">
          <span className="font-serif text-2xl text-foreground">
            {t(
              "Optional: mark the data you already have",
              "Facoltativo: segna i dati che avete già",
            )}
          </span>
          <span className="mt-1 block text-sm text-muted-foreground">
            {t(
              "Skip this if you are not sure. You still get the minimum satellite data to start with.",
              "Salta questo passo se non sei sicuro. Riceverai comunque i dati satellitari minimi per partire.",
            )}
          </span>
        </summary>
        <div className="mt-6">
          {pool.length === 0 ? (
            <p className="mt-2 text-sm text-muted-foreground">
              {t(
                "Choose at least one objective above and the data list appears here.",
                "Scegli almeno un obiettivo qui sopra e l'elenco dei dati comparirà qui.",
              )}
            </p>
          ) : (
            <>
              <p className="mt-2 text-sm text-muted-foreground">
                {t(
                  "For each item: is it already in your digital twin, do you have it but not in the twin, or do you not have it? Leave an item blank if you are not sure. For data you have, also say whether they are older than five years or less detailed than needed: such data count as needing an update.",
                  "Per ogni voce: è già nel gemello digitale, lo avete ma non nel gemello, o non lo avete? Lascia vuota la voce se non sei sicuro. Per i dati che avete, indica anche se hanno più di cinque anni o sono meno dettagliati del necessario: questi dati contano come da aggiornare.",
                  "Pour chaque élément : est-il déjà dans votre jumeau numérique, l'avez-vous sans qu'il soit dans le jumeau, ou ne l'avez-vous pas ? Laissez vide si vous n'êtes pas sûr. Pour les données que vous avez, indiquez aussi si elles ont plus de cinq ans ou sont moins détaillées que nécessaire : elles comptent alors comme à mettre à jour.",
                )}
              </p>
              <ul className="mt-6 divide-y divide-border">
                {rows.map((d) => {
                  const plain = PLAIN_DATASETS[d.name];
                  const cur = status[d.name];
                  const q = quality[d.name];
                  const held = cur === "have" || cur === "partial";
                  return (
                    <li
                      key={d.name}
                      className="grid gap-3 py-4 md:grid-cols-[1fr_auto] md:items-center"
                    >
                      <div>
                        <p className="font-medium text-foreground">
                          {plain ? tr(plain.title) : d.name}
                        </p>
                        <p className="mt-0.5 text-sm text-muted-foreground">
                          {tr(plain?.what)}
                          {d.priority === "essential" && (
                            <span className="ml-2 text-xs font-semibold text-essential">
                              {t("Must have", "Indispensabile")}
                            </span>
                          )}
                          {d.source === "satellite" && d.cost !== "commercial" && (
                            <span className="ml-2 text-xs font-semibold text-eo">
                              {t("Free satellite data", "Dato satellitare gratuito")}
                            </span>
                          )}
                          {d.cost === "commercial" && (
                            <span className="ml-2 text-xs font-semibold text-amber-700">
                              {t("Commercial", "Commerciale")}
                            </span>
                          )}
                        </p>
                      </div>
                      <div
                        role="group"
                        aria-label={`${t("Status of", "Stato di")} ${plain ? tr(plain.title) : d.name}`}
                        className="grid min-w-[17rem] grid-cols-3 overflow-hidden rounded-md border border-border text-xs"
                      >
                        {STATUS_OPTIONS.map((o) => {
                          const active = cur === o.id;
                          const on =
                            o.id === "have"
                              ? "bg-accent text-accent-foreground"
                              : o.id === "partial"
                                ? "bg-recommended text-white"
                                : "bg-foreground/70 text-background";
                          return (
                            <button
                              key={o.id}
                              type="button"
                              title={tr(o.long)}
                              aria-pressed={active}
                              onClick={() => setOne(d.name, active ? undefined : o.id)}
                              className={`px-2 py-2 ${o.id !== "have" ? "border-l border-border" : ""} ${
                                active ? on : "bg-card text-muted-foreground hover:bg-muted"
                              }`}
                            >
                              {tr(o.short)}
                            </button>
                          );
                        })}
                      </div>
                      {held && (
                        <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-muted-foreground md:col-span-2">
                          {(
                            [
                              [
                                "old",
                                t(
                                  `Older than ${QUALITY_YEARS} years`,
                                  `Più vecchio di ${QUALITY_YEARS} anni`,
                                  `Plus de ${QUALITY_YEARS} ans`,
                                ),
                              ],
                              [
                                "coarse",
                                t(
                                  "Less detailed or covering less than needed",
                                  "Meno dettagliato o con copertura minore del necessario",
                                  "Moins détaillé ou couvrant moins que nécessaire",
                                ),
                              ],
                            ] as const
                          ).map(([flag, label]) => (
                            <label
                              key={flag}
                              className="inline-flex cursor-pointer items-center gap-1.5"
                            >
                              <input
                                type="checkbox"
                                className="h-3.5 w-3.5 accent-[hsl(var(--primary))]"
                                checked={hasFlag(q, flag)}
                                onChange={(e) => setFlag(d.name, flag, e.target.checked)}
                              />
                              {label}
                            </label>
                          ))}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>
      </details>

      {/* City + Generate */}
      <section className="mt-8 rounded-xl border border-border bg-card p-6 shadow-card sm:p-8">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <label htmlFor="city" className="font-serif text-2xl text-foreground">
              {t("City name", "Nome della città")}{" "}
              <span className="text-sm font-sans text-muted-foreground">
                ({t("optional", "facoltativo")})
              </span>
            </label>
            <p className="mt-2 text-sm text-muted-foreground">
              {t(
                "Used only to label the generated profile. No data are stored.",
                "Serve solo a intitolare il profilo. Nessun dato viene salvato.",
              )}
            </p>
            <input
              id="city"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder={t("e.g. Bologna, Lisbon, Helsinki", "es. Bologna, Modena, Lecce")}
              className="mt-4 w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40"
            />
          </div>
          <button
            type="button"
            onClick={handleGenerate}
            disabled={!canSubmit}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow-card transition-all hover:bg-primary/90 hover:shadow-elevated disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
          >
            {t("See your readiness", "Vedi il risultato")}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        {!canSubmit && (
          <p className="mt-4 text-xs text-muted-foreground">
            {t(
              "Select at least one environmental objective to continue.",
              "Seleziona almeno un obiettivo ambientale per continuare.",
            )}
          </p>
        )}
      </section>
    </div>
  );
}
