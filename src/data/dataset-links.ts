// Direct links to the portals where each dataset can be found.
// Sources of the addresses: the author's two reviews (Destefanis et al., 2025, reference list;
// Guliyeva & Boccardo, 2026) and the platform list already used in this tool. Deep links were
// kept only where the page was confirmed; otherwise the link points to the portal itself.
export interface DataLink {
  label: string;
  url: string;
}

export const PORTALS = {
  cdse: {
    label: "Copernicus Data Space (Sentinel-1/2/3)",
    url: "https://dataspace.copernicus.eu/browser/",
  },
  dem: {
    label: "Copernicus DEM (30 m)",
    url: "https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM",
  },
  clms: {
    label: "Copernicus Land Monitoring Service",
    url: "https://land.copernicus.eu/en/products",
  },
  clmsVeg: {
    label: "Copernicus Land: vegetation products",
    url: "https://land.copernicus.eu/en/products/vegetation",
  },
  gdo: {
    label: "Copernicus Global Drought Observatory",
    url: "https://drought.emergency.copernicus.eu",
  },
  cems: {
    label: "Copernicus Emergency: rapid mapping",
    url: "https://mapping.emergency.copernicus.eu/activations/",
  },
  gfm: {
    label: "Global Flood Monitoring (GloFAS-GFM)",
    url: "https://global-flood.emergency.copernicus.eu/technical-information/glofas-gfm/",
  },
  cds: { label: "Copernicus Climate Data Store", url: "https://cds.climate.copernicus.eu/" },
  earthdata: {
    label: "NASA Earthdata (MODIS, SMAP, GRACE, ECOSTRESS)",
    url: "https://search.earthdata.nasa.gov/",
  },
  usgs: { label: "USGS EarthExplorer (Landsat)", url: "https://earthexplorer.usgs.gov/" },
  imerg: { label: "NASA GPM IMERG rainfall", url: "https://gpm.nasa.gov/data/imerg" },
  dfo: { label: "Dartmouth Flood Observatory", url: "https://floodobservatory.colorado.edu/" },
} satisfies Record<string, DataLink>;
const L = PORTALS;

export const DATASET_LINKS: Record<string, DataLink[]> = {
  "High-Resolution Digital Elevation Model (DEM/DTM)": [L.dem],
  "High-Resolution DEM & Drainage Network": [L.dem],
  "SAR Inundation Mapping (All-Weather)": [L.gfm, L.cdse],
  "Optical Surface Water & Damage Imagery": [L.cdse, L.usgs],
  "Precipitation & Hydrological Records": [L.imerg, L.dfo],
  "Flood Hazard & Risk Maps": [L.cems],
  "Imperviousness & Land Cover": [L.clms],
  "Land Cover & Imperviousness": [L.clms],
  "Land Cover & Permeability": [L.clms],
  "Surface Albedo & Imperviousness": [L.clms, L.earthdata],
  "Soil Moisture Anomaly Products": [L.gdo, L.earthdata],
  "Soil Moisture & Root-Zone Anomalies": [L.gdo, L.earthdata],
  "Vegetation Condition Indices (NDVI / VCI / VHI)": [L.clmsVeg, L.earthdata],
  "Land Surface Temperature & Evaporative Stress (ESI)": [L.earthdata, L.usgs],
  "Land Surface Temperature (LST)": [L.earthdata, L.usgs],
  "Standardized Precipitation Indices (SPI / SPEI)": [L.gdo, L.cds],
  "Surface Water Extent & Quality": [L.cdse],
  "Surface Water Extent (Reservoirs & Lakes)": [L.cdse],
  "Total Water Storage Anomalies": [L.earthdata],
  "Urban Tree Canopy & Green Space Maps": [L.clms],
  "Solar-Induced Chlorophyll Fluorescence (SIF)": [L.earthdata],
};

/**
 * How to get data from each portal: whether a free account is needed to download, where to
 * create it, and what the portal holds. Checked on the portals' own help pages (8 December 2026):
 * Copernicus Data Space documentation (registration), USGS EROS Registration System, NASA
 * Earthdata Login, CLMS FAQ (EU Login needed to download), ECMWF/CDS (free ECMWF account) and
 * the JRC data catalogue (Drought Observatory data open without registration).
 */
export interface PortalInfo {
  offers: string;
  account: "free" | "none" | "unknown";
  register?: { label: string; url: string };
}

