# GertusBuilds.dev

Personal portfolio of Gert-Jan Besselsen. Practical websites, custom tools and automation. Separate from Beshop Studios.

## Website

The approved original black/green layout, with its profile graphic, four descriptive categories, mobile refinements and links to Noobcore and Boeren Gezelligheid. No ratings, tracking scripts or external font dependencies.

## Build

```sh
npm ci
npm run build
```

Deploy `dist` with Cloudflare Workers Builds. Build: `npm run build`. Deploy: `npx wrangler deploy`. Worker name: `gertusbuilds-portfolio`. Production branch: `main`. Configuration: `wrangler.jsonc`.

For local preview: `python -m http.server 8080 --directory dist`.

## Edit

- Content: `index.html`
- Styling and responsive rules: `styles/styles.css`
- Internal scroll buttons: `scripts/script.js`
- Public assets: `images/` and `favicon.png`
- Headers, redirects, robots and sitemap are copied by the build.

Only files explicitly listed in `build.mjs` are published. No API credentials, database or environment secrets are required by the website.

## Domain cutover

First verify the workers.dev deployment. Keep existing mail and other DNS records. Custom-domain activation and nameserver changes must use the records from the actual Cloudflare dashboard and registrar; retain the old hosting destination for rollback.
