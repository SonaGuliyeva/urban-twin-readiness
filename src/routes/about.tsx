import { createFileRoute, Link } from "@tanstack/react-router";
import { VERSIONS } from "@/data";
import { EVIDENCE_BASE } from "@/data/dataset-links";
import { CollapsibleSection } from "@/components/common/collapsible-section";
import { useT } from "@/i18n";
import { CONTACT_EMAIL } from "@/data/contact";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — UrbanTwinReadiness" },
      {
        name: "description",
        content:
          "UrbanTwinReadiness is a web-based decision-support tool that shows a city what satellite data can add to its digital twin for environmental management, starting with floods, droughts and urban heat.",
      },
    ],
  }),
  component: AboutPage,
});

const AT_A_GLANCE: [string, string, string, string][] = [
  [
    "Who it is for",
    "City administrations, public authorities and environmental agencies, planners and consultants, researchers and students. No technical background is needed.",
    "A chi è rivolto",
    "Amministrazioni comunali, enti pubblici e agenzie ambientali, pianificatori e consulenti, ricercatori e studenti. Non servono competenze tecniche.",
  ],
  [
    "What it covers",
    "Six environmental objectives: river flood risk, stormwater, drought, urban heat, water resources, and green and blue infrastructure. Seven more are planned.",
    "Che cosa copre",
    "Sei obiettivi ambientali: rischio di alluvione fluviale, acque meteoriche, siccità, calore urbano, risorse idriche e infrastrutture verdi e blu. Altri sette sono in programma.",
  ],
  [
    "What you get",
    "A one-page summary for decision-makers with the cost of the data, the satellite data to add first, links to where to get them, commercial options if the city has a budget, funding programmes and a step-by-step path.",
    "Che cosa si ottiene",
    "Una sintesi di una pagina per gli amministratori con il costo dei dati, i dati satellitari da aggiungere per primi, i link per ottenerli, le opzioni commerciali se la città ha un budget, i programmi di finanziamento e un percorso passo per passo.",
  ],
  [
    "What it is not",
    "Not a technical feasibility study and not a forecast. It supports early scoping and discussion with stakeholders.",
    "Che cosa non è",
    "Non è uno studio di fattibilità tecnica né una previsione. Supporta le prime valutazioni e il confronto con i portatori di interesse.",
  ],
  [
    "Cost and privacy",
    "Free, with no account. Your answers stay in your browser and in the page address; the tool does not store them.",
    "Costo e privacy",
    "Gratuito, senza registrazione. Le risposte restano nel browser e nell'indirizzo della pagina; lo strumento non le salva.",
  ],
  [
    "Status",
    "Version 1.0, built on doctoral research in Earth observation and urban digital twins.",
    "Stato",
    "Versione 1.0, basata su una ricerca di dottorato su osservazione della Terra e gemelli digitali urbani.",
  ],
];

