# GertusBuilds.dev

Personal portfolio, separate from Beshop Studios. Dutch static HTML/CSS, no runtime dependencies, tracking, external fonts or JavaScript.

## Local preview

Run `npm ci` then `npm run build`. Serve `dist` with `python -m http.server 8080 --directory dist` and visit http://localhost:8080. Direct file opening does not resolve root-relative paths.

## Cloudflare Workers Builds

Connect GitHub repository Gertus22/Portfolio in Workers & Pages. Use a separate preview project with this review branch first; only use main for production after review.

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Root: repository root
- Assets: `dist`, configured in wrangler.jsonc
- Worker name: `gertusbuilds-portfolio` (dashboard name must match configuration)
- No database, environment variables or API secrets needed by the site.

The dependency-free package-lock.json supports Cloudflare's npm ci install step. The build copies only public assets, excluding documentation/configuration. Cloudflare supplies Wrangler through the npx deploy command; no GitHub deployment workflow is enabled here.

## Content

Edit index.html and the corresponding page under projecten/ or producten/. Include only verified work. Noobcore and Boeren Gezelligheid are completed websites under ongoing management; custom tools are presented as made-to-measure work, with invoicing as an earlier example and no public download. Other products must be verified before listing. The layout leads with personal copy and project descriptions. Add approved current screenshots when available.

## Release checklist

1. Review wording, project roles, availability and LinkedIn destination with owner.
2. Deploy review branch to a preview Worker and test phone/desktop, all internal links, two project websites, LinkedIn and GitHub. Add and verify an approved social preview image before promotion; current metadata provides title and description only.
3. Verify current domain DNS/hosting, email MX/TXT records and rollback destination. Live reachability was not confirmed during preparation.
4. After approval, merge PR to main, connect production build, verify workers.dev preview then add gertusbuilds.dev as Custom Domain. Configure www separately if desired. Preserve mail records. Do not copy DNS blindly.
5. Verify HTTPS, 404 response, headers, robots and sitemap on live domain. Submit sitemap to Search Console. No guaranteed search ranking.
6. Roll back via previous Cloudflare deployment or previous DNS destination if necessary; keep old hosting until acceptance.

No DNS, hosting, production deploy or main-branch change is included in this preparation.
