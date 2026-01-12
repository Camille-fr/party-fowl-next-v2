import type { CTA } from "@/types/cta";

export type MenuHeroMedia = {
  id: string;
  type: "image" | "video";
  src: string;
  alt: string;
  poster?: string;
};

export type MenuHeroSection = {
  kicker?: string;
  title: string;
  subheadline: string;
  description?: string;
  backgroundMedia: MenuHeroMedia[];
  ctas: CTA[];
};

export type MenuCategoryNavItem = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  accent: string;
  order: number;
};

export type MenuStickyNavLink = {
  label: string;
  slug: string;
  accent?: string;
};

export type MenuStickyNav = {
  categories: MenuCategoryNavItem[];
  pinnedLinks: MenuStickyNavLink[];
};

export type MenuItemDetail = {
  id: string;
  name: string;
  description?: string;
  price: string;
  categorySlugs: string[];
  spicyLevel?: "mild" | "medium" | "hot" | "fire";
  dietaryTags?: string[];
  locationSpecific?: boolean;
  locations?: string[];
  image?: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
};

export type MenuCTAStrip = {
  headline: string;
  body?: string;
  buttons: CTA[];
};

export type MenuPageData = {
  hero: MenuHeroSection;
  stickyNav: MenuStickyNav;
  items: MenuItemDetail[];
  ctaStrip: MenuCTAStrip;
};
