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

`astro.config.mjs` sets `site` to `https://jobphotoreport.app`. Update that URL and `src/config/site.ts` store links before production deploy.

After deploy, update `privacyPolicyUrl` in the React Native app `src/config/env.ts` to point at this hosted `/privacy-policy` page.

Store URLs live in `src/config/site.ts` — keep `iosStoreUrl` in sync with `env.ts` → `storeListingUrl.ios` when you assign the App Store id.

Keep `env.ts` → `supportUrl` pointed at the deployed `/support` page (e.g. `https://jobphotoreport.app/support`).

## Structure

- `src/pages/` — `/`, `/support`, `/privacy-policy`
- `src/components/` — shared UI
- `public/` — favicon and app icon from iOS asset catalog