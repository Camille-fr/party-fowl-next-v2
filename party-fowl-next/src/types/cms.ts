import type { MediaItem } from "@/types/media";

export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: string;
  category: string;
  tags?: string[];
  image?: MediaItem;
}

export interface MenuCategory {
  id: string;
  name: string;
  description?: string;
  items: MenuItem[];
}

export interface LocationNavLink {
  label: string;
  href: string;
}

export interface LocationMenuFeature {
  id: string;
  label?: string;
  title: string;
  description: string;
  detail?: string;
  ctaLabel?: string;
  ctaHref?: string;
  image?: MediaItem;
}

export interface LocationSpecial {
  id: string;
  title: string;
  description: string;
  detail?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface LocationClosingCta {
  eyebrow?: string;
  headline: string;
  subhead: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export interface LocationEntry {
  id: string;
  name: string;
  slug: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone?: string;
  hours: string[];
  heroImage?: MediaItem;
  description?: string;
  tagline?: string;
  vibe?: string;
  navLinks?: LocationNavLink[];
  infoHighlights?: string[];
  menuHighlights?: LocationMenuFeature[];
  specials?: LocationSpecial[];
  gallery?: MediaItem[];
  closingCta?: LocationClosingCta;
}

export interface PostEntry {
  id: string;
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  image?: MediaItem;
  content: string;
}

export interface CTASection {
  headline: string;
  subhead?: string;
  cta: string;
}
