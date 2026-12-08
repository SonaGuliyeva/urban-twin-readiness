# Changelog

Versions of UrbanTwinReadiness. **v1.0 is the first release.** The development versions before it (v0.1 to v0.4) were not released or tagged; they are reconstructed here from the commit history.

## v1.0 (December 2026), first release

### Added

- What each commercial product improves over the open data (detail, revisit or all-weather coverage).
- Commercial upgrades in the readiness summary, as a separate line from the open data.
- Satellite contribution shown on each objective in the configurator.
- About page sections on satellite contribution and on commercial data.
- `CHANGELOG.md`.

### Changed (compared with v0.4)

- With a budget, commercial products are shown at every maturity level. In v0.4 they were optional and therefore appeared only from Level 3, even with a budget.
- Satellite EO contribution classes renamed from strong / screening / partial to **direct / indirect / partial**, with flood risk and drought reclassified as partial.
- Wording: satellite data are no longer described as a "fallback"; local data such as LiDAR improve the result where a city has them.
- Home page: the three steps describe the objectives with their satellite contribution, the starting point and budget question, and the profile.
- Turin page: figures updated to thesis Chapter 3 (6,000 objects in seven classes; 1,592 objects, 26.5%, in 2025); all five missing essential datasets named; LiDAR terrain products described as derived from the terrain model Turin already had.
- "Satellite Precipitation & Hydrological Records" renamed "Precipitation & Hydrological Records" (ground and satellite sources).
- About page: versions instead of a feature roadmap; references aligned with the thesis.
- README rewritten to match the application.

### Fixed

- The link to Turin's data profile encoded the answers in a different dataset order from the one the results page reads.

## v0.4 (23 November to 7 December 2026, development)

- Thirteen environmental objectives grouped under the European Green Capital Award themes, mapped to SDG 11 and checked against eight city plans; six active.
- Budget question (yes / no) with four commercial products.
- Five-step adoption pathway on the results page.
- Turin digital twin: interactive 3D view with the 2025 screening (count of criteria and single criterion).

## v0.3 (November 2026, development)

- Focus on floods, droughts and the urban water cycle; six selectable objectives.
- Starting point from "nothing yet" to Level 5, pre-filling a data checklist; readiness summary.
- Plain-language results led by the satellite data to add; direct links to data portals.
- Advice to keep more detailed local data.
- Turin worked example page.

## v0.2 (August 2026, development)

- Independent repository and Cloudflare Workers deployment.
- Five-level technical maturity model.
- PolyForm Noncommercial 1.0.0 licence.

## v0.1 (April 2026, development)

- First prototype (base44, then Lovable): objectives in, data profile out.
- Dataset model with priorities and source types; flood and drought datasets.
