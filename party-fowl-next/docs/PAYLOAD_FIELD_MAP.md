# Payload Field Map

This document describes the mock contracts that every active route consumes today so Payload wiring can swap them without layout regressions. Update this file before you change a mock, a section prop, or the shape of a collection/setting.

## General flow
1. Each `src/app/*/page.tsx` imports mock data and hands it to a page-level component (`HomePage`, `MenuPageClient`, `CateringPage`, `LocationsPage`, etc.).
2. The page components live in `src/components` or `src/sections` and render the visible sections inside `BlueBackgroundZone`, `pageZoneClasses`, and the shared UI atoms.
3. Change the mock before you swap in live data. Keep the props and assets the same so the DOM, animations, and styles remain predictable.

## `/` (Home)
- **Data file:** `src/content/home.mock.ts`
- **Type:** `HomeData` (same file)
- **Sections:** hero carousel (slide 1), `BlueBackgroundZone` slides 2‑5, CTA strip, contact footer, legacy mobile dock.
- **Fields to port into Payload**
  - `hero.slides[]` (`HomeHeroSlide`): `id`, `headlineLines[]`, `subcopyLines[]`, `media` (`type`, `src`, optional `poster`, `alt`), optional `primaryCta`/`secondaryCta` (CTA with `label`, `href`, `variant`).
  - `slide02`: `headline`, `swipeHint`, `socials[]` (`label`, `iconName`, optional `accent`, `iconSrc`, `href`), `items[]` (`id`, `platform`, optional `title`, `caption`, `href`, `media` with video/poster data).
  - `reels[]` (`HomeReel`): `title`, `tag`, `href`, `thumb` (`src`, `alt`), `duration`, optional `label`.
  - `menuHighlights[]` (`HomeHighlight`): `name`, `description`, optional `category`, `tag`, `imageSrc`, `imageAlt`, optional `cta`.
  - `cateringPromo` (`HomeCateringPromo`): `eyebrow`, `title`, `body`, `features[]` (label + `iconKey`), `image` (`src`, `alt`), optional `videoSrc`, `ctaLabel`, `ctaHref`, optional `noteLine`.
  - `whatsHot` (`WhatsHotPayload`): `categories[]` (value/label + color tokens) and `items[]` (`title`, `excerpt`, `date`, `href`, `metaLabel`, `image`, `category`, `tags`, optional `ctaLabel`).
  - `celebrateCTA` (`HomeCelebrateCTA`): `headline`, optional `body`, `textureSrc`, `videoSrc`, `videoPoster`, `ctaPrimary`, `ctaSecondary` (CTAs with optional `iconSrc`).
  - `footer` (`HomeFooter`): `brandCopy`, `marquee`, `logoSrc`, `contact` (email, phone, hours), `socials[]`, `primaryLinks[]`, `secondaryLinks[]`, `newsletter` (headline, body, placeholder, `ctaLabel`, `actionHref`), `legalLine`, `legalLinks[]`, `textureSrc`.
  - `mainCTA` and `footerCTA` remain available for downstream CTA strips.

## `/menu`
- **Data file:** `src/content/menu.mock.ts`
- **Type:** `MenuPageData` (`src/types/menu-page.ts`)
- **Fields**
  - `hero`: `kicker`, `titleLines[]`, `subheadline`, optional `description`, `backgroundMedia[]` (`id`, `type`, `src`, `alt`, optional `poster`, `width`, `height`), `ctas[]` (label, href, optional `variant`).
  - `stickyNav`: scoped `pinnedLinks[]` (`label`, `slug`, optional `accent`) plus `categories[]` (`id`, `name`, `slug`, optional `description`, `accent`, `tag`, `order`).
  - `items[]` (`MenuItemDetail`): `id`, `name`, optional `description`, `price`, `categorySlugs[]`, optional `spicyLevel`, `dietaryTags[]`, `locationSpecific`, `locations[]`, optional `image` (`src`, `alt`, optional `width`, `height`).
  - `mediaPanel`: `title`, optional `body`, optional `accentLabel`, `image` (`src`, `alt`, optional dims).
  - `ctaStrip`: `headline`, optional `body`, `buttons[]` (label, href, optional `variant`).

## `/catering`
- **Data file:** `src/lib/catering/catering.mock.ts`
- **Type:** `CateringPageData`
- **Fields**
  - `hero`: `headline`, `tagline`, `backgroundMedia[]` (array of `MediaItem`), optional `accentStyle`, `ctas[]` (CTA objects with `label`, `href`, `variant`).
  - `tabs[]` (`CateringNavTab`): `label`, `anchorId`, `order` (controls the sticky nav anchors in `CateringStickyNav`).
  - `packages[]` (`CateringPackage`): `id`, `name`, `description`, `priceLabel`, `groupSize`, optional `image` (`MediaItem`), optional `tags[]`, optional `highlights[]`.
  - `pickupSection` & `privateEventSection` (`CateringMediaSection`): `headline`, `body`, `media[]` (`MediaItem[]`), `cta` (CTA object).
  - `form` (`CateringFormBlock`): optional `eyebrow`, `headline`, `body`, `fields[]` (`label`, `name`, `type`, `placeholder`, `required`, optional `options`, `fullWidth`), `submitCTA`, optional `note`.

