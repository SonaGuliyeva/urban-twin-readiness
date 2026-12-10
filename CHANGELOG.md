# Changelog

## 1.2.1 (December 2026), summary at the end

- The summary for decision-makers is now a folded section at the end of the profile, after funding; "Print the one-page summary" still prints it on one page, unfolded.
- Folded sections no longer print their one-line hint.
- About › Research background: shorter wording, in all three languages.
- Footer: "Developed by" instead of "Created by" (IT "Sviluppato da", FR "Développé par").

## 1.2.0 (December 2026), French

- French interface: the switch is now EN | IT | FR, French browsers open in French, and `?lang=fr` in a link opens a page in French. Same coverage as Italian: home, configurator, profile, Turin example, footer and the top of About; the method sections of About, the satellite fact sheets and the 3D viewer labels stay in English.
- Prices are written the French and Italian way (e.g. "10 US$", "7 700 €").

## 1.1.2 (December 2026), evidence-based summary

- The summary no longer estimates staff time, person-days, months or a staff cost: no published benchmark supports them. It now shows the cost of the essential data (€0, open data), the price of optional commercial imagery from list prices, and published survey results on what holds cities back (skills and budget) and who does the work (often a partner), with links to the studies.
- Grammar of the findings fixed for one essential dataset ("1 of the 1 … are").

## 1.1.1 (December 2026), neutral branding

- "Discuss a pilot with Politecnico di Torino" becomes "Request a pilot for your city"; the prefilled e-mail stays neutral.
- Footer shows the tool and its creator; university affiliation, supervisor and PNRR funding move to a "Research background" section on About.
- Wording "university partner" replaced by "specialist provider" / "external specialist" in the summary, roadmap and cost notes.

## 1.1.0 (December 2026), feedback from a decision-maker's review

- Italian interface (EN | IT switch; `?lang=it` in a link opens it in Italian). Home, configurator, profile and Turin example are fully translated; the method sections of About and the satellite fact sheets stay in English for now.
- Profile: new one-page summary for decision-makers with three findings, three first steps, an indicative first-year cost (open data and optional commercial imagery), people and time, and a "Print the one-page summary" button.
- Profile: new section on EU and regional funding programmes (checked December 2026).
- Contact (sona.guliyeva@polito.it) in the footer, on the About page and as a prefilled "Discuss a pilot" e-mail on the profile.
- Fix: answers passed in the link (`have=`) are now read during rendering, so the first page already shows them (the server-rendered page used to say no data were declared).
- Fix: Turin's assessment now separates the state before the work (6 of 13 essential datasets held) from after (8 of 13), with counts taken from the same data as the profile, and explains that the profile lists open satellite data only (9 essential).
- Fix: the terrain model no longer lists SWOT (a water-surface altimeter); SWOT is also removed from the LiDAR family.
- Fix: heat datasets show the thermal detail of each satellite (Landsat 100 m, Sentinel-3 and MODIS 1 km) instead of the optical one.
- Fix: wording on scope (floods, droughts and urban heat) and on maturity levels (five levels plus "nothing yet") made consistent across pages.
- The area to cover is asked for every city, not only with a budget, so the cost estimate can use it.

## 1.0.0 (December 2026), first release

- Satellite contribution of each objective shown as Direct, Indirect or Partial.
- With a budget, commercial imagery is listed at every maturity level, with what each product improves on the open data.
- The readiness check counts open data first and shows commercial upgrades on a separate line.
- Turin worked example updated, including the link to Turin's own data profile.
- Updated home page, About page and two-page brief.

## Development versions (March to December 2026)

Prototype and development versions before the first release. They were not published as releases.
