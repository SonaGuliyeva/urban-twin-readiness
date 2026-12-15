import { useT } from "@/i18n";

/**
 * Readiness at a glance: one verdict, three counts and one bar that splits the open satellite
 * data for the chosen objectives into "in your twin", "held, not yet in the twin" and "to add".
 */
export function ReadinessSummary({
  total,
  have,
  partial,
  update = 0,
  essentialTotal,
  essentialNotIn,
  essentialPartial,
  essentialUpdate = 0,
  answered,
}: {
  total: number;
  have: number;
  partial: number;
  update?: number;
  essentialTotal: number;
  essentialNotIn: number;
  essentialPartial: number;
  essentialUpdate?: number;
  answered: boolean;
}) {
  const { t } = useT();
  const missing = Math.max(total - have - partial - update, 0);

  let verdict: string;
  let next: string;
  if (!answered) {
    verdict = t(
      `${total} open satellite dataset${total === 1 ? "" : "s"} serve your objectives, ${essentialTotal} of them essential.`,
      `${total} dati satellitari aperti servono ai vostri obiettivi, di cui ${essentialTotal} essenziali.`,
      `${total} ${total === 1 ? "donnée satellitaire ouverte sert" : "données satellitaires ouvertes servent"} vos objectifs, dont ${essentialTotal} essentielle${essentialTotal === 1 ? "" : "s"}.`,
    );
    next = t(
      "You did not say which data you already have, so all of them are listed below, essentials first.",
      "Non avete indicato quali dati avete già, quindi sono tutti elencati qui sotto, prima gli essenziali.",
    );
  } else if (essentialNotIn === 0) {
    verdict = t(
      "All essential open satellite data are already in your twin.",
      "Tutti i dati satellitari aperti essenziali sono già nel gemello.",
    );
    next = t(
      "The next step is the recommended data below.",
      "Il prossimo passo sono i dati consigliati qui sotto.",
    );
  } else {
    verdict =
      essentialUpdate > 0
        ? t(
            `${essentialNotIn} of ${essentialTotal} essential open satellite dataset${essentialTotal === 1 ? " is" : "s are"} not yet in your twin or need${essentialNotIn === 1 ? "s" : ""} updating.`,
            `${essentialNotIn} dei ${essentialTotal} dati satellitari aperti essenziali non sono ancora nel gemello o vanno aggiornati.`,
            `${essentialNotIn} des ${essentialTotal} données satellitaires ouvertes essentielles ne sont pas encore dans votre jumeau ou doivent être mises à jour.`,
          )
        : t(
            `${essentialNotIn} of ${essentialTotal} essential open satellite dataset${essentialTotal === 1 ? " is" : "s are"} not yet in your twin.`,
            `${essentialNotIn} dei ${essentialTotal} dati satellitari aperti essenziali non sono ancora nel gemello.`,
            `${essentialNotIn} des ${essentialTotal} données satellitaires ouvertes essentielles ${essentialNotIn === 1 ? "n'est" : "ne sont"} pas encore dans votre jumeau.`,
          );
    next =
      essentialPartial > 0
        ? t(
            `You already hold ${essentialPartial} of them. Linking these to the twin is the quickest step.`,
            `Ne avete già ${essentialPartial}. Collegarli al gemello è il passo più rapido.`,
            `Vous en avez déjà ${essentialPartial}. Les relier au jumeau est l'étape la plus rapide.`,
          )
        : t(
            "Start with these. They are listed first below.",
            "Partite da questi: sono i primi dell'elenco.",
          );
  }

  if (answered && essentialUpdate > 0) {
    next +=
      " " +
      t(
        `${essentialUpdate} of them ${essentialUpdate === 1 ? "is" : "are"} held but older than five years or not detailed enough, so ${essentialUpdate === 1 ? "it needs" : "they need"} an update.`,
        `${essentialUpdate} di questi ${essentialUpdate === 1 ? "è disponibile ma ha" : "sono disponibili ma hanno"} più di cinque anni o ${essentialUpdate === 1 ? "è poco dettagliato" : "sono poco dettagliati"}, quindi ${essentialUpdate === 1 ? "va aggiornato" : "vanno aggiornati"}.`,
        `${essentialUpdate} d'entre elles ${essentialUpdate === 1 ? "est disponible mais a" : "sont disponibles mais ont"} plus de cinq ans ou ${essentialUpdate === 1 ? "n'est" : "ne sont"} pas assez détaillée${essentialUpdate === 1 ? "" : "s"} : ${essentialUpdate === 1 ? "elle doit" : "elles doivent"} être mise${essentialUpdate === 1 ? "" : "s"} à jour.`,
      );
  }

  const segments = [
    { key: "have", label: t("In your twin", "Nel gemello"), n: have, className: "bg-primary" },
    {
      key: "partial",
      label: t("Held, not yet in the twin", "Disponibili, non ancora nel gemello"),
      n: partial,
      className: "bg-primary/45",
    },
    ...(update > 0
      ? [
          {
            key: "update",
            label: t(
              "Held, needs updating",
              "Disponibili, da aggiornare",
              "Disponibles, à mettre à jour",
            ),
            n: update,
            className: "bg-amber-500/70",
          },
        ]
      : []),
    {
      key: "missing",
      label: t("To add", "Da aggiungere"),
      n: missing,
      className: "bg-muted-foreground/25",
    },
  ];
  const stats = answered
    ? segments
    : [
        {
          key: "total",
          label: t("Open satellite datasets", "Dati satellitari aperti"),
          n: total,
          className: "",
        },
        { key: "ess", label: t("Essential", "Essenziali"), n: essentialTotal, className: "" },
      ];

  return (
    <section className="mt-8 rounded-xl border border-border bg-card p-6 shadow-card break-inside-avoid sm:p-8 print:p-4">
      <div className="grid gap-6 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-center">
        <div>
          <p className="text-xs font-semibold text-accent">
            {t("Readiness at a glance", "Prontezza in sintesi")}
          </p>
          <p className="mt-2 font-serif text-2xl leading-snug text-foreground sm:text-[1.7rem] print:text-xl">
            {verdict}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{next}</p>
        </div>
        <dl className={`grid gap-3 ${stats.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
          {stats.map((s) => (
            <div
              key={s.key}
              className="rounded-lg bg-muted/50 px-3 py-3 print:border print:border-black/20"
            >
              <dt className="flex items-center gap-1.5 text-xs leading-tight text-muted-foreground">
                {s.className && (
                  <span className={`h-2.5 w-2.5 shrink-0 rounded-sm ${s.className}`} aria-hidden />
                )}
                {s.label}
              </dt>
              <dd className="mt-1 font-serif text-3xl leading-none text-foreground tabular-nums">
                {s.n}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {answered && total > 0 && (
        <div className="mt-6">
          <div
            className="flex h-2.5 w-full gap-0.5 overflow-hidden rounded-full"
            role="img"
            aria-label={t(
              `Open satellite data for your objectives: ${have} in your twin, ${partial} held but not in the twin, ${missing} to add, out of ${total}.`,
              `Dati satellitari aperti per i vostri obiettivi: ${have} nel gemello, ${partial} disponibili ma non nel gemello, ${missing} da aggiungere, su ${total}.`,
              `Données satellitaires ouvertes pour vos objectifs : ${have} dans votre jumeau, ${partial} disponibles hors jumeau, ${missing} à ajouter, sur ${total}.`,
            )}
          >
            {segments
              .filter((s) => s.n > 0)
              .map((s) => (
                <div
                  key={s.key}
                  className={`${s.className} h-full print:border print:border-black/40`}
                  style={{ width: `${(s.n / total) * 100}%` }}
                />
              ))}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            {t(
              `${total} open satellite datasets serve your objectives, ${essentialTotal} of them essential. Local data (records, sensors, official maps) are not counted.`,
              `${total} dati satellitari aperti servono ai vostri obiettivi, di cui ${essentialTotal} essenziali. I dati locali (archivi, sensori, mappe ufficiali) non sono contati.`,
              `${total} données satellitaires ouvertes servent vos objectifs, dont ${essentialTotal} essentielles. Les données locales (relevés, capteurs, cartes officielles) ne sont pas comptées.`,
            )}
          </p>
        </div>
      )}
    </section>
  );
}
