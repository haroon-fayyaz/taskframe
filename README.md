# TaskFrame marketing site (Astro)

Static marketing site for **TaskFrame** — Home, Support, and Privacy Policy.

## Commands

```bash
cd landing-page
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
npm run preview  # serve production build
```

## Deploy

`astro.config.mjs` reads `ASTRO_SITE` and `ASTRO_BASE`. GitHub Pages deploy (see `.github/workflows/deploy-landing.yml`) uses `https://haroon-fayyaz.github.io/taskframe` and base `/taskframe`. For a root custom domain, build with `ASTRO_SITE=https://jobphotoreport.app` and `ASTRO_BASE=/` (or omit both). Update `src/config/site.ts` store links before production deploy.

After deploy, update `privacyPolicyUrl` in the React Native app `src/config/env.ts` to point at this hosted `/privacy-policy` page.

Store URLs live in `src/config/site.ts` — keep `iosStoreUrl` in sync with `env.ts` → `storeListingUrl.ios` when you assign the App Store id.

Keep `env.ts` → `supportUrl` pointed at the deployed `/support` page (e.g. `https://jobphotoreport.app/support`).

## Structure

- `src/pages/` — `/`, `/support`, `/privacy-policy`
- `src/components/` — shared UI
- `public/` — favicon and app icon from iOS asset catalog