function AboutPage() {
  const { t, lang } = useT();
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <p className="text-xs font-semibold text-muted-foreground">{t("About", "Informazioni")}</p>
      <h1 className="mt-2 text-4xl text-foreground sm:text-5xl">
        {t("What this tool does", "Che cosa fa questo strumento")}
      </h1>
      <p className="mt-6 text-lg leading-relaxed text-foreground">
        {t(
          "UrbanTwinReadiness tells a city which satellite data to add to its digital twin first, where to get them and in what order. The current version covers floods, droughts, urban heat and the urban water cycle.",
          "UrbanTwinReadiness indica a una città quali dati satellitari aggiungere per primi al suo gemello digitale, dove trovarli e in quale ordine. Questa versione copre alluvioni, siccità, calore urbano e ciclo urbano dell'acqua.",
        )}
      </p>

      <dl className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {AT_A_GLANCE.map(([te, de, ti, di]) => (
          <div key={te} className="border-t-2 border-primary pt-3">
            <dt className="font-serif text-lg text-foreground">{t(te, ti)}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{t(de, di)}</dd>
          </div>
        ))}
      </dl>

      <h2 className="mt-14 font-serif text-2xl text-foreground">
        {t("How it works", "Come funziona")}
      </h2>
      <ol className="mt-4 grid gap-4 sm:grid-cols-3">
        {[
          [
            t("Choose what matters", "Scegli che cosa conta"),
            t(
              "Pick the objectives your city cares about, for example flood risk or drought.",
              "Seleziona gli obiettivi importanti per la tua città, per esempio il rischio di alluvione o la siccità.",
            ),
          ],
          [
            t("Say where your city starts", "Indica da dove parte la città"),
            t(
              "From “nothing yet” to one of five maturity levels, whether the city can invest in data and roughly how much, and, if you like, which data you already have and whether they are older than five years or less detailed than needed.",
              "Da «ancora niente» a uno dei cinque livelli di maturità, se la città può investire in dati e quanto, e se vuoi quali dati avete già e se hanno più di cinque anni o sono meno dettagliati del necessario.",
              "De « rien pour l'instant » à l'un des cinq niveaux de maturité, si la ville peut investir dans des données et combien, et si vous le souhaitez les données dont vous disposez déjà et si elles ont plus de cinq ans ou sont moins détaillées que nécessaire.",
            ),
          ],
          [
            t("Get your profile", "Ricevi il profilo"),
            t(
              "A one-page summary with the cost of the data, the data to add first, where to get them, funding options and a step-by-step path.",
              "Una sintesi di una pagina con il costo dei dati, i dati da aggiungere per primi, dove trovarli, le fonti di finanziamento e un percorso passo per passo.",
            ),
          ],
        ].map(([title, d], n) => (
          <li key={title} className="rounded-lg border border-border bg-card p-5 shadow-card">
            <p className="font-serif text-lg text-foreground">
              {n + 1}. {title}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{d}</p>
          </li>
        ))}
      </ol>

      <section className="mt-10 rounded-lg border border-primary/40 bg-primary/5 p-5">
        <h2 className="font-serif text-xl text-foreground">{t("Contact", "Contatti")}</h2>
        <p className="mt-2 text-sm leading-relaxed text-foreground/85">
          {t(
            "For questions, feedback, or to request a pilot for your city, write to Sona Guliyeva:",
            "Per domande, suggerimenti o per richiedere un progetto pilota nella vostra città, scrivete a Sona Guliyeva:",
          )}{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
      </section>

      <section id="research" className="mt-6 rounded-lg border border-border bg-card p-5">
        <h2 className="font-serif text-xl text-foreground">
          {t("Research background", "Base scientifica")}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-foreground/85">
          {t(
            "Sona Guliyeva's doctoral research at Politecnico di Torino, supervised by Prof. Piero Boccardo. The PhD is funded by the Italian National Recovery and Resilience Plan (PNRR), Mission 4, Component 1, Investment 3.4, under Ministerial Decree No. 118 of 2 March 2023 (NextGenerationEU).",
            "Ricerca di dottorato di Sona Guliyeva al Politecnico di Torino, con la supervisione del Prof. Piero Boccardo. Il dottorato è finanziato dal Piano Nazionale di Ripresa e Resilienza (PNRR), Missione 4, Componente 1, Investimento 3.4, ai sensi del D.M. n. 118 del 2 marzo 2023 (NextGenerationEU).",
          )}
        </p>
      </section>

      {lang !== "en" && (
        <p className="mt-10 rounded-md border border-border bg-muted/40 p-3 text-sm text-muted-foreground">
          {lang === "it"
            ? "Le sezioni sul metodo qui sotto sono per ora disponibili solo in inglese."
            : "Les sections sur la méthode ci-dessous ne sont pour l'instant disponibles qu'en anglais."}
        </p>
      )}

      <div className="mt-14 space-y-4 text-base leading-relaxed text-foreground/85">
        <CollapsibleSection
          id="satellite-contribution"
          eyebrow="Method"
          title="How far satellite data can support each objective"
          hint="Direct, indirect or partial"
          className="mt-0"
        >
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Direct</strong>: satellites observe what the objective targets, for example
              green cover or ground movement.
            </li>
            <li>
              <strong>Indirect</strong>: satellites observe a related variable, for example surface
              temperature for heat stress.
            </li>
            <li>
              <strong>Partial</strong>: satellites cover part of the objective, for example surface
              water but not groundwater.
            </li>
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">
            Direct and indirect follow the classification of Earth observation for the SDG
            indicators (O&rsquo;Connor et al., 2020). The class depends on what a satellite
            measures, so commercial imagery improves detail but does not change it.
          </p>
        </CollapsibleSection>

        <CollapsibleSection
          id="open-commercial"
          eyebrow="Method"
          title="Open and commercial data"
          hint="Open data always included; commercial imagery if there is a budget"
          className="mt-0"
        >
          <p>
            Free, open satellite data are always included. If the city can invest, the profile also
            lists commercial imagery and what each product adds: finer detail, more frequent images
            or all-weather coverage. If the city gives a yearly budget and the area to cover, each
            product shows an indicative price and what one image of that area would cost, and an
            airborne survey is shown as an alternative: per km² it usually costs more than satellite
            images, but it is more detailed and can add LiDAR and thermal data in the same flight. A
            city without a budget is not marked down. Where a city already has detailed local data,
            such as a LiDAR terrain model or an airborne survey, the tool advises keeping it and
            using it together with satellite data.
          </p>
        </CollapsibleSection>

        <CollapsibleSection
          id="sources"
          eyebrow="Method"
          title="Where the recommendations come from"
          hint="City plans, two literature reviews and the Turin example"
          className="mt-0"
        >
          <p>
            The objectives follow the themes of the European Green Capital Award, are mapped to the
            targets of SDG 11 and were checked against the climate plans of eight European cities.
            The data for each objective come from two literature reviews and from the{" "}
            <Link to="/turin" className="text-primary underline underline-offset-2">
              Turin example
            </Link>
            . Priorities and contribution classes are expert judgement, meant for screening. The
            specifications in the{" "}
            <Link to="/catalogue" className="text-primary underline underline-offset-2">
              satellite catalogue
            </Link>{" "}
            come from the USGS/JACIE Earth Observing Satellites Online Compendium.
          </p>
          <ul className="mt-4 list-none space-y-2 text-sm text-muted-foreground">
            {EVIDENCE_BASE.map((e) => (
              <li key={e.url}>
                <a
                  href={e.url}
                  className="text-primary underline underline-offset-2"
                  target="_blank"
                  rel="noreferrer"
                >
                  {e.short}
                </a>
                : {e.citation}
              </li>
            ))}
          </ul>
        </CollapsibleSection>

        <CollapsibleSection
          id="background"
          eyebrow="Background"
          title="Digital twins, maturity levels and data types"
          hint="What a digital twin is, the five maturity levels (plus “nothing yet”), ten data types"
          className="mt-0"
        >
          <div className="space-y-6">
            <h3 className="font-serif text-xl text-foreground">What is a digital twin?</h3>
            <p>
              An Urban Digital Twin is a digital representation of a city that combines data from
              many sources, is kept up to date, and supports monitoring, simulation and forecasting
              (Abdelrahman et al., 2025; Jones et al., 2020). Unlike a 3D city model, BIM or a
              digital shadow, a full digital twin has a two-way connection: it can send information
              back to the physical city (adapted from Peldon et al., 2024).
            </p>
            <div className="mt-2 overflow-hidden rounded-xl border border-border shadow-card">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-card">
                      <th className="border-b border-border px-4 py-3 text-xs font-semibold text-muted-foreground"></th>
                      <th className="border-b border-border px-4 py-3 font-serif text-base text-foreground">
                        3D City Model
                      </th>
                      <th className="border-b border-border px-4 py-3 font-serif text-base text-foreground">
                        BIM Model
                      </th>
                      <th className="border-b border-border px-4 py-3 font-serif text-base text-foreground">
                        Digital Shadow
                      </th>
                      <th className="border-b border-border px-4 py-3 font-serif text-base text-foreground">
                        Digital Twin
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-foreground/85">
                    <tr>
                      <td className="border-b border-border px-4 py-3 font-medium text-foreground">
                        What it shows
                      </td>
                      <td className="border-b border-border px-4 py-3">
                        Geometry &amp; appearance
                      </td>
                      <td className="border-b border-border px-4 py-3">
                        Detailed building/asset info
                      </td>
                      <td className="border-b border-border px-4 py-3">
                        Live physical → digital feed
                      </td>
                      <td className="border-b border-border px-4 py-3">
                        Live, two-way physical ↔ digital
                      </td>
                    </tr>
                    <tr>
                      <td className="border-b border-border px-4 py-3 font-medium text-foreground">
                        How it updates
                      </td>
                      <td className="border-b border-border px-4 py-3">Never (static)</td>
                      <td className="border-b border-border px-4 py-3">Manual entry</td>
                      <td className="border-b border-border px-4 py-3">
                        Automatic, one direction only
                      </td>
                      <td className="border-b border-border px-4 py-3">
                        Automatic, both directions
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-foreground">
                        Can it control anything?
                      </td>
                      <td className="px-4 py-3">No</td>
                      <td className="px-4 py-3">No</td>
                      <td className="px-4 py-3">No</td>
                      <td className="px-4 py-3">Yes, it sends signals back to the real world</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <h3 className="!mt-8 font-serif text-xl text-foreground">Five maturity levels</h3>
            <p>
              The tool uses five levels, and the configurator adds a sixth starting point,
              &ldquo;nothing yet&rdquo;, for a city without a twin. The five levels are:{" "}
              <strong>static digital model</strong>, <strong>analytical</strong>,{" "}
              <strong>predictive</strong>, <strong>prescriptive</strong> and{" "}
              <strong>autonomous digital twin</strong>. They follow the classification the author
              prepared for a survey of Urban Digital Twin adoption by national and subnational
              governments, and are consistent with the literature (Masoumi et al., 2023; Liu et al.,
              2024; Hartmann and Wimmer, 2025). Each level describes what a twin can do with its
              data, not only how much data it holds.
            </p>

            <h3 className="!mt-8 font-serif text-xl text-foreground">Ten types of data</h3>
            <p>
              A digital twin is built from layers of data that differ in how often they change and
              what they are for, from the geospatial backbone to real-time and citizen data.
            </p>
            <div className="!mt-8 overflow-hidden rounded-xl border border-border shadow-card">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-card">
                      <th className="border-b border-border px-4 py-3 font-serif text-base text-foreground">
                        Data type
                      </th>
                      <th className="border-b border-border px-4 py-3 font-serif text-base text-foreground">
                        Examples
                      </th>
                      <th className="border-b border-border px-4 py-3 font-serif text-base text-foreground">
                        Role in UDTs
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-foreground/85">
                    <tr>
                      <td className="border-b border-border px-4 py-3 font-medium text-foreground">
                        Geospatial
                      </td>
                      <td className="border-b border-border px-4 py-3">
                        2D/3D city models, cadastral data, land use, topography
                      </td>
                      <td className="border-b border-border px-4 py-3">
                        Provides the geometric and spatial backbone representing the city&rsquo;s
                        terrain and built assets.
                      </td>
                    </tr>
                    <tr className="bg-primary/5">
                      <td className="border-b border-border px-4 py-3 font-medium text-foreground">
                        Earth Observation
                      </td>
                      <td className="border-b border-border px-4 py-3">
                        Satellite and aerial imagery, LiDAR point clouds, Mobile Mapping Systems
                        (MMS)
                      </td>
                      <td className="border-b border-border px-4 py-3">
                        Builds and updates 3D city models and monitors land cover, heat and
                        vegetation over time.
                      </td>
                    </tr>
                    <tr>
                      <td className="border-b border-border px-4 py-3 font-medium text-foreground">
                        Urban/regional planning &amp; regulatory
                      </td>
                      <td className="border-b border-border px-4 py-3">
                        Zoning plans, land-use plans
                      </td>
                      <td className="border-b border-border px-4 py-3">
                        Provides the legal and contextual framework for simulating policy impacts.
                      </td>
                    </tr>
                    <tr>
                      <td className="border-b border-border px-4 py-3 font-medium text-foreground">
                        Real-time sensor &amp; IoT
                      </td>
                      <td className="border-b border-border px-4 py-3">
                        Traffic sensors, air quality sensors, weather stations, smart meters
                      </td>
                      <td className="border-b border-border px-4 py-3">
                        Acts as the dynamic component, allowing the twin to mirror current
                        conditions rather than past states.
                      </td>
                    </tr>
                    <tr>
                      <td className="border-b border-border px-4 py-3 font-medium text-foreground">
                        Administrative
                      </td>
                      <td className="border-b border-border px-4 py-3">
                        Building permits, land registry, tax records, business registry, customs
                        data
                      </td>
                      <td className="border-b border-border px-4 py-3">
                        Links virtual objects to authoritative institutional records for management
                        and permitting.
                      </td>
                    </tr>
                    <tr>
                      <td className="border-b border-border px-4 py-3 font-medium text-foreground">
                        Statistical
                      </td>
                      <td className="border-b border-border px-4 py-3">
                        Population statistics, socio-economic indicators
                      </td>
                      <td className="border-b border-border px-4 py-3">
                        Adds a social dimension, helping model demographics and equity within urban
                        systems.
                      </td>
                    </tr>
                    <tr>
                      <td className="border-b border-border px-4 py-3 font-medium text-foreground">
                        Mobility &amp; transport
                      </td>
                      <td className="border-b border-border px-4 py-3">
                        Public transport data: traffic flows, GPS data, mobility services
                      </td>
                      <td className="border-b border-border px-4 py-3">
                        Supports dynamic simulation of people and goods movement to optimise
                        networks.
                      </td>
                    </tr>
                    <tr>
                      <td className="border-b border-border px-4 py-3 font-medium text-foreground">
                        Utility &amp; infrastructure network
                      </td>
                      <td className="border-b border-border px-4 py-3">
                        Water, electricity, gas networks, telecommunications, sewer systems
                      </td>
                      <td className="border-b border-border px-4 py-3">
                        Monitors critical lifeline systems to improve operational efficiency and
                        resilience.
                      </td>
                    </tr>
                    <tr>
                      <td className="border-b border-border px-4 py-3 font-medium text-foreground">
                        Commercial / private-sector
                      </td>
                      <td className="border-b border-border px-4 py-3">
                        Telecom data, mobility platforms, real estate data
                      </td>
                      <td className="border-b border-border px-4 py-3">
                        Provides granular third-party insights on market trends and urban activity
                        patterns.
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-foreground">
                        Participatory / citizen-contributed
                      </td>
                      <td className="px-4 py-3">
                        Public consultations, surveys, crowdsourcing, community reporting
                      </td>
                      <td className="px-4 py-3">
                        Fosters inclusive governance by incorporating citizen feedback and lived
                        experience.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          id="versions"
          eyebrow="Versions"
          title="Version 1.0"
          hint="First release, December 2026"
          className="mt-0"
        >
          <ol className="space-y-4">
            {VERSIONS.map((step) => (
              <li
                key={step.version}
                className="grid gap-3 rounded-lg border border-border bg-card p-5 shadow-card sm:grid-cols-[120px_1fr] sm:gap-6"
              >
                <div>
                  <p className="text-xs font-semibold text-accent">{step.version}</p>
                  <span
                    className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-xs font-semibold ${
                      step.status === "current"
                        ? "border-primary/30 bg-primary/10 text-primary"
                        : "border-border bg-muted text-muted-foreground"
                    }`}
                  >
                    {step.status === "current"
                      ? "Current"
                      : step.status === "development"
                        ? "Development"
                        : "Planned"}
                  </span>
                  {step.date && <p className="mt-2 text-xs text-muted-foreground">{step.date}</p>}
                </div>
                <div>
                  <h3 className="font-serif text-lg text-foreground">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </CollapsibleSection>

        <CollapsibleSection
          id="references"
          eyebrow="References"
          title="Sources"
          hint="Policy frameworks, city strategies, Earth observation, digital twins"
          className="mt-0"
        >
          <h3 className="mt-6 font-serif text-lg first:mt-0 text-foreground">
            Objective framework and policy
          </h3>
          <ul className="list-none space-y-2 text-sm text-muted-foreground">
            <li>
              European Commission, <em>European Green Capital Award: Applying for the awards</em>.
              Directorate-General for Environment.
            </li>
            <li>
              Srinivas, H.,{" "}
              <em>Urban Environmental Management: Concepts, Frameworks, and Practice</em>. Concept
              Note Series E-259. Global Development Research Center. Source of the three planned
              hazard objectives (landslides, subsidence, wildfire).
            </li>
            <li>
              United Nations (2015),{" "}
              <em>
                Sustainable Development Goal 11: Make cities inclusive, safe, resilient and
                sustainable
              </em>
              .
            </li>
          </ul>

          <h3 className="!mt-8 font-serif text-lg text-foreground">
            City climate and environmental strategies
          </h3>
          <ul className="list-none space-y-2 text-sm text-muted-foreground">
            <li>
              Città di Torino (2020), Piano di resilienza climatica: Torino 2030 sostenibile,
              resiliente.
            </li>
            <li>Ajuntament de Barcelona (2018), Climate plan 2018–2030.</li>
            <li>
              Comune di Bologna (2015), Piano di adattamento ai cambiamenti climatici (BLUEAP).
            </li>
            <li>Comune di Milano (2022), Piano Aria e Clima.</li>
            <li>City of Copenhagen (2011), Copenhagen climate adaptation plan.</li>
            <li>Ville de Paris (2024), Plan Climat Air Énergie de Paris 2024–2030.</li>
            <li>Stadt Wien (2022), Smart Klima City Strategie Wien.</li>
            <li>City of Rotterdam (2013), Rotterdam climate change adaptation strategy.</li>
            <li>
              Spano, D. et al. (2021), Analisi del rischio: I cambiamenti climatici in sei città
              italiane. Fondazione CMCC (second source for Turin, Bologna and Milan).
            </li>
          </ul>

          <h3 className="!mt-8 font-serif text-lg text-foreground">Earth observation</h3>
          <ul className="list-none space-y-2 text-sm text-muted-foreground">
            <li>
              Committee on Earth Observation Satellites,{" "}
              <em>The CEOS Database: Earth observation satellite missions and instruments</em>.
              https://database.eohandbook.com
            </li>
            <li>
              Novaspace (2024), <em>Earth Observation Satellite Systems</em>.
            </li>
            <li>
              Kropuenske, T., Clauson, J., Shaw, J., Vrabel, J., Ali, M., Ranjitkar, B., Rusten, T.,
              & Anderson, C. (2024), <em>Earth Observing Satellites Online Compendium</em>. U.S.
              Geological Survey digital data. https://calval.cr.usgs.gov/apps/compendium (accessed 8
              December 2026). Source of the specifications in the{" "}
              <Link to="/catalogue" className="text-primary underline underline-offset-2">
                satellite catalogue
              </Link>
              .
            </li>
            <li>
              O&rsquo;Connor, B., Moul, K., Pollini, B., de Lamo, X., & Simonson, W. (2020),{" "}
              <em>
                Earth Observation for SDG: Compendium of Earth Observation contributions to the SDG
                targets and indicators
              </em>
              . European Space Agency.
            </li>
            <li>
              Guliyeva, S., & Boccardo, P. (2026), &ldquo;Geospatial Technologies for Flood and
              Drought Management: A Review of Earth Observation Data, Procedures, and their
              Operational Effectiveness&rdquo;, <em>Aerotecnica Missili & Spazio</em>, 105(5), pp.
              707–728.
            </li>
            <li>
              Destefanis, T., Guliyeva, S., Boccardo, P., & Fissore, V. (2025), &ldquo;Advancing
              flood detection and mapping: A review of Earth observation services, 3D data
              integration, and AI-based techniques&rdquo;, <em>Remote Sensing</em>, 17(17), 2943.
            </li>
          </ul>

          <h3 className="!mt-8 font-serif text-lg text-foreground">
            Prices of commercial and airborne data
          </h3>
          <ul className="list-none space-y-2 text-sm text-muted-foreground">
            <li>
              SkyWatch (2026), <em>Geospatial data providers: Airbus, Planet and ICEYE</em>, and{" "}
              <em>Data catalogue</em>. Indicative prices per km², June 2026.
              https://skywatch.com/geospatial-data-providers/ and https://skywatch.com/data
              (accessed 9 December 2026). Prices of Pléiades Neo, SkySat and ICEYE images and of
              archive aerial orthophotos.
            </li>
            <li>
              UP42 (2026), <em>SatVu</em> (data documentation) and <em>Credit purchase</em> (100
              credits = €1). https://docs.up42.com/data/satvu and
              https://docs.up42.com/getting-started/credits/purchase (accessed 9 December 2026).
              Prices of SatVu thermal images.
            </li>
            <li>
              Planet (2026), <em>Pricing</em>. https://www.planet.com/pricing (accessed 9 December
              2026). PlanetScope sold as a yearly subscription for an area.
            </li>
            <li>
              Bandini, F., Olesen, D., Jakobsen, J., Kittel, C. M. M., Wang, S., Garcia, M., &
              Bauer-Gottwein, P. (2018), &ldquo;Technical note: Bathymetry observations of inland
              water bodies using a tethered single-beam sonar controlled by an unmanned aerial
              vehicle&rdquo;, <em>Hydrology and Earth System Sciences</em>, 22, 4165–4181.
              https://doi.org/10.5194/hess-22-4165-2018 (cost table: minimum cost of a crewed
              airborne survey).
            </li>
            <li>
              Konecny, G. (2008), &ldquo;Economic considerations for photogrammetric mapping&rdquo;,{" "}
              <em>
                International Archives of the Photogrammetry, Remote Sensing and Spatial Information
                Sciences
              </em>
              , XXXVII (B6a), Beijing.
              https://www.isprs.org/proceedings/XXXVII/congress/6a_pdf/6_WG-VI-6/04.pdf (cost of
              orthophotos for 250 km²).
            </li>
          </ul>

          <h3 className="!mt-8 font-serif text-lg text-foreground">Digital twins and maturity</h3>
          <ul className="list-none space-y-2 text-sm text-muted-foreground">
            <li>
              Abdelrahman, M. et al. (2025), &ldquo;What is a Digital Twin anyway? Deriving the
              definition for the built environment from over 15,000 scientific publications&rdquo;,{" "}
              <em>Building and Environment</em>, Vol. 274.
            </li>
            <li>
              Hartmann, M. and M. Wimmer (2025), &ldquo;Maturity Models for Digital Twins in Smart
              Cities — Literature Review and Comparison&rdquo;, in{" "}
              <em>Lecture Notes in Computer Science, Electronic Government</em>, Springer.
            </li>
            <li>
              The Institution of Engineering and Technology (2025),{" "}
              <em>Digital twins for the built environment</em>.
            </li>
            <li>
              International Organization for Standardization / International Electrotechnical
              Commission (2025), generic digital twin maturity model and guidance for maturity
              assessment.
            </li>
            <li>
              Jones, D. et al. (2020), &ldquo;Characterising the Digital Twin: A systematic
              literature review&rdquo;,{" "}
              <em>CIRP Journal of Manufacturing Science and Technology</em>, Vol. 29, pp. 36–52.
            </li>
            <li>
              Liu, Y. et al. (2024), &ldquo;A review of digital twin capabilities, technologies, and
              applications based on the maturity model&rdquo;,{" "}
              <em>Advanced Engineering Informatics</em>, Vol. 62, p. 102592.
            </li>
            <li>
              Masoumi, H. et al. (2023), &ldquo;City Digital Twins: their maturity level and
              differentiation from 3D city models&rdquo;, <em>Big Earth Data</em>, Vol. 7/1, pp.
              1–36.
            </li>
            <li>
              Peldon, D. et al. (2024), &ldquo;Navigating urban complexity: The transformative role
              of digital twins in smart city development&rdquo;,{" "}
              <em>Sustainable Cities and Society</em>, Vol. 111, p. 105583.
            </li>
          </ul>
        </CollapsibleSection>
      </div>

      <div className="mt-12 rounded-xl border border-border bg-card p-6 shadow-card">
        <h3 className="font-serif text-xl text-foreground">Run an assessment</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Choose your objectives, say where your city starts, and get the list of data to add first.
        </p>
        <Link
          to="/configure"
          className="mt-4 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Start
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
