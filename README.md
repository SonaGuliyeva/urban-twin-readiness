# UrbanTwinReadiness

**A decision-support tool for integrating satellite data into Urban Digital Twins for environmental management**

**Live application:** https://urban-twin-readiness.sona-guliyeva.workers.dev/
**Current version:** v2.0 (December 2026), see [CHANGELOG.md](CHANGELOG.md)
**License:** PolyForm Noncommercial 1.0.0 (source-available; free for noncommercial, research and educational use, including use by public authorities)

---

## Overview

UrbanTwinReadiness shows a municipality what satellite data can add to its Urban Digital Twin (UDT), including where this potential may not yet be recognised, which data to add first, and how to integrate them. The user states the city's environmental objectives, the current state of its digital twin and how much it can invest in commercial data. The tool returns a prioritised profile: the satellite data to add, commercial imagery that fits the budget, a step-by-step adoption path and the full list of datasets by priority.

> **Note on "minimum":** the _minimum_ data are the **essential-priority datasets** defined by the tool's expert-curated rules, not a statistically or empirically validated minimum set. See [Limitations](#limitations).

---

## How it works

### 1. Environmental objectives

The tool has **13 environmental objectives**. They are grouped under the environmental themes of the European Green Capital Award (EGCA), mapped to the targets of SDG 11, and checked against the climate and environmental plans of eight European cities (Turin, Barcelona, Bologna, Milan, Copenhagen, Paris, Vienna, Rotterdam). Landslides, land subsidence and wildfire were added from Srinivas (GDRC Concept Note E-259).

**6 objectives are active** in the current version and cover floods, droughts and the urban water cycle: flood risk, stormwater, drought, urban heat (as a drought-related stress), water resources, and green and blue infrastructure. The other 7 are shown as planned.

### 2. Satellite EO contribution

Each objective states how far satellite data can support it:

- **Direct**: satellite data observe the variable the objective targets.
- **Indirect**: satellite data observe a related variable that serves as a proxy.
- **Partial**: satellite data observe the target variable for some components only; other data are needed for the rest.

Direct and indirect follow the distinction between a direct contribution and an indirect but significant support of EO that the IAEG-SDGs Working Group on Geospatial Information applied to the SDG indicators (reported in O'Connor et al., 2020, _EO Compendium for the SDGs_, ESA); partial is added in this tool. Commercial imagery improves detail and revisit but does not change the class.

### 3. Starting point (technical maturity)

- **0 · Nothing yet** (treated as Level 1 for the data profile)
- **1 · Static Digital Model**: 3D/2D visualisation, limited analytics, mostly static data
- **2 · Analytical Digital Twin**: integrated datasets, dashboards, limited scenario analysis
- **3 · Predictive Digital Twin**: forecasting and simulation
- **4 · Prescriptive Digital Twin**: scenario planning designed to support decisions
- **5 · Autonomous Digital Twin**: real-time data, AI and automated decision support

Open datasets are filtered by level: Level 1 keeps the essential datasets and open reference layers, Level 2 adds the recommended ones, Levels 3 to 5 keep all.

### 4. Budget for commercial data

- **Open data only**
- **A one-off purchase for a pilot** (archive imagery or a single acquisition over one district)
- **An annual subscription** (regular monitoring)
- **A city-wide programme** (including tasking on demand during events)

Commercial products are included from the lowest budget level at which they are realistic, **independently of the maturity level**, because a city with a static model can still buy imagery for a pilot. Each product shows what it improves over the open data, how it is bought at the chosen level and a relative cost class (€ / €€ / €€€). No prices are given, because they depend on the provider, the area, the licence and negotiation.

### 5. Data checklist and results

The user marks which datasets the city already has (in the twin / available but not integrated / not available). Answers are pre-filled from the starting point and can be changed. The results page shows:

- **Satellite data to add**, ordered by priority, with plain-language explanations and links to the data portals;
- **Commercial imagery** that fits the budget, with what it improves and how it is bought;
- **Where to start**: a five-step adoption path and the datasets by priority.

The readiness check counts open data first (for example "must have: 8 of 13"); commercial upgrades are shown on a separate line, so a city without a budget is not marked down. No data are stored: the answers are kept in the address of the results page.

---

## Turin worked example

The `/turin` page shows the Turin digital twin (6,000 objects in seven classes) with satellite-derived indicators attached to each object: flood exposure, surface heat, low greenness and drought impact. In 2025, 1,592 objects (26.5%) met at least one criterion. The page also opens Turin's own data profile: for its four objectives and a static 3D model as starting point, the tool lists 13 essential datasets; Turin held 8 of them after the study, and the 5 that remained missing are the limitations the study met.

---

## Development

UrbanTwinReadiness was developed iteratively on three platforms:

1. **base44** (no-code): first prototype, to test the core interaction (objectives in, data profile out).
2. **Lovable** (AI-assisted development): rebuild into an inspectable React/TypeScript codebase, moved into a version-controlled repository.
3. **Independent repository**: all further development in this source-available repository, deployed as a **Cloudflare Worker** on the Workers Free plan under the author's own account.

### Tech stack

- [TanStack Start](https://tanstack.com/start) (React) + Vite
- Tailwind CSS
- [Cloudflare Workers](https://developers.cloudflare.com/workers/) (Workers Free plan; usage-limited, not a dedicated server)

The knowledge base is held in plain data modules in `src/data/` (objectives, datasets, budget levels, platforms, open layers, EO sensor families and indicators, Turin example), separate from the interface.

### Running locally

```bash
npm install
npm run dev
```

### Deploying

```bash
npm run build
npx wrangler deploy
```

---

## Versions

Released versions and planned work are listed in [CHANGELOG.md](CHANGELOG.md) and on the About page.

- **v3.0, planned:** water module, starting from concrete municipal decisions on floods and droughts.
- **v4.0, planned:** data catalogue with provider, resolution, coverage, licence and access endpoint, and a map viewer.

---

## Limitations

- Research prototype; outputs are indicative, not prescriptive, and intended for screening and early scoping.
- Dataset priorities, satellite contribution classes, budget levels and cost classes are **expert judgement**, not empirically calibrated; no sensitivity analysis has yet been performed.
- Not yet tested with municipal users (no usability testing, interviews or task-based evaluation).
- The Turin check is retrospective and not independent: the knowledge base and the Turin study were prepared by the same author.
- Not connected to real-time data sources; no live GIS or simulation engine.
- Runs on managed third-party infrastructure (Cloudflare Workers).

---

## How to cite

Guliyeva, S. (2026). _UrbanTwinReadiness_ (Version 2.0) [Computer software]. https://github.com/SonaGuliyeva/urban-twin-readiness

---

## Research context

Part of doctoral research in Urban and Regional Development at Politecnico di Torino on Earth Observation, Urban Digital Twins and environmental management.

---

## License

[PolyForm Noncommercial License 1.0.0](LICENSE). Commercial use requires the author's permission.

---

## Contact

**Sona Guliyeva**, PhD Candidate, Politecnico di Torino
