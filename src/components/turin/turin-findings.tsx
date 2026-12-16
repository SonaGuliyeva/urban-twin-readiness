/**
 * "What it showed" for the Turin example, written for decision makers: what needs attention,
 * which kinds of object, where several problems meet, and which summers were unusual.
 * All numbers are for the 6,000 objects of the city model (82 road segments included), summer
 * 2025, from thesis Chapter 3 (Table 3-2 and the interannual record). One measure per chart,
 * so bars share one colour and are labelled directly.
 */
import { useState } from "react";
import { useT } from "@/i18n";

const TOTAL = 6000;

const STATS = [
  { value: "1,719", label: "of 6,000 objects (28.6%) need attention in summer 2025" },
  { value: "187", label: "objects face two or more problems at once" },
  {
    value: "567",
    label:
      "pedestrian areas that open satellite data could check only for flood; the airborne survey checks them all",
  },
];

const BY_CRITERION = [
  {
    name: "Surface heat",
    n: 692,
    note: "Among the hottest surfaces by day (airborne thermal survey)",
  },
  {
    name: "Drought impact on vegetation",
    n: 639,
    note: "Vegetation lost more vigour over the summer than in its usual year",
  },
  {
    name: "Flood exposure",
    n: 468,
    note: "At least 10% of the object inside the official medium-probability flood scenario",
  },
  { name: "Low summer greenness", n: 109, note: "Little vegetation in August (PlanetScope, 3 m)" },
];

const BY_CLASS = [
  { name: "Bridges", n: 5, flagged: 4, main: "flood exposure" },
  { name: "Water bodies", n: 39, flagged: 31, main: "flood exposure" },
  { name: "Road segments", n: 82, flagged: 50, main: "surface heat" },
  { name: "Land-use areas", n: 1800, flagged: 677, main: "drought impact" },
  { name: "Pedestrian areas", n: 828, flagged: 311, main: "surface heat" },
  { name: "Vegetation", n: 1258, flagged: 419, main: "drought impact" },
  { name: "Buildings", n: 1988, flagged: 227, main: "flood exposure and heat" },
];

const COMBOS = [
  {
    combo: "Surface heat + drought impact",
    n: 52,
    where: "32 land-use areas, 18 vegetation, 2 road segments",
    options: "Shade and summer care of green areas, drought-tolerant planting",
  },
  {
    combo: "Flood exposure + drought impact",
    n: 50,
    where: "30 land-use areas, 20 vegetation",
    options: "Planting that tolerates both wet and dry periods",
  },
  {
    combo: "Surface heat + low greenness",
    n: 40,
    where: "16 buildings, 10 land-use areas, 9 pedestrian areas, 5 road segments",
    options: "Trees and shade in hot, sealed places",
  },
  {
    combo: "Flood exposure + surface heat",
    n: 39,
    where: "17 land-use areas, 9 buildings, 8 pedestrian areas, 4 vegetation, 1 road segment",
    options: "Cooling that does not seal more ground: permeable and green surfaces",
  },
  {
    combo: "Flood exposure + low greenness",
    n: 4,
    where: "3 land-use areas, 1 road segment",
    options: "Removing sealed surfaces in the flood zone",
  },
  {
    combo: "Flood + heat + drought",
    n: 2,
    where: "1 land-use area, 1 vegetation",
    options: "Case for a site visit",
  },
];

// Share of all 6,000 objects whose vegetation was under stress, per summer.
const YEARS = [
  { y: 2018, pct: 1.9 },
  { y: 2019, pct: 7.4 },
  { y: 2020, pct: 7.4 },
  { y: 2021, pct: 2.0 },
  { y: 2022, pct: 30.6, note: "Po drought" },
  { y: 2023, pct: 8.4 },
  { y: 2024, pct: 5.1 },
  { y: 2025, pct: 21.8, note: "Green spring, then July heat" },
];

function SubHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="font-serif text-lg text-foreground">{children}</h3>;
}

