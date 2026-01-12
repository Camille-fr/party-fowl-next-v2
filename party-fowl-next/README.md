# Party Fowl Next

Next.js 16 + React 19 + Tailwind 4 + TypeScript 5 rebuild of the Party Fowl experience. This workspace owns the App Router application that will eventually read from Payload, while the legacy static site at `../party-fowl` is preserved only as a visual reference.

## Quick start
1. Install the toolchain: Node 18.18+ via `corepack enable`, then `pnpm install` from this folder.
2. Run `pnpm dev`. pnpm automatically runs the `predev` hook (`scripts/preflight.mjs` + `pnpm verify:css`) before `next dev --hostname 127.0.0.1 -p 3000` starts.
3. Use `pnpm build` to verify production bundles and `pnpm lint` before merging.
4. When caches misbehave, try `pnpm dev:clean` (runs `pnpm clean` + `pnpm dev`) or reboot the dev server via `pnpm dev:webpack`.

## Asset guardrails & scripts
- `public/assets/home/` holds modern hero/catering/news imagery plus the textured background layers used by `BlueBackgroundZone`. Keep those files and folder names stable because sections reference them directly.
- `public/assets/legacy/` keeps the fonts, hero movies, and fallback textures that the components still expect (`src/app/layout.tsx` points to these fonts via `next/font/local`). Do not rename these files without updating the layout + `scripts/preflight.mjs`.
- `public/assets/icons/` stores the SVG icons used by the reels and footer socials.
- `scripts/preflight.mjs` validates Node/pnpm/Next and every `criticalAssetPaths` entry before `pnpm dev` runs; update it whenever you touch critical media. `scripts/verify-css-imports.mjs` ensures `src/styles/tokens.css` is still imported somewhere. `scripts/clean-next-cache.mjs` is wired to `pnpm clean`.

## Routes & where to edit content
`docs/PAYLOAD_FIELD_MAP.md` is the single source of truth for the data contracts that each route currently consumes. Keep it in sync whenever you change the mock shape or the eventual Payload schema.

### `/` (Home)
- `src/app/page.tsx` props `homeData` (type `HomeData`) from `src/content/home.mock.ts` into `src/components/home/HomePage.tsx`.
- `HomePage` layers `HeroCarousel`, `BlueBackgroundZone`, `SocialReels`, `MenuCarousel`, `CateringCTA`, `LatestFeed`, `BrandStripCTA`, `ContactSection`, and the legacy mobile dock while honoring the neon texture via `BlueBackgroundZone` + `pageZoneClasses`.
- Update the data shape near the top of `home.mock.ts` and the sections under `src/sections/*` when you change copy, imagery, or background assignments.

### `/menu`
- Route in `src/app/menu/page.tsx` renders `MenuPageClient` (`src/components/menu/MenuPage.client.tsx`), which consumes `menuData` from `src/content/menu.mock.ts`.
- Sections live under `src/sections/MenuPage/` (hero, sticky nav, items grid, media panel, CTA strip) and rely on the `MenuPageData` types in `src/types/menu-page.ts`.
- Keep the sticky nav accents, grid filters, and CTA strip textures consistent with the homepage by reusing `BlueBackgroundZone` + `pageZoneClasses` where the code already does.

### `/catering`
- `src/app/catering/page.tsx` renders `CateringPage` inside `BlueBackgroundZone` + `pageZoneClasses` and passes `cateringPageData` from `src/lib/catering/catering.mock.ts`.
- `src/sections/CateringPage/*` owns each block (hero, sticky tabs, package grid, pickup/private-event storytelling, `BookPartyForm`). Update the mocks and the sections in lockstep when you adjust tab anchors or CTA copy.

### `/news`
- Client route `src/app/news/page.tsx` keeps `use client` at the top, uses `useState` for `activeCategory`, and renders the hero, category pills, filtered grid, and CTA via `src/sections/NewsPage/*` inside `BlueBackgroundZone`.
- Data comes from `src/lib/news/news.mock.ts` (`NewsPageData`) so update that file when you touch categories, cards, or CTA text.

### `/rewards`
- `src/app/rewards/page.tsx` wraps `RewardsHeroIntro`, `MemberPerks`, `HowItWorks`, `RewardsGallery`, and `RewardsCTAStrip` (all under `src/sections/RewardsPage/`) inside `BlueBackgroundZone`.
- Data lives in `src/lib/rewards/rewards.mock.ts` (`RewardsPageData`). Keep the perks + gallery items aligned with the mock shape so the components stay predictable.

### `/about`
- `src/app/about/page.tsx` renders `AboutPage` (`src/sections/AboutPage/AboutPage.tsx`) with `aboutPageData` from `src/lib/about/about.mock.ts` (`AboutPageData`). The route rerenders nine neon sections inside `BlueBackgroundZone` and passes `pageZoneClasses` along the wrapper.
- Update the mock, section props, and the field map when you change story highlights, the spice scale, gallery, or CTA strip so payload wiring can follow smoothly.

### `/locations` & `/locations/[slug]`
- `/locations` renders `LocationsPage` from `src/sections/LocationsPage/index.tsx` with `locationsPageData` from `src/lib/locations/locations.mock.ts` (`LocationsPageData`). The page lives inside `BlueBackgroundZone` and the locating grid toggles filters + geolocation helpers.
- `/locations/[slug]` uses `LocationDetailsHero`, `LocationDetailsStickyNav`, info/menu/about/gallery sections, and `LocationDetailsCTAStrip` from `src/sections/LocationDetailsPage/` while pairing `locationDetailsPageData` (same mock file) with the `locations` list.
- Keep the slug list, hours, and CTA data in sync with the mocked `locations` + `locationDetailsPageData` objects so each detail route has the expected anchors and CTA buttons. The `/visit` alias still points to `/locations` via `src/app/visit/page.tsx`.

## Data flow & conventions
1. Each `src/app/*/page.tsx` file imports a mock (`src/content` for `/` and `/menu`, `src/lib` for the other routes) and hands it to a shells component in `src/components` or `src/sections`.
2. Shared helpers (`BlueBackgroundZone`, `Container`, `pageZoneClasses`, and the UI atoms in `src/components/ui`) keep backgrounds, widths, and buttons consistent.
3. Every visible block lives inside `src/sections/<PageName>/` and can bring its own CSS module (Tailwind + CSS module mix). Keep assets scoped there so styling stays co-located.
4. If a section uses hooks, it must declare `'use client'` so React treats it as a client component.
5. When data moves to Payload, swap the mock import with the live fetch while keeping the same prop shape. Update `docs/PAYLOAD_FIELD_MAP.md`, the relevant mock, and any section props before shipping.

## Payload integration
- `payload/payload.config.ts` wires the collections (`Homepage`, `Menu`, `Location`, `Post`, `Global`) and seeds `admin@partyfowl.com / password`. Access the admin UI at `/admin` once the dev server is running.
- `payload/collections` currently describe the future schema; extend the collections and their `fields` to match the shapes documented in `docs/PAYLOAD_FIELD_MAP.md` whenever you wire live content.
- `docs/PAYLOAD_FIELD_MAP.md` is the canonical map for every route: payload fields, mock fields, and the responsible sections. Update it first so the team knows which contract the CMS must expose before swapping the mock import.
