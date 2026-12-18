# lazka.nl

The public website of Lazka B.V. (bouw, renovatie en elektrotechniek, Drunen).
Design: the 2026-12-18 redesign, built on direction C2 "Openheid". One family (Archivo) across its width axis; grafiet, beton and the logo's copper; the dimension line (`components/Maatlijn.tsx`) for every promise measured in time, and the bouwbord (`components/Bouwbord.tsx`) for projects.

- Next.js (App Router), TypeScript, plain CSS (`app/globals.css`). `npm run build` exports the whole site as static files to `out/`, so any static host can serve it.
- Hosted on Cloudflare (Workers static assets, free plan), configured in `wrangler.jsonc`. Every push to `main` is built and deployed by Cloudflare Workers Builds (`npm run build`, then `npx wrangler deploy`).
- Security headers: `public/_headers`. Old lazka.nl paths without a page of their own get the 404 page, which links to every section.
- The font (Archivo, variable width) is bundled at build time, so visitors never connect to Google. The site sets no cookies.

## Pages

| Path | What |
|---|---|
| `/` | Homepage: intro with the dimension line, diensten, four steps, featured project, 96% binnen planning, reviews (once there are any), regio, FAQ |
| `/diensten`, `/diensten/{bouw,renovatie,elektrotechniek}` | One page per service, generated from `lib/content.ts` |
| `/werkwijze` | The four steps, what the customer gets at each, the promises |
| `/projecten`, `/projecten/<slug>` | Projects, generated from `lib/content.ts` |
| `/over-ons` | Who Lazka is, company details, the team (once filled in) |
| `/contact` | Request a free opname. The form opens the visitor's mail app with the request filled in, to info@lazka.nl; replace the mailto in `onSubmit` with a form backend to deliver it directly |
| `/privacy` | Privacy statement |

## Content rules

- Only Lazka's own project photos; no stock photos. Only claims Lazka can back up.
- Mijn Lazka (the customer portal) is not mentioned until it works.
- Reviews: only real Google reviews, word for word, next to the overall score and a link to all reviews.

Contact details, towns, KvK and BTW live in `lib/site.ts`. All shared copy (services, steps, promises, FAQ, projects, reviews, team) lives in `lib/content.ts`; a section whose list is empty is not shown.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to out/, must pass before merging
```