function HBars({
  rows,
}: {
  rows: { key: string; label: string; value: number; max: number; text: string; title: string }[];
}) {
  const [hover, setHover] = useState<string | null>(null);
  return (
    <div className="mt-3 space-y-2">
      {rows.map((r) => (
        <div
          key={r.key}
          className="grid grid-cols-1 items-center gap-x-3 gap-y-1 sm:grid-cols-[13rem_1fr]"
          onMouseEnter={() => setHover(r.key)}
          onMouseLeave={() => setHover(null)}
          title={r.title}
        >
          <span className="text-sm text-foreground">{r.label}</span>
          <div className="flex items-center gap-2">
            <div className="h-3.5 flex-1">
              <div
                className={`h-full rounded-r-[4px] ${hover === r.key ? "bg-primary" : "bg-primary/80"}`}
                style={{ width: `${Math.max((r.value / r.max) * 100, 0.8)}%` }}
              />
            </div>
            <span className="w-14 shrink-0 text-right text-sm tabular-nums text-foreground/85">
              {r.text}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function TurinFindings() {
  const { t, tr, lang, num, locale: loc } = useT();
  const maxCrit = Math.max(...BY_CRITERION.map((c) => c.n));
  const maxYear = 35;
  return (
    <div className="space-y-10">
      {/* Headline numbers */}
      <div className="grid gap-4 sm:grid-cols-3">
        {STATS.map((s) => (
          <div
            key={s.value + s.label}
            className="rounded-lg border border-border bg-surface-elevated p-4"
          >
            <p className="font-serif text-4xl text-foreground">
              {lang === "it"
                ? s.value.replace(",", ".")
                : lang === "fr"
                  ? s.value.replace(",", "\u202f")
                  : s.value}
            </p>
            <p className="mt-1 text-sm leading-snug text-muted-foreground">{tr(s.label)}</p>
          </div>
        ))}
      </div>

      {/* Which problem */}
      <div>
        <SubHeading>
          {t("Which problem, how many objects", "Quale problema, quanti oggetti")}
        </SubHeading>
        <HBars
          rows={BY_CRITERION.map((c) => ({
            key: c.name,
            label: tr(c.name),
            value: c.n,
            max: maxCrit,
            text: num(c.n),
            title: `${tr(c.name)}: ${num(c.n)} ${t("objects", "oggetti")}. ${tr(c.note)}.`,
          }))}
        />
        <p className="mt-2 text-xs text-muted-foreground">
          {t(
            "Number of objects meeting each criterion, summer 2025. An object can meet more than one.",
            "Numero di oggetti che soddisfano ciascun criterio, estate 2025. Un oggetto può soddisfarne più di uno.",
          )}
        </p>
      </div>

      {/* Which objects */}
      <div>
        <SubHeading>
          {t("Which kinds of object are affected", "Quali tipi di oggetto sono colpiti")}
        </SubHeading>
        <HBars
          rows={BY_CLASS.map((c) => ({
            key: c.name,
            label: `${tr(c.name)} (${num(c.n)})`,
            value: (c.flagged / c.n) * 100,
            max: 100,
            text: `${((c.flagged / c.n) * 100).toLocaleString(loc, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`,
            title: t(
              `${c.name}: ${num(c.flagged)} of ${num(c.n)} flagged, mainly for ${c.main}.`,
              `${tr(c.name)}: ${num(c.flagged)} su ${num(c.n)} segnalati, soprattutto per ${tr(c.main)}.`,
              `${tr(c.name)} : ${num(c.flagged)} sur ${num(c.n)} signalés, surtout pour ${tr(c.main)}.`,
            ),
          }))}
        />
        <p className="mt-2 text-xs text-muted-foreground">
          {t(
            "Share of each kind of object that meets at least one criterion; the total of each kind is in brackets. Water bodies and bridges are flagged almost only for flood exposure, land-use areas and vegetation mostly for drought impact, streets and squares for heat.",
            "Quota di ciascun tipo di oggetto che soddisfa almeno un criterio; il totale di ogni tipo è tra parentesi. Corpi idrici e ponti sono segnalati quasi solo per l'esposizione alle alluvioni, aree di uso del suolo e vegetazione soprattutto per la siccità, strade e piazze per il calore.",
          )}
        </p>
      </div>

      {/* Where problems meet */}
      <div>
        <SubHeading>
          {t(
            "Where several problems meet: candidates for acting first",
            "Dove si sommano più problemi: candidati per intervenire per primi",
          )}
        </SubHeading>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[40rem] table-fixed border-collapse text-left text-sm">
            <colgroup>
              <col className="w-[27%]" />
              <col className="w-[9%]" />
              <col className="w-[32%]" />
              <col className="w-[32%]" />
            </colgroup>
            <thead>
              <tr className="text-xs text-muted-foreground">
                <th className="py-2 pr-4 font-semibold">
                  {t("Problems together", "Problemi insieme")}
                </th>
                <th className="py-2 pr-4 font-semibold">{t("Objects", "Oggetti")}</th>
                <th className="py-2 pr-4 font-semibold">{t("Where", "Dove")}</th>
                <th className="py-2 font-semibold">
                  {t("Options to consider", "Opzioni da valutare")}
                </th>
              </tr>
            </thead>
            <tbody>
              {COMBOS.map((c) => (
                <tr key={c.combo} className="border-t border-border align-top">
                  <td className="py-2.5 pr-4 font-medium text-foreground">{tr(c.combo)}</td>
                  <td className="py-2.5 pr-4 tabular-nums text-foreground/85">{c.n}</td>
                  <td className="py-2.5 pr-4 text-foreground/85">{tr(c.where)}</td>
                  <td className="py-2.5 text-foreground/85">{tr(c.options)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          {t(
            `187 of the ${num(TOTAL)} objects meet two or more criteria. Here one measure can address more than one problem. The options are indicative and need checking on site.`,
            `187 dei ${num(TOTAL)} oggetti soddisfano due o più criteri. Qui un solo intervento può risolvere più di un problema. Le opzioni sono indicative e vanno verificate sul posto.`,
            `187 des ${num(TOTAL)} objets remplissent deux critères ou plus. Ici, une seule mesure peut traiter plusieurs problèmes. Les options sont indicatives et doivent être vérifiées sur le terrain.`,
          )}
        </p>
      </div>

      {/* Unusual summers */}
      <div>
        <SubHeading>
          {t("Which summers were unusual", "Quali estati sono state anomale")}
        </SubHeading>
        <div
          className="mt-4 flex h-44 items-end gap-2 sm:gap-4"
          role="img"
          aria-label={t(
            "Share of objects with vegetation under stress, 2018 to 2025",
            "Quota di oggetti con vegetazione in sofferenza, dal 2018 al 2025",
          )}
        >
          {YEARS.map((y) => {
            const hi = Boolean(y.note);
            return (
              <div
                key={y.y}
                className="flex h-full flex-1 flex-col items-center justify-end"
                title={`${y.y}: ${y.pct}% ${t("of objects with vegetation under stress", "degli oggetti con vegetazione in sofferenza")}${y.note ? `. ${tr(y.note)}` : ""}`}
              >
                <span
                  className={`mb-1 text-xs tabular-nums ${hi ? "font-semibold text-foreground" : "text-muted-foreground"}`}
                >
                  {y.pct.toLocaleString(loc, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  })}
                  %
                </span>
                <div
                  className={`w-full max-w-12 rounded-t-[4px] ${hi ? "bg-primary" : "bg-primary/30"}`}
                  style={{ height: `${(y.pct / maxYear) * 100}%` }}
                />
              </div>
            );
          })}
        </div>
        <div className="mt-1.5 flex gap-2 border-t border-border pt-1.5 sm:gap-4">
          {YEARS.map((y) => (
            <div key={y.y} className="flex-1 text-center">
              <p
                className={`text-xs ${y.note ? "font-semibold text-foreground" : "text-muted-foreground"}`}
              >
                {y.y}
              </p>
              {y.note && (
                <p className="mt-0.5 text-[11px] leading-tight text-muted-foreground">
                  {tr(y.note)}
                </p>
              )}
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          {t(
            `Share of the ${num(TOTAL)} objects whose vegetation was under stress in each summer (Sentinel-2, 2018–2025). The record picked out 2022 and 2025 without being told which years to look for. 2022 was a drought; 2025 was a wet year in northern Italy, so its signal reflects heat after a very green spring, not a lack of water.`,
            `Quota dei ${num(TOTAL)} oggetti con vegetazione in sofferenza in ogni estate (Sentinel-2, 2018–2025). La serie ha individuato il 2022 e il 2025 senza che le fossero indicati gli anni da cercare. Il 2022 è stato un anno di siccità; il 2025 un anno piovoso nel Nord Italia, quindi il segnale riflette il caldo dopo una primavera molto verde, non la mancanza d'acqua.`,
            `Part des ${num(TOTAL)} objets dont la végétation était en stress chaque été (Sentinel-2, 2018–2025). La série a repéré 2022 et 2025 sans qu'on lui indique quelles années chercher. 2022 a été une année de sécheresse ; 2025 une année humide dans le nord de l'Italie, son signal reflète donc la chaleur après un printemps très vert, pas un manque d'eau.`,
          )}
        </p>
      </div>

      <p className="text-sm text-foreground/85">
        {t(
          "These results support screening and prioritisation: where to look first and where to send inspections or maintenance. They do not forecast future events.",
          "Questi risultati servono per lo screening e le priorità: dove guardare prima e dove mandare ispezioni o manutenzione. Non prevedono eventi futuri.",
        )}
      </p>
    </div>
  );
}
