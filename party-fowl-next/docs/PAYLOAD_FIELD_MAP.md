# Payload Field Map

This is the single canonical map of every mock contract that powers the active routes. Before wiring Payload, update the mock file, this map, and the consuming sections so the prop shapes, anchors, and CTAs stay identical.

## `/` (Home)
- **Mock file:** `party-fowl-next/src/content/home.mock.ts`
- **Exported type:** `HomeData`
- **Key fields:** hero slides (`HomeHeroSlide[]` with `id`, `headlineLines`, `subcopyLines`, `media`, optional `primaryCta`/`secondaryCta`), `slide02` (headline, swipe hint, `socials[]`, `items[]` with video/poster media), `reels[]`, `menuHighlights[]`, `cateringPromo` (eyebrow, title, body, `features[]`, media, CTA fields), `newsUpdates[]`, `whatsHot` (`categories[]` + `items[]`), `celebrateCTA` (headline, texture/video sources, CTA pairs), `mainCTA` + `footerCTA`, and `footer` (brand copy, marquee, logo, contact info, socials, primary/secondary links, newsletter block, legal line/links, texture).

## `/menu`
- **Mock file:** `party-fowl-next/src/content/menu.mock.ts`
- **Exported type:** `MenuPageData` (see `party-fowl-next/src/types/menu-page.ts`)
- **Key fields:** `hero` (kicker, titleLines, subheadline, description, `backgroundMedia[]` with `id`, `type`, `src`, `alt`, `width`, `height`, `ctas[]`), `stickyNav` (`pinnedLinks[]`, `categories[]` with slug/description/accent/order), `items[]` (`MenuItemDetail` entries with `id`, `name`, `price`, `categorySlugs`, optional `spicyLevel`, `dietaryTags`, `locations`, `image`), `mediaPanel` (title/body/accent) and `ctaStrip` (headline/body/buttons).

## `/catering`
- **Mock file:** `party-fowl-next/src/lib/catering/catering.mock.ts`
- **Exported type:** `CateringPageData`
- **Key fields:** `hero` (headline, tagline, `backgroundMedia`, `accentStyle`, CTAs), `tabs[]` (`label`, `anchorId`, `order`), `packages[]` (`id`, `name`, `description`, `priceLabel`, `groupSize`, optional media/tags/highlights), `pickupSection` & `privateEventSection` (headline, body, `media[]`, CTA), `form` (eyebrow/headline/body, `fields[]` with `label`, `name`, `type`, `required`, optional `options`/`fullWidth`, `submitCTA`, `note`).

## `/news`
- **Mock file:** `party-fowl-next/src/lib/news/news.mock.ts`
- **Exported type:** `NewsPageData`
- **Key fields:** `hero` (kicker, headline, titleLines, subheadline, description, optional `backgroundMedia[]`, `ctas[]`), `categories[]` (`id`, `slug`, `label`, `accent`, `order`), `items[]` (`id`, `slug`, `title`, `excerpt`, `categorySlug`, optional `date`, `image`, `featured`), `ctaStrip` (headline, description, `buttons[]`). Bonus exports `EventsHighlight[]` and `EventsPulseUpdate[]` describe future editorial blocks.

## `/rewards`
- **Mock file:** `party-fowl-next/src/lib/rewards/rewards.mock.ts`
- **Exported type:** `RewardsPageData`
- **Key fields:** `hero` (kicker, headline, subheadline, description, `backgroundMedia[]`, `ctas[]`), `memberPerks` (title, description, `perks[]` with highlight/flavor text), `howItWorks` (headline, lead, ordered `steps[]` with icon), `gallery` (headline, description, `images[]`), `ctaStrip` (headline, description, CTA).

## `/about`
- **Mock file:** `party-fowl-next/src/lib/about/about.mock.ts`
- **Exported type:** `AboutPageData`
- **Key fields:** `hero` (optional accent, headline, subhead, banner media), `story` (title, blurb, `highlights[]`), `differentiators` (title, `items[]`), `hotChicken` (title, body, `spiceScale` with levels/default), `vibe` (title, body, optional bullets/texture notes), `mascot` (title, name, tagline, body, optional media), `headed` (title, body, teaser, optional map media, CTA), `gallery` (title + image items), `ctaStrip` (headline + CTA buttons).

## `/locations`
- **Mock file:** `party-fowl-next/src/lib/locations/locations.mock.ts`
- **Exported type:** `LocationsPageData`
- **Key fields:** `headline`, optional `headlineLines`, `subhead`; `filter` copy for city/zip/search controls; `locations[]` (`Location` entries with `id`, `slug`, `name`, `address`, `city`, `state`, `zip`, `phone`, `lat`, `lng`, `hours[]`, `orderWebsiteUrl`, `doordashUrl`, optional `tags`, `featured`, `heroMedia`, `tagline`).

## `/locations/[slug]`
- **Mock file:** `party-fowl-next/src/lib/locations/locations.mock.ts` (`locationsPageData` + `locationDetailsPageData`)
- **Exported type:** `LocationDetailsPageData`
- **Key fields:** `location` (reuses the `Location` entry used on the finder page); `hero` (headline/subhead, `primaryCtas[]`), `stickyTabs[]` (label/anchor/order), `info` (title, `bullets[]` with Hours/Address/Phone/Notes, optional map teaser), `menuSpecials` (title, `items[]` with optional CTA), `about` (title, body, optional media/CTA), `gallery` (title + image list), `ctaStrip` (headline + buttons labeled “Order Now” or “Book a Party”). The `locationDetailsPageData` map overrides each slug’s hero/info/menu/about/gallery content while keeping the `Location` registry in sync.
