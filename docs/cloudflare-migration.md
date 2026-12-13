# Migrating to Cloudflare Workers

The site is fully static, so it deploys as Workers Static Assets (`wrangler.jsonc` → `./dist`) with no Worker script. This file tracks the migration off Netlify. Production stays on Netlify until the DNS cutover in step 5.

## Status

- [x] 1. Repo prep: `wrangler.jsonc`, `public/_headers`, `src/pages/404.astro`, `wrangler` dev dependency
- [x] 2. Replace search (Algolia's Netlify extension stops working off Netlify; plan is Pagefind)
- [x] 3. Connect the GitHub repo to Cloudflare Workers Builds
- [x] 4. Verify on `*.workers.dev`
- [x] 5. Domain and email cutover (nameservers at Cloudflare, `craftbyzen.com` attached as a Worker custom domain, `www` redirected by a Redirect Rule, Always Use HTTPS on; email still forwards through Hover's MX record; see [email-forwarding.md](email-forwarding.md) for an open delivery issue)
- [x] 6. Cleanup

## 3. Workers Builds

- Build command `npm run build`, deploy command `npx wrangler deploy`.
- Build variables: `NODE_VERSION=24` and `PUBLIC_UMAMI_TRACKING_CODE` (copy from `.env`). Drop the Algolia/Netlify variables once search is replaced.

## 4. Verify on `*.workers.dev`

Home, a post, `/rss.xml` (with `styles.xsl`), `/sitemap-index.xml`, search, trailing-slash URLs, a bad URL (custom 404), response headers (`curl -I`), and fonts.

## 5. Domain and email cutover

The domain is registered at Hover, and `jeremy@craftbyzen.com` is an email forward. Only the **nameservers** move; the registration stays at Hover.

Before the switch:

1. Export every DNS record from Hover (MX, TXT, CNAME, etc.) so nothing is lost.
2. Add `craftbyzen.com` to Cloudflare as a zone (free plan) and compare its imported records with the export.
3. Set up **Cloudflare Email Routing** for `jeremy@craftbyzen.com` and verify the destination address. It adds its own MX and SPF records, so don't copy Hover's mail records.
4. If DNSSEC is on at Hover, turn it off.
5. Add the `craftbyzen.com` custom domain route to `wrangler.jsonc` once the zone is Active, after deleting the existing `A @` record (a custom domain can't be created over existing records). Then handle `www` in the dashboard: delete the `www` CNAME, add a proxied `AAAA` record `www` → `100::`, and create a Redirect Rule from `www.craftbyzen.com` to `https://craftbyzen.com` (keeping path and query).

The switch:

6. Change the nameservers at Hover to the ones Cloudflare assigns. Propagation can take up to 24–48 hours.
7. Send a test email to `jeremy@craftbyzen.com` and check the site over HTTPS.

Rollback: point the nameservers back at Hover. Keep the Netlify site until everything is verified.

## 6. Cleanup

Done: removed `netlify.toml`, `.netlify/`, the README Netlify badge and instructions, the commented adapter import, and the GitHub Pages workflow (`.github/workflows/astro.yml`); updated the colophon, README and AGENTS.md.

Still manual: turn off GitHub Pages in the repo settings (Settings → Pages → Unpublish site), and delete the Netlify site once you're sure nothing needs it.
