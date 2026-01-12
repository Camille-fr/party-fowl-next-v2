export type MenuButtonVariant = "primary" | "secondary" | "ghost";

export interface MenuHeroMedia {
  id: string;
  type: "image" | "video";
  src: string;
  alt: string;
  poster?: string;
  width?: number;
  height?: number;
}

export interface MenuHeroCTA {
  label: string;
  href: string;
  variant?: MenuButtonVariant;
}

export interface MenuHeroSection {
  kicker?: string;
  titleLines: string[];
  subheadline: string;
  description?: string;
  backgroundMedia: MenuHeroMedia[];
  ctas: MenuHeroCTA[];
}

export interface MenuStickyNavLink {
  label: string;
  slug: string;
  accent?: string;
}

export interface MenuCategoryNavItem {
  id: string;
  name: string;
  slug: string;
  description?: string;
  accent?: string;
  tag?: string;
  order: number;
}

export interface MenuItemImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface MenuItemDetail {
  id: string;
  name: string;
  description?: string;
  price: string;
  categorySlugs: string[];
  spicyLevel?: string;
  dietaryTags?: string[];
  locationSpecific?: boolean;
  locations?: string[];
  image?: MenuItemImage;
}

export interface MenuMediaPanel {
  title: string;
  body?: string;
  accentLabel?: string;
  image: MenuItemImage;
}

export interface MenuCTAStripButton {
  label: string;
  href: string;
  variant?: MenuButtonVariant;
}

export interface MenuCTAStrip {
  headline: string;
  body?: string;
  buttons: MenuCTAStripButton[];
}

export interface MenuPageData {
  hero: MenuHeroSection;
  stickyNav: {
    pinnedLinks: MenuStickyNavLink[];
    categories: MenuCategoryNavItem[];
  };
  items: MenuItemDetail[];
  mediaPanel: MenuMediaPanel;
  ctaStrip: MenuCTAStrip;
}
