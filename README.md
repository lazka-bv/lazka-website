# lazka.nl

The public website of Lazka B.V. (bouw, renovatie en elektrotechniek, Drunen).
Design direction C2 "Openheid".

- Next.js (App Router), TypeScript, plain CSS (`app/globals.css`). `npm run build` exports the whole site as static files to `out/`, so any static host can serve it.
- Hosted on Cloudflare (Workers static assets, free plan), configured in `wrangler.jsonc`. Every push to `main` is built and deployed by Cloudflare Workers Builds (`npm run build`, then `npx wrangler deploy`).
- Redirects from the old lazka.nl pages and the security headers: `public/_redirects` and `public/_headers`.
- Fonts (Archivo, Inter, IBM Plex Mono) are bundled at build time, so visitors never connect to Google. The site sets no cookies.

## Pages

| Path | What |
|---|---|
| `/` | Homepage: intro, werkwijze, Grotestraat 133, diensten, 96% binnen planning, regio, FAQ |
| `/contact` | Offerte request. The form opens the visitor's mail app with the request filled in, to info@lazka.nl |
| `/privacy` | Privacy statement |

Old lazka.nl paths (`/projecten`, `/diensten/*`, `/werkwijze`, `/over-ons`) redirect to the matching homepage section.

## Content rules

- Only Lazka's own project photos; no stock photos. Only claims Lazka can back up.
- Mijn Lazka (the customer portal) is not mentioned until it works.
- Reviews: only real Google reviews, word for word, next to the overall score and a link to all reviews.

Contact details and towns live in `lib/site.ts`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to out/, must pass before merging
```
