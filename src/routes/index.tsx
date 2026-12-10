import { createFileRoute, Link } from "@tanstack/react-router";
import { useT } from "@/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "UrbanTwinReadiness: a web-based decision-support tool" },
      {
        name: "description",
        content:
          "Identify the minimum datasets, sources, and Earth Observation inputs required to develop Urban Digital Twins for urban environmental management.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { t } = useT();
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero-gradient">
        <div className="mx-auto max-w-4xl px-6 pb-20 pt-16 text-center sm:pt-24">
          <div>
            <p className="text-sm font-semibold text-primary">UrbanTwinReadiness</p>
            <h1 className="mt-4 mx-auto max-w-3xl text-5xl leading-[1.04] text-foreground sm:text-6xl lg:text-7xl">
              {t(
                "Satellite data for your city digital twin",
                "Dati satellitari per il gemello digitale della tua città",
              )}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80">
              {t(
                "Whether your city already has a digital twin or is only planning one, find out which data it needs, which of it you already have, and which you can get from satellites for urban environmental management.",
                "Che la tua città abbia già un gemello digitale o lo stia solo progettando, scopri quali dati servono, quali hai già e quali puoi ottenere dai satelliti per la gestione ambientale urbana.",
              )}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/configure"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-base font-medium text-primary-foreground shadow-card transition-all hover:bg-primary/90 hover:shadow-elevated"
              >
                {t("Start the assessment", "Inizia la valutazione")}
              </Link>
              <Link
                to="/turin"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-elevated px-6 py-3 text-base font-medium text-foreground transition-colors hover:bg-muted"
              >
                {t("See the Turin example", "Vedi l'esempio di Torino")}
              </Link>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              {t("No account needed.", "Nessuna registrazione.")}{" "}
              <a
                href="/UrbanTwinReadiness-brief.pdf"
                download
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                {t("Download the brief (PDF)", "Scarica la scheda (PDF, in inglese)")}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl text-foreground sm:text-4xl">
          {t("Three steps to your data profile", "Tre passi per il profilo dei dati")}
        </h2>
        <ol className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
          {[
            {
              n: "1",
              t: t("Choose what matters", "Scegli che cosa conta"),
              d: t(
                "Pick the environmental objectives that matter to your city. Each one shows how far satellite data can support it.",
                "Seleziona gli obiettivi ambientali importanti per la tua città. Per ciascuno vedi quanto possono aiutare i dati satellitari.",
              ),
            },
            {
              n: "2",
              t: t("Say where your city starts", "Indica da dove parte la città"),
              d: t(
                "From nothing at all to a real-time twin, and whether the city can invest in data. You can also mark the data you already have.",
                "Da zero a un gemello in tempo reale, e se la città può investire in dati. Puoi anche segnare i dati che hai già.",
              ),
            },
            {
              n: "3",
              t: t("Get your profile", "Ricevi il profilo"),
              d: t(
                "A one-page summary for decision-makers with an indicative first-year cost, the satellite data to add first and where to get them, funding options and a step-by-step path.",
                "Una sintesi di una pagina per gli amministratori con un costo indicativo per il primo anno, i dati satellitari da aggiungere per primi e dove trovarli, le possibili fonti di finanziamento e un percorso passo per passo.",
              ),
            },
          ].map((s) => (
            <li key={s.n} className="border-t-2 border-primary pt-5">
              <span className="font-serif text-3xl text-primary">{s.n}</span>
              <h3 className="mt-2 font-serif text-2xl text-foreground">{s.t}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
