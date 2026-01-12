# Party Fowl repository

## Onboarding

### Quick start
1. `cd party-fowl-next` (all dev scripts run inside the Next + Payload workspace).
2. `pnpm install`
3. `pnpm run verify:css`
4. `pnpm run clean`
5. `pnpm dev`
6. `pnpm run dev:clean`
7. `pnpm run dev:webpack`
8. `pnpm run build`
9. `pnpm start`
10. `pnpm run lint`

### Folder map
- `party-fowl/` holds the legacy static site (HTML, partials, assets). It serves as the deployed reference but is not part of the Next.js dev flow.
- `party-fowl-next/` is the active workspace: Next 16 + React 19 + Tailwind 4 with Payload wiring, docs, scripts, and assets; this is where you run `pnpm` commands and make changes.
- `src/` contains a handful of legacy UI pieces (Rewards sections, utility components, menu typings) that are not imported by `party-fowl-next`; you can ignore this folder during day-to-day work.

### Route editing map
- `/` → Entry `party-fowl-next/src/app/page.tsx`; layout lives in `party-fowl-next/src/components/home/` (HeroCarousel, SocialReels, MenuCarousel, LatestFeed, CTA strips live under `party-fowl-next/src/sections/*`); mock contract `party-fowl-next/src/content/home.mock.ts` (`HomeData`).
- `/menu` → Entry `party-fowl-next/src/app/menu/page.tsx`; sections owned by `party-fowl-next/src/sections/MenuPage/` (hero, sticky nav, item grid, media panel, CTA strip); mock `party-fowl-next/src/content/menu.mock.ts` (`MenuPageData` from `party-fowl-next/src/types/menu-page.ts`).
- `/catering` → Entry `party-fowl-next/src/app/catering/page.tsx`; sections under `party-fowl-next/src/sections/CateringPage/`; mock `party-fowl-next/src/lib/catering/catering.mock.ts` (`CateringPageData`).
- `/news` → Entry `party-fowl-next/src/app/news/page.tsx`; sections under `party-fowl-next/src/sections/NewsPage/`; mock `party-fowl-next/src/lib/news/news.mock.ts` (`NewsPageData`).
- `/rewards` → Entry `party-fowl-next/src/app/rewards/page.tsx`; sections under `party-fowl-next/src/sections/RewardsPage/`; mock `party-fowl-next/src/lib/rewards/rewards.mock.ts` (`RewardsPageData`).
- `/about` → Entry `party-fowl-next/src/app/about/page.tsx`; sections under `party-fowl-next/src/sections/AboutPage/`; mock `party-fowl-next/src/lib/about/about.mock.ts` (`AboutPageData`).
- `/locations` → Entry `party-fowl-next/src/app/locations/page.tsx`; sections under `party-fowl-next/src/sections/LocationsPage/`; mock `party-fowl-next/src/lib/locations/locations.mock.ts` (`LocationsPageData`).
- `/locations/[slug]` → Entry `party-fowl-next/src/app/locations/[slug]/page.tsx`; sections under `party-fowl-next/src/sections/LocationDetailsPage/`; mock `party-fowl-next/src/lib/locations/locations.mock.ts` (`LocationDetailsPageData` plus the `locationDetailsPageData` map keyed by slug).

### Payload-ready note
`party-fowl-next/src/*` consumes local mocks whose shape mirrors the future Payload fields; before swapping in live Payload data, update `party-fowl-next/docs/PAYLOAD_FIELD_MAP.md`, the mock file, and the consuming sections so the props and animations stay aligned.

### Guardrails
- Keep the homepage visuals intact and avoid refactors that move or restyle the current layout.
- Do not adjust the shared layout (`party-fowl-next/src/app/layout.tsx`) or the global wrappers (`BlueBackgroundZone`, `pageZoneClasses`) unless Payload wiring explicitly demands it.
