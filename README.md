# UrbanTwinReadiness

A decision-support tool that shows a municipality what satellite data can add to its Urban Digital Twin for environmental management.

**Live application:** https://urban-twin-readiness.sona-guliyeva.workers.dev/
**Version:** 1.0, first release (December 2026)
**License:** [PolyForm Noncommercial 1.0.0](LICENSE)  
**DOI:** [10.5281/zenodo.25243082](https://doi.org/10.5281/zenodo.25243082) (all versions; resolves to the latest)

---

## What it does

A city chooses its environmental objectives, says what kind of digital twin it has today and whether it can invest in commercial data. The tool returns a profile with the satellite data to add first, the satellites that provide them, where to download them, and a step-by-step path to integrate them. No account is needed and no data are stored.

1. **Choose what matters.** Each objective shows how far satellite data can support it: _Direct_, _Indirect_ or _Partial_.
2. **Say where your city starts.** From no digital twin at all to a real-time twin, with an optional checklist of the data the city already has.
3. **Get your profile.**
   - _Readiness at a glance_: how many of the satellite datasets for the chosen objectives are already in the twin, held but not yet linked, held but in need of an update (older than five years or less detailed than needed), or still to add.
   - _Satellite data to add_, in three groups: start with (essential), next (recommended) and later (optional). Each dataset shows the objectives it serves and the satellites that provide it; selecting a satellite shows its detail, strip width and revisit, with a link to download the data and to create the free account the portal requires.
   - _Commercial imagery_ that improves on the open data, if the city has a budget.
   - _Where to start_: five steps, from one objective to a city-wide twin.
   - _Where the funding can come from_: EU and regional programmes that fit a digital twin or adaptation pilot.
   - _Summary for decision-makers_: three findings, three first steps and the cost of the data, printable on one page.

## Pages

| Page | What it shows |
| --- | --- |
| [Overview](https://urban-twin-readiness.sona-guliyeva.workers.dev/) | What the tool does and for whom |
| [Configurator](https://urban-twin-readiness.sona-guliyeva.workers.dev/configure) | Objectives, starting point, budget and the data the city already has |
| [Turin example](https://urban-twin-readiness.sona-guliyeva.workers.dev/turin) | How satellite data were added to the digital twin of Turin, and what they showed |
| [Satellites](https://urban-twin-readiness.sona-guliyeva.workers.dev/catalogue) | The satellites behind the recommended data: detail, strip width, revisit, access and use |
| [About](https://urban-twin-readiness.sona-guliyeva.workers.dev/about) | Method, sources, background and references |

## Version 1.0

- Thirteen environmental objectives, grouped under the themes of the European Green Capital Award, mapped to SDG 11 and checked against the climate plans of eight European cities. Six are active and cover floods, droughts, urban heat and the urban water cycle.
- Five technical maturity levels, from a static digital model to an autonomous twin.
- Free, open satellite data are always included; commercial imagery is added when the city has a budget, with indicative list prices and the cost of one coverage of the area, and airborne surveys as an alternative.
- A satellite catalogue of 24 operating missions (14 free and open, 7 commercial and 3 national missions, including the Italian IRIDE programme) and 5 in development, with specifications from the USGS/JACIE Earth Observing Satellites Online Compendium.
- Download links for the open data, with the free account each portal requires.
- A worked example: the digital twin of Turin, with satellite-derived indicators on 6,000 city objects.
- Interface in English, Italian and French.
- A four-page brief for municipalities, downloadable from the overview page.

## Data sources

- Objectives: European Green Capital Award themes, SDG 11 targets and the climate plans of eight European cities.
- Data recommendations: two literature reviews by the author (Destefanis et al., 2025, _Remote Sensing_ 17(17), 2943; Guliyeva & Boccardo, 2026, _Aerotecnica Missili & Spazio_ 105(5), 707–728) and the Turin application.
- Satellite specifications (launch, detail, strip width, revisit, data cost): Kropuenske, T., Clauson, J., Shaw, J., Vrabel, J., Ali, M., Ranjitkar, B., Rusten, T., & Anderson, C. (2024). _Earth Observing Satellites Online Compendium_. U.S. Geological Survey digital data. https://calval.cr.usgs.gov/apps/compendium (accessed 8 December 2026).

## Running locally

```bash
npm install
npm run dev
```

## Limitations

- Research prototype, intended for a first readiness assessment and early scoping; it does not replace a technical feasibility study.
- Priorities and satellite contribution classes are expert judgement and have not yet been tested with municipal users.

## How to cite

Please cite the software, and the doctoral dissertation in which it was developed:

> Guliyeva, S. (2026). *UrbanTwinReadiness: A decision-support tool for Urban Digital Twin readiness in environmental management* (Version 1.0) [Computer software]. Zenodo. https://doi.org/10.5281/zenodo.25243082

> Guliyeva, S. (2027). *Innovative urban environmental management: Integrating multi-source Earth observation data into urban digital twins for data-driven decision-making* [Doctoral dissertation, Politecnico di Torino and Università degli Studi di Torino].

BibTeX:

```bibtex
@software{guliyeva_2026_urbantwinreadiness,
  author    = {Guliyeva, Sona},
  title     = {{UrbanTwinReadiness: A decision-support tool for Urban Digital Twin readiness in environmental management}},
  version   = {1.0},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.25243082},
  url       = {https://doi.org/10.5281/zenodo.25243082}
}
```

The DOI above always points to version 1.0. The "Cite this repository" button on GitHub gives the same reference in APA and BibTeX.

## License

Source-available under the [PolyForm Noncommercial License 1.0.0](LICENSE): free for research, education and other noncommercial use. Commercial use requires the author's written permission.

## Author

**Sona Guliyeva**, PhD candidate, Politecnico di Torino (supervisor: Prof. Piero Boccardo). Developed within doctoral research funded by the Italian National Recovery and Resilience Plan (PNRR), Mission 4, Component 1, Investment 3.4, Ministerial Decree No. 118 of 2 March 2023 (NextGenerationEU).
