# Concept: "Verbouwen is een ervaring"

A design concept for lazka.nl, on branch `concept-mau`. Not for production; the site tells search engines to stay away.

**Second round (2026-12-18).** Kerim found the first round, after Bruce Mau, too unconventional: type too large, menu not functional. This round takes the structure of lazka.nl (dark header with logo, Diensten, Werkwijze, Projecten, Vacatures and a Contact button; copper hero; dark footer with columns) and keeps the calm and the moving drawings of the concept. Headings are smaller and in sentence case, and the technical touches of lazka.nl (capitals, monospace labels, numbered steps) are gone. The construction-word dictionary was dropped. The first round is kept on branch `concept-mau-v1`.

| Idea (Mau) | Here |
|---|---|
| "Begin with fact-based optimism" | 96% binnen planning as 96 of 100 squares, filled one by one in the hero |
| Show the process, not the product | Zo werken we: four steps on a line that fills as you scroll, each with its promise |
| "Begin anywhere" | Begin waar u wilt: phone, mail or opname, under the roof of the logo drawn as a line |

Kerim dropped "Achter de muur" (the wall), "Wat kan er misgaan?" (too gloomy) and the bus photo (too clearly AI) on 2026-12-18; their place went to the steps, the questions from lazka.nl and the drawn roof.

Pages: `/`, `/contact` ("Vanuit Drunen actief in het hart van Brabant": the eight towns on an aerial photo of the region from Beeldmateriaal Nederland via PDOK, CC BY 4.0 and credited on the page, with lines drawn from Drunen in code; positions from PDOK Locatieserver), `/vacatures` (allround loodgieter / installatiemonteur, stukadoor, tegelzetter and metselaar, plus an open application), `/privacy`.

Content in `lib/concept.ts`: services, the worst fears and the vacancies. Every promise in it is one Lazka makes. Animations respect reduced motion and leave the content readable without JavaScript.

## Impeccable, ronde 2 (2026-12-18)

- Typeschaal als tokens in `app/globals.css` (`--t-display` t/m `--t-small`); alle koppen en leads gebruiken ze.
- Hero: "Bouwtekening wordt huis" (`components/House.tsx`): een doorsnede tekent zichzelf; constructie, installatie en elektra en afwerking vullen zich bij scrollen of vanzelf. Alleen vooruit; met reduced motion of zonder JavaScript direct af.
- 96% binnen planning staat nu bij "Zo werken we".
- Hero-knoppen: "Vraag een gratis opname aan" (naar /contact#opname) en "Bel 0416 234 253". Het menu houdt "Contact".
- Telefoonnummer in de kop vanaf 1100 px; merkiconen via `components/Icon.tsx` (CSS-mask, neemt de tekstkleur).
- Dakje uit het logo als opsommingsteken; vacatures op home als lijst naar /vacatures#id.
- FAQ: zachte tint bij open of hover, antwoord schuift open waar de browser dat kan; stappenlijn alleen vooruit.

## Variant: regio bij binnenkomst (branch concept-mau-regio)

Alleen ter vergelijking. De hero toont de luchtfoto van de regio met de lijnen vanuit Drunen (`Region` uit `components/Region.tsx`) in plaats van het huis in doorsnede. Verder gelijk aan concept-mau.