## `/news`
- **Data file:** `src/lib/news/news.mock.ts`
- **Type:** `NewsPageData`
- **Fields**
  - `hero`: optional `kicker`, `headline`, optional `titleLines[]`, optional `subheadline`, optional `description`, optional `backgroundMedia[]` (`MediaItem`), optional `ctas[]` (CTA).
  - `categories[]` (`NewsCategory`): `id`, `label`, `slug`, `accent`, `order` (used to build the sticky pills).
  - `items[]` (`NewsItem`): `id`, `slug`, `title`, `excerpt`, `categorySlug`, optional `date`, optional `image` (`url`, `alt`), optional `featured` (used by the grid). The filter uses `categorySlug` + `slug` so keep those stable.
  - `ctaStrip`: `headline`, optional `description`, `buttons[]` (CTA fields).
  - Bonus structures (`EventsHighlight`, `EventsPulseUpdate`) exist for future editorial use; keep them up to date if the newsroom expands.

## `/rewards`
- **Data file:** `src/lib/rewards/rewards.mock.ts`
- **Type:** `RewardsPageData`
- **Fields**
  - `hero`: `kicker`, `headline`, `subheadline`, `description`, `backgroundMedia[]` (id, url, alt, optional label), `ctas[]` (CTA objects).
  - `memberPerks`: `title`, `description`, `perks[]` (`id`, `title`, `description`, `icon`, optional `highlight`).
  - `howItWorks`: `headline`, `lead`, `steps[]` (`order`, `title`, `description`, `icon`).
  - `gallery`: `headline`, `description`, `images[]` (`id`, `src`, `alt`, optional `caption`).
  - `ctaStrip`: `headline`, `description`, `cta` (CTA with `label`, `href`, optional `variant`).

## `/about`
- **Data file:** `src/lib/about/about.mock.ts`
- **Type:** `AboutPageData`
- **Fields**
  - `hero`: optional `accentTag`, `headline`, `subhead`, `bannerMedia` (`src`, `alt`, `kind`).
  - `story`: `title`, `blurb`, `highlights[]` (`title`, `body`, `icon`).
  - `differentiators`: `title`, `items[]` (`title`, `body`, `icon`).
  - `hotChicken`: `title`, `body`, `spiceScale` (`levels[]` with `label`, `heat`, `note`, optional `defaultSelected`).
  - `vibe`: `title`, `body`, optional `bullets[]`, optional `textureNotes`.
  - `mascot`: `title`, `name`, `tagline`, `body`, optional `media` (`src`, `alt`).
  - `headed`: `title`, `body`, `teaser`, optional `mapTeaser`, `cta` (CTA).
  - `gallery`: `title`, `items[]` (`src`, `alt`, optional `caption`).
  - `ctaStrip`: `headline`, `buttons[]` (CTA fields).

## `/locations`
- **Data file:** `src/lib/locations/locations.mock.ts`
- **Type:** `LocationsPageData`
- **Fields**
  - `headline`, optional `headlineLines[]`, optional `subhead` (hero copy for the finder).
  - `filter`: `placeholderCity`, `placeholderZip`, `useMyLocationLabel`, `clearLabel` (passed to `LocationsFinder`).
  - `locations[]` (`Location`): `id`, `slug`, `name`, `address1`, optional `address2`, `city`, `state`, `zip`, optional `phone`, `lat`, `lng`, `hours[]` (`label`, `open`, `close`, optional `note`), `orderWebsiteUrl`, `doordashUrl`, optional `tags[]`, optional `featured`, optional `heroMedia` (`src`, `alt`, `kind`), optional `tagline` (used by `LocationCard`).

## `/locations/[slug]`
- **Data file:** same `locations.mock.ts`
- **Type:** `LocationDetailsPageData`
- **Fields**
  - `location`: one entry from the `locations[]` array (used by the hero and CTA buttons).
  - `hero`: `headline`, optional `subhead`, `primaryCtas[]` (CTAs for ordering + DoorDash with `label`, `href`, `kind`).
  - `stickyTabs[]`: `label`, `anchorId`, `order` (fed to `LocationDetailsStickyNav`).
  - `info`: `title`, `bullets[]` (`label`: Hours|Address|Phone|Notes, `value`), optional `mapTeaser` (`src`, `alt`).
  - `menuSpecials`: `title`, `items[]` (`title`, `body`, optional `tag`, optional `cta` with fixed `label` + `href`).
  - `about`: `title`, `body`, optional `media`, optional CTA (`label`, `href`).
  - `gallery`: `title`, `items[]` (`src`, `alt`, optional `caption`).
  - `ctaStrip`: `headline`, `buttons[]` (`label`: `Order Now` | `Book a Party`, `href`, `kind`).

## Payload reference
- `payload/payload.config.ts` wires the backend server to `Homepage`, `Menu`, `Location`, `Post`, and `Global` collections plus the seeded admin user (`admin@partyfowl.com / password`).
- Extend the collection fields to match the shapes above before you switch the mock data to Payload. For example, populate `Homepage` with repeatable hero slides + CTA groups, `Menu` with sticky nav items + dish cards, `Location` with the location registry, `Post` with news items, and `Global` with footer/contact copy.
- Keep this document aligned with the `payload/collections` files. When you change a field name or add a new block, update the mock, the sections, and this map so the team can wire Payload without guesswork.