export const PORTAL_INFO: Record<string, PortalInfo> = {
  [L.cdse.url]: {
    offers: "Sentinel-1, -2, -3 and -5P images, SMOS and the Copernicus 30 m terrain model",
    account: "free",
    register: { label: "Copernicus Data Space", url: "https://dataspace.copernicus.eu/" },
  },
  [L.dem.url]: {
    offers: "Copernicus 30 m terrain model",
    account: "free",
    register: { label: "Copernicus Data Space", url: "https://dataspace.copernicus.eu/" },
  },
  [L.usgs.url]: {
    offers: "Landsat images since 1972, including surface temperature",
    account: "free",
    register: { label: "USGS (EROS account)", url: "https://ers.cr.usgs.gov/register/" },
  },
  [L.earthdata.url]: {
    offers: "MODIS, VIIRS, ECOSTRESS, SMAP, GRACE-FO, SWOT and other NASA data",
    account: "free",
    register: { label: "NASA Earthdata Login", url: "https://urs.earthdata.nasa.gov/" },
  },
  [L.imerg.url]: {
    offers: "Satellite rainfall estimates (GPM IMERG), downloaded through NASA Earthdata",
    account: "free",
    register: { label: "NASA Earthdata Login", url: "https://urs.earthdata.nasa.gov/" },
  },
  [L.clms.url]: {
    offers: "Land cover, sealed surfaces, tree cover, Urban Atlas",
    account: "free",
    register: { label: "EU Login", url: "https://land.copernicus.eu/login" },
  },
  [L.clmsVeg.url]: {
    offers: "Vegetation condition and plant health products",
    account: "free",
    register: { label: "EU Login", url: "https://land.copernicus.eu/login" },
  },
  [L.cds.url]: {
    offers: "Climate and weather records, such as ERA5",
    account: "free",
    register: { label: "ECMWF account", url: "https://cds.climate.copernicus.eu/" },
  },
  [L.gdo.url]: {
    offers: "Drought indicators: soil moisture, rainfall indices, vegetation stress",
    account: "none",
  },
  [L.gfm.url]: { offers: "Flood extent maps from Sentinel-1 radar", account: "unknown" },
  [L.cems.url]: { offers: "Maps of past disasters, including floods", account: "unknown" },
  [L.dfo.url]: { offers: "Records of large past floods", account: "unknown" },
};

/** Portals for a dataset; satellite datasets without a specific entry fall back to the two main archives. */
export function linksFor(name: string, source?: string): DataLink[] {
  const found = DATASET_LINKS[name];
  if (found) return found;
  return source === "satellite" ? [L.cdse, L.earthdata] : [];
}

/** The two reviews this tool is based on. */
export const EVIDENCE_BASE = [
  {
    short: "Destefanis et al., 2025",
    citation:
      "Destefanis, T., Guliyeva, S., Boccardo, P., & Fissore, V. (2025). Advancing flood detection and mapping: A review of Earth observation services, 3D data integration, and AI-based techniques. Remote Sensing, 17(17), 2943.",
    url: "https://doi.org/10.3390/rs17172943",
  },
  {
    short: "Guliyeva & Boccardo, 2026",
    citation:
      "Guliyeva, S., & Boccardo, P. (2026). Geospatial Technologies for Flood and Drought Management: A Review of Earth Observation Data, Procedures, and their Operational Effectiveness. Aerotecnica Missili & Spazio, 105(5), 707–728.",
    url: "https://doi.org/10.1007/s42496-026-00309-4",
  },
];

/**
 * Datasets for which many cities already hold something more detailed than the free satellite
 * product (for example a LiDAR terrain model). The tool then says: keep yours and use both; the
 * satellite product adds city-wide coverage and regular updates.
 */
const LOCAL_BETTER: Record<string, string> = {
  dem: "If your city already has a more detailed terrain model, for example from LiDAR or a municipal survey, keep using it. Where there is none, the free 30 m model gives a city-wide start.",
  landcover:
    "If your city already has a detailed land cover or sealed-surface map, keep using it. The satellite layer adds regular, city-wide updates.",
  green:
    "If your city already keeps a green space or tree inventory, use it. The satellite map adds city-wide coverage and shows change over time.",
};

export const LOCAL_ALTERNATIVE: Record<string, string> = {
  "High-Resolution Digital Elevation Model (DEM/DTM)": LOCAL_BETTER.dem,
  "High-Resolution DEM & Drainage Network": LOCAL_BETTER.dem,
  "Imperviousness & Land Cover": LOCAL_BETTER.landcover,
  "Land Cover & Imperviousness": LOCAL_BETTER.landcover,
  "Land Cover & Permeability": LOCAL_BETTER.landcover,
  "Surface Albedo & Imperviousness": LOCAL_BETTER.landcover,
  "Urban Tree Canopy & Green Space Maps": LOCAL_BETTER.green,
};
