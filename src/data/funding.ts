/**
 * Funding programmes a city can look at for a digital twin or climate adaptation pilot.
 * Checked on 10 December 2026. Calls open and close often: the page says so and links to the
 * programme, not to one call. The Italian PNRR is not listed: its investments had to be
 * completed by 2026, so it no longer funds new projects.
 */
export interface FundingOption {
  name: string;
  nameIt: string;
  nameFr: string;
  what: string;
  whatIt: string;
  whatFr: string;
  url: string;
}

export const FUNDING_OPTIONS: FundingOption[] = [
  {
    name: "Local Digital Twins calls (LDT4SSC, Digital Europe Programme)",
    nameIt: "Bandi Local Digital Twins (LDT4SSC, programma Europa digitale)",
    nameFr: "Appels Local Digital Twins (LDT4SSC, programme pour une Europe numérique)",
    whatFr:
      "Financement en cascade pour des pilotes qui créent ou relient des jumeaux numériques locaux. Un quatrième appel (relier des jumeaux existants, 1,2 million d'€) est ouvert jusqu'au 26 janvier 2027 ; les consortiums doivent en général réunir des collectivités d'au moins deux pays.",
    what: "Cascade funding for pilots that create or connect local digital twins. A fourth call (connecting existing twins, €1.2 million) is open until 26 January 2027; consortia usually need authorities from at least two countries.",
    whatIt:
      "Finanziamenti a cascata per progetti pilota che creano o collegano gemelli digitali locali. Un quarto bando (collegamento di gemelli esistenti, 1,2 milioni di €) è aperto fino al 26 gennaio 2027; di solito servono enti di almeno due Paesi.",
    url: "https://living-in.eu/",
  },
  {
    name: "EU Mission on Adaptation to Climate Change (Horizon Europe)",
    nameIt: "Missione UE per l'adattamento ai cambiamenti climatici (Horizon Europe)",
    nameFr: "Mission de l'UE pour l'adaptation au changement climatique (Horizon Europe)",
    whatFr:
      "Appels pour les régions et collectivités sur la chaleur, les inondations et la sécheresse. Les villes signataires de la Charte de la Mission peuvent aussi demander un accompagnement sur mesure pour financer des projets d'adaptation.",
    what: "Calls for regions and local authorities on heat, floods and droughts. Cities that sign the Mission Charter can also ask for tailored help to finance adaptation projects.",
    whatIt:
      "Bandi per regioni ed enti locali su calore, alluvioni e siccità. Le città che firmano la Carta della Missione possono anche chiedere un supporto su misura per finanziare progetti di adattamento.",
    url: "https://mission-adaptation-portal.ec.europa.eu/funding-financing/calls-and-opportunities_en",
  },
  {
    name: "European Urban Initiative: Innovative Actions (ERDF)",
    nameIt: "Iniziativa urbana europea: Azioni innovative (FESR)",
    nameFr: "Initiative urbaine européenne : Actions innovantes (FEDER)",
    whatFr:
      "Jusqu'à 2 millions d'€ par projet pour les villes de plus de 25 000 habitants, pour des solutions urbaines innovantes, y compris numériques et climatiques.",
    what: "Up to €2 million per project for cities of more than 25,000 inhabitants, for innovative urban solutions including digital and climate topics.",
    whatIt:
      "Fino a 2 milioni di € per progetto per città con più di 25.000 abitanti, per soluzioni urbane innovative anche su temi digitali e climatici.",
    url: "https://www.urban-initiative.eu/",
  },
  {
    name: "Regional ERDF programme 2021–2027",
    nameIt: "Programma regionale FESR 2021–2027",
    nameFr: "Programme régional FEDER 2021–2027",
    whatFr:
      "Les fonds de cohésion de votre région peuvent financer l'adaptation au climat et la numérisation des services publics. Renseignez-vous auprès de l'autorité de gestion régionale sur les appels ouverts.",
    what: "Your region's cohesion funds can cover climate adaptation and digitalisation of public services. Ask the regional managing authority about current calls.",
    whatIt:
      "I fondi di coesione della tua regione possono coprire adattamento climatico e digitalizzazione dei servizi pubblici. Chiedi all'Autorità di gestione regionale quali bandi sono aperti.",
    url: "https://opencoesione.gov.it/",
  },
  {
    name: "Copernicus and ESA",
    nameIt: "Copernicus ed ESA",
    nameFr: "Copernicus et ESA",
    whatFr:
      "Les données et services Copernicus sont gratuits. Des données satellitaires commerciales peuvent être obtenues sans frais pour des projets de recherche via des propositions de projet à l'ESA, en général avec un partenaire de recherche.",
    what: "Copernicus data and services are free. Commercial satellite data can be requested at no cost for research projects through ESA project proposals, usually with a research partner.",
    whatIt:
      "Dati e servizi Copernicus sono gratuiti. I dati satellitari commerciali si possono richiedere senza costi per progetti di ricerca tramite le proposte di progetto ESA, di solito con un partner di ricerca.",
    url: "https://earth.esa.int/eogateway/",
  },
];
