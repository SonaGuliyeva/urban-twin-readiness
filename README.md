# UrbanTwinReadiness

A decision-support tool that shows a municipality what satellite data can add to its Urban Digital Twin for environmental management.

**Live application:** https://urban-twin-readiness.sona-guliyeva.workers.dev/
**Version:** 1.0, first release (December 2026)
**License:** [PolyForm Noncommercial 1.0.0](LICENSE)

---

## What it does

A city chooses its environmental objectives, says what kind of digital twin it has today and whether it can invest in commercial data. The tool returns a profile with the satellite data to add first, where to get them, and a step-by-step path to integrate them. No account is needed and no data are stored.

1. **Choose what matters.** Each objective shows how far satellite data can support it: _Direct_, _Indirect_ or _Partial_.
2. **Say where your city starts.** From no digital twin at all to a real-time twin, with an optional checklist of the data the city already has.
3. **Get your profile.** The satellite data to add, commercial imagery if the city has a budget, and where to start.

## Version 1.0

- Thirteen environmental objectives, grouped under the themes of the European Green Capital Award, mapped to SDG 11 and checked against the climate plans of eight European cities. Six are active and cover floods, droughts and the urban water cycle.
- Five technical maturity levels, from a static digital model to an autonomous twin.
- Open data from Copernicus and Landsat are always included; commercial imagery is added when the city has a budget.
- A worked example: the digital twin of Turin, with satellite-derived indicators on 6,000 city objects.

## Running locally

```bash
npm install
npm run dev
```

## Limitations

- Research prototype, intended for screening and early scoping; it does not replace a technical feasibility study.
- Priorities and satellite contribution classes are expert judgement and have not yet been tested with municipal users.

## How to cite

Please cite the software and the doctoral dissertation in which it was developed:

- Guliyeva, S. (2026). _UrbanTwinReadiness_ (Version 1.0) [Computer software]. https://github.com/SonaGuliyeva/urban-twin-readiness
- Guliyeva, S. (2027). _Innovative urban environmental management: Integrating multi-source Earth observation data into urban digital twins for data-driven decision-making_ [Doctoral dissertation, Politecnico di Torino and Università degli Studi di Torino].

## License

Source-available under the [PolyForm Noncommercial License 1.0.0](LICENSE): free for research, education and other noncommercial use. Commercial use requires the author's written permission.

## Author

**Sona Guliyeva**, PhD candidate, Politecnico di Torino (supervisor: Prof. Piero Boccardo). Developed within doctoral research funded by the Italian National Recovery and Resilience Plan (PNRR), Mission 4, Component 1, Investment 3.4, Ministerial Decree No. 118 of 2 March 2023 (NextGenerationEU).
