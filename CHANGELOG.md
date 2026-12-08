# Changelog

Versions of UrbanTwinReadiness. Versions before v1.0 were not tagged at the time; they are listed here from the commit history.

## v2.0 (December 2026)

### Added

- Four budget levels for commercial satellite data: open data only, a one-off purchase for a pilot, an annual subscription, a city-wide programme.
- For each commercial product: what it improves over the open data, how it is bought at the chosen budget level, and a relative cost class (€ / €€ / €€€).
- Commercial upgrades in the readiness summary, as a separate line from the open data.
- Satellite contribution shown on each objective in the configurator.
- About page sections on satellite contribution and on commercial data and budget.
- `CHANGELOG.md`.

### Changed

- Commercial products now depend on the budget level, not on the maturity level. Before, they were optional and therefore appeared only from Level 3, even with a budget.
- Satellite EO contribution classes renamed from strong / screening / partial to **direct / indirect / partial**, with flood risk and drought reclassified as partial.
- Wording: satellite data are no longer described as a "fallback"; local data such as LiDAR improve the result where a city has them.
- Turin page: figures updated to thesis Chapter 3 (6,000 objects in seven classes; 1,592 objects, 26.5%, in 2025); all five missing essential datasets named; LiDAR terrain products described as derived from the terrain model Turin already had.
- "Satellite Precipitation & Hydrological Records" renamed "Precipitation & Hydrological Records" (ground and satellite sources).
- About page: versions instead of a feature roadmap; references aligned with the thesis.
- README rewritten to match the application.

### Fixed

- The link to Turin's data profile encoded the answers in a different dataset order from the one the results page reads.

## v1.0 (7 December 2026)

- Thirteen environmental objectives grouped under the European Green Capital Award themes, mapped to SDG 11 and checked against eight city plans; six active.
- Budget question (yes / no) with four commercial products.
- Five-step adoption pathway on the results page.
- Turin digital twin: interactive 3D view with the 2025 screening (count of criteria and single criterion).

## v0.3 (November 2026)

- Focus on floods, droughts and the urban water cycle; six selectable objectives.
- Starting point from "nothing yet" to Level 5, pre-filling a data checklist; readiness summary.
- Plain-language results led by the satellite data to add; direct links to data portals.
- Advice to keep more detailed local data.
- Turin worked example page.

## v0.2 (August 2026)

- Independent repository and Cloudflare Workers deployment.
- Five-level technical maturity model.
- PolyForm Noncommercial 1.0.0 licence.

## v0.1 (April 2026)

- First prototype (base44, then Lovable): objectives in, data profile out.
- Dataset model with priorities and source types; flood and drought datasets.
