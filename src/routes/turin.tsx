import { createFileRoute, Link } from "@tanstack/react-router";
import { TurinStory } from "@/components/turin/turin-story";
import { TurinViewer } from "@/components/turin/turin-viewer";
import { getDatasetsForObjectives } from "@/data";
import { encodeStatus, type HaveStatus, type StatusMap } from "@/components/results/readiness";
import { useT } from "@/i18n";

/**
 * The objectives, starting point and data Turin held before the integration, written as an answer
 * to this tool's own assessment. Data that sat in the research group's geodata catalogue but were
 * not yet linked to the objects of the model (the airborne thermal survey, PlanetScope imagery,
 * the flood hazard maps, the street-tree census) are marked "partial": available, not in the twin. The link below opens the resulting profile, so that what the tool
 * recommends can be read against what Turin in fact added and what came out of it.
 */
const TURIN_OBJECTIVES = ["flood-risk", "uhi", "drought", "green-infra"];
const TURIN_ANSWERS: Record<string, HaveStatus> = {
  "High-Resolution Digital Elevation Model (DEM/DTM)": "have",
  "Urban Morphology & Building Heights": "have",
  "Critical Infrastructure & Exposure Layer": "have",
  "Park & Green Asset Inventory": "have",
  "Flood Hazard & Risk Maps": "partial",
  "Urban Tree Canopy & Green Space Maps": "partial",
  "Land Surface Temperature (LST)": "partial",
  "Vegetation Condition Indices (NDVI / VCI / VHI)": "partial",
  "Daily high-cadence optical imagery": "partial",
};

// Turin's catalogue already held commercial PlanetScope imagery, so the profile is opened with a
// budget for commercial data. The answers are encoded in the order of the full
// dataset pool, the same order the results page uses to read them.
const TURIN_BUDGET = true;

function turinSearch() {
  const pool = getDatasetsForObjectives(TURIN_OBJECTIVES, "predictive", TURIN_BUDGET);
  const status: StatusMap = {};
  for (const d of pool) status[d.name] = TURIN_ANSWERS[d.name] ?? "missing";
  return {
    objectives: TURIN_OBJECTIVES.join(","),
    level: "status" as const,
    start: "status",
    have: encodeStatus(
      pool.map((d) => d.name),
      status,
    ),
    city: "Turin",
    budget: TURIN_BUDGET,
  };
}

/**
 * Counts for "Turin's own assessment", taken from the same pool the profile uses, so the text
 * and the linked profile cannot drift apart. "All sources" includes local records (rain, river
 * gauges, official maps); the profile's own list counts the open satellite data only.
 */
function turinCounts() {
  const pool = getDatasetsForObjectives(TURIN_OBJECTIVES, "predictive", TURIN_BUDGET);
  const essential = pool.filter((d) => d.priority === "essential");
  const heldBefore = essential.filter((d) => TURIN_ANSWERS[d.name]).length;
  const essentialOpenSatellite = new Set(
    essential.filter((d) => d.source === "satellite" && d.cost !== "commercial").map((d) => d.name),
  ).size;
  return { essential: essential.length, heldBefore, essentialOpenSatellite };
}
// Held after the integration (thesis Chapter 3): Sentinel-2 flood and damage imagery with the
// Copernicus EMS map, and surface heat for outdoor comfort, were added to the six held before.
const TURIN_HELD_AFTER = 8;

export const Route = createFileRoute("/turin")({
  head: () => ({
    meta: [
      { title: "Turin object screening — UrbanTwinReadiness" },
      {
        name: "description",
        content:
          "Interactive 3D view of the Turin city model, with heat, drought, greenness and flood indicators from airborne, satellite and official hazard data attached to each of its 6,000 objects.",
      },
    ],
  }),
  component: TurinPage,
});

