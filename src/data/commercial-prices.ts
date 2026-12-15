/**
 * Indicative prices of the commercial products, for the budget question of the configurator.
 *
 * Prices are list prices published by resellers and change often; they exclude taxes, priority
 * tasking and discounts. Sources, checked on 9 December 2026:
 *  - SkyWatch catalogue, provider pages for Airbus, Planet and ICEYE ("indicative per-km² rates
 *    from the SkyWatch catalog, June 2026"), in US dollars;
 *  - UP42 data documentation for SatVu (prices in credits; 100 credits = €1).
 * PlanetScope is sold as a subscription for an area, without a published price per km².
 */

export type Currency = "US$" | "€";

export interface PriceOption {
  product: string;
  /** Price of an image already in the archive. */
  archive?: number;
  /** Price of a new image taken on request. */
  newImage?: number;
  unit: "km²" | "scene";
  /** Area of one scene, for prices per scene. */
  sceneKm2?: number;
  /** Smallest area that can be ordered. */
  minKm2?: number;
  currency: Currency;
}

export interface CommercialPrice {
  options: PriceOption[];
  note?: string;
  source: string;
}

export const COMMERCIAL_PRICES: Record<string, CommercialPrice> = {
  "Very-high-resolution optical imagery (tasked)": {
    options: [
      {
        product: "Pléiades Neo, 30 cm",
        archive: 22.5,
        newImage: 32.5,
        unit: "km²",
        minKm2: 5,
        currency: "US$",
      },
      {
        product: "SkySat, 50 cm",
        archive: 10,
        newImage: 12,
        unit: "km²",
        minKm2: 25,
        currency: "US$",
      },
    ],
    source: "SkyWatch catalogue, June 2026",
  },
  "Daily high-cadence optical imagery": {
    options: [],
    note: "Sold as a yearly subscription for an area of interest, with the archive and all new images of that area; the price depends on the area and is quoted by Planet or its resellers.",
    source: "Planet",
  },
  "Commercial SAR tasking": {
    options: [
      {
        product: "ICEYE Spot, 1 m",
        archive: 27.69,
        newImage: 57.85,
        unit: "km²",
        minKm2: 25,
        currency: "US$",
      },
      {
        product: "ICEYE Strip, 3 m",
        archive: 0.46,
        newImage: 0.88,
        unit: "km²",
        minKm2: 1500,
        currency: "US$",
      },
    ],
    source: "SkyWatch catalogue, June 2026",
  },
  "High-resolution thermal imagery": {
    options: [
      {
        product: "SatVu HotSat, 3.5 m",
        archive: 651,
        newImage: 1302,
        unit: "scene",
        sceneKm2: 16,
        currency: "€",
      },
    ],
    source: "UP42, December 2026 (100 credits = €1)",
  },
};

/**
 * Airborne surveys, shown next to the commercial satellite products because for a city they are
 * often the alternative. Per km² they usually cost more than very-high-resolution satellite
 * images, but they are several times more detailed and can add LiDAR and thermal data in the
 * same flight. Sources: SkyWatch data catalogue (aerial archive, crewed aircraft, 2026); for new
 * campaigns, Bandini et al. (2018), Hydrology and Earth System Sciences 22, 4165, Table 4, and
 * Konecny (2008), "Economic considerations for photogrammetric mapping", ISPRS Archives XXXVII.
 */
export const AIRBORNE = {
  title: "Airborne survey: orthophoto, LiDAR or thermal",
  improves:
    "Detail of 5 to 15 cm and, with LiDAR, an accurate 3D model of terrain, buildings and trees; a thermal camera can be flown at the same time. Repeated only every few years, so it complements rather than replaces regular satellite images.",
  price: {
    options: [
      {
        product: "Aerial orthophoto from an archive, finer than 10 cm",
        archive: 67,
        unit: "km²",
        minKm2: 0.1,
        currency: "US$",
      },
      {
        product: "Aerial orthophoto from an archive, 10 cm or coarser",
        archive: 50,
        unit: "km²",
        minKm2: 0.1,
        currency: "US$",
      },
    ],
    note: "A new crewed survey has a fixed minimum cost, typically around US$15,000 to 20,000, so its price per km² falls as the area grows; for 250 km², orthophotos were estimated at about €23 per km² at small photo scale and €180 per km² at large scale. Many regions also publish their own orthophotos and LiDAR free of charge.",
    source:
      "SkyWatch catalogue, 2026 (archive); Bandini et al. 2018 and Konecny 2008 (new surveys)",
  } as CommercialPrice,
};

/** Yearly budget ranges offered in the configurator, in euro. */
export const SPEND_LEVELS = [
  { id: "s", label: "Up to €5,000 a year", min: 0, max: 5000 },
  { id: "m", label: "€5,000 to €25,000 a year", min: 5000, max: 25000 },
  { id: "l", label: "€25,000 to €100,000 a year", min: 25000, max: 100000 },
  { id: "xl", label: "More than €100,000 a year", min: 100000, max: Infinity },
  { id: "unsure", label: "Not sure yet", min: NaN, max: NaN },
] as const;
export type SpendId = (typeof SPEND_LEVELS)[number]["id"];

/** Cost of one coverage of an area, respecting the minimum order and whole scenes. */
export function coverageCost(o: PriceOption, areaKm2: number, kind: "archive" | "newImage") {
  const price = o[kind];
  if (price === undefined) return undefined;
  if (o.unit === "scene") return Math.ceil(areaKm2 / (o.sceneKm2 ?? 1)) * price;
  return Math.max(areaKm2, o.minKm2 ?? 0) * price;
}

/**
 * Compares a cost with the yearly budget range. US dollar prices are compared without
 * conversion, which slightly overstates their cost in euro.
 */
export function budgetFit(cost: number, spend: SpendId): "fits" | "maybe" | "beyond" | undefined {
  const lvl = SPEND_LEVELS.find((l) => l.id === spend);
  if (!lvl || Number.isNaN(lvl.max)) return undefined;
  if (cost <= lvl.min || (lvl.min === 0 && cost <= lvl.max)) return "fits";
  if (cost <= lvl.max) return "maybe";
  return "beyond";
}

export function money(v: number, c: Currency, locale = "en-GB") {
  const n =
    v >= 100
      ? Math.round(v).toLocaleString(locale)
      : Number.isInteger(v)
        ? String(v)
        : v.toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (!locale.startsWith("en")) return c === "€" ? `${n} €` : `${n} US$`;
  return c === "€" ? `€${n}` : `US$${n}`;
}