function TurinPage() {
  const { t } = useT();
  const c = turinCounts();
  const missingAfter = c.essential - TURIN_HELD_AFTER;
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <p className="text-xs font-semibold text-accent">
        {t("Worked example · Turin", "Esempio applicato · Torino")}
      </p>
      <h1 className="mt-2 text-3xl text-foreground sm:text-4xl">
        {t(
          "Turin: environmental information on every object of the city model",
          "Torino: informazioni ambientali su ogni oggetto del modello della città",
        )}
      </h1>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">
        {t(
          "Every building, street, green area and public space in Turin's city model now carries its own environmental information.",
          "Ogni edificio, strada, area verde e spazio pubblico del modello di Torino ha ora le proprie informazioni ambientali.",
        )}
      </p>

      <div className="mt-8">
        <TurinViewer />
      </div>

      <TurinStory />

      <section className="mt-12 rounded-lg border border-border bg-card p-6">
        <h2 className="font-serif text-2xl text-foreground">
          {t("Turin's own assessment", "La valutazione di Torino")}
        </h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-foreground/85">
          {t(
            `Before this work, Turin's twin was a static 3D model: the data listed above existed, but none of them was linked to its objects. Entered into this tool for its four objectives, Turin's situation needs ${c.essential} essential datasets from all sources, satellite and local. Turin held ${c.heldBefore} of them, none yet in the twin.`,
            `Prima di questo lavoro il gemello di Torino era un modello 3D statico: i dati elencati sopra esistevano, ma nessuno era collegato agli oggetti. Inserita in questo strumento con i suoi quattro obiettivi, Torino ha bisogno di ${c.essential} dati essenziali da tutte le fonti, satellitari e locali. Ne aveva ${c.heldBefore}, nessuno ancora nel gemello.`,
            `Avant ce travail, le jumeau de Turin était un modèle 3D statique : les données listées ci-dessus existaient, mais aucune n'était reliée à ses objets. Saisie dans cet outil avec ses quatre objectifs, Turin a besoin de ${c.essential} données essentielles de toutes sources, satellitaires et locales. Elle en détenait ${c.heldBefore}, aucune encore dans le jumeau.`,
          )}
        </p>
        <p className="mt-3 max-w-3xl leading-relaxed text-foreground/85">
          {t(
            `After the integration, Turin holds ${TURIN_HELD_AFTER} of the ${c.essential}. The ${missingAfter} still missing are exactly what limited the work: without soil moisture, precipitation records, a standardised precipitation index and an evaporative stress index, the dry signal of 2025 could not be attributed to water shortage, and without radar imagery the flood result had to be checked against an external emergency map.`,
            `Dopo l'integrazione Torino ne ha ${TURIN_HELD_AFTER} su ${c.essential}. I ${missingAfter} che mancano ancora sono proprio ciò che ha limitato il lavoro: senza umidità del suolo, dati di precipitazione, un indice standardizzato di precipitazione e un indice di stress evaporativo, il segnale secco del 2025 non poteva essere attribuito alla mancanza d'acqua, e senza immagini radar il risultato sulle alluvioni è stato verificato con una mappa di emergenza esterna.`,
            `Après l'intégration, Turin en détient ${TURIN_HELD_AFTER} sur ${c.essential}. Les ${missingAfter} manquantes sont précisément ce qui a limité le travail : sans humidité du sol, relevés de précipitations, indice normalisé de précipitations et indice de stress évaporatif, le signal sec de 2025 ne pouvait pas être attribué à un manque d'eau, et sans images radar le résultat inondation a dû être vérifié avec une carte d'urgence externe.`,
          )}
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          {t(
            `The profile below shows Turin as it was before the work. Its list counts only the open satellite data (${c.essentialOpenSatellite} of the essential datasets); rain records, official hazard maps and building data are local and are not listed there.`,
            `Il profilo qui sotto mostra Torino com'era prima del lavoro. Il suo elenco conta solo i dati satellitari aperti (${c.essentialOpenSatellite} dei dati essenziali); dati di pioggia, mappe ufficiali di pericolosità e dati sugli edifici sono locali e non sono elencati lì.`,
            `Le profil ci-dessous montre Turin telle qu'elle était avant le travail. Sa liste ne compte que les données satellitaires ouvertes (${c.essentialOpenSatellite} des données essentielles) ; relevés de pluie, cartes officielles d'aléas et données sur les bâtiments sont locaux et n'y figurent pas.`,
          )}
        </p>
        <Link
          to="/results"
          search={turinSearch()}
          className="mt-5 inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          {t(
            "Open Turin's data profile (before the work) →",
            "Apri il profilo dei dati di Torino (prima del lavoro) →",
          )}
        </Link>
      </section>

      <Link
        to="/configure"
        className="mt-8 inline-flex items-center rounded-md border border-border bg-surface-elevated px-4 py-2 text-xs font-medium text-foreground hover:bg-muted"
      >
        {t("Build a data profile for your city →", "Crea il profilo dei dati per la tua città →")}
      </Link>
    </div>
  );
}
