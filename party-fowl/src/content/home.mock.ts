import type { CTA } from "@/types/cta";
import type { MediaItem } from "@/types/media";

export type HomeHeroSlide = {
  title: string;
  strapline: string;
  image: MediaItem;
};

export type HomeReel = {
  title: string;
  tag: string;
};

export type HomeHighlight = {
  name: string;
  description: string;
};

export type HomePromotion = {
  headline: string;
  body: string;
  cta: CTA;
};

export type HomeNewsUpdate = {
  title: string;
  summary: string;
  date: string;
};

export type HomeContact = {
  email: string;
  phone: string;
  hours: string[];
};

export type HomeData = {
  heroSlides: HomeHeroSlide[];
  reels: HomeReel[];
  menuHighlights: HomeHighlight[];
  cateringPromo: HomePromotion;
  newsUpdates: HomeNewsUpdate[];
  mainCTA: CTA;
  footerCTA: CTA;
  contact: HomeContact;
};

export const homeData: HomeData = {
  heroSlides: [
    {
      title: "Smokehouse Classics",
      strapline: "Crispy wings, stacks of fries, and endless flavor.",
      image: { url: "/images/home-hero-1.jpg", alt: "A plate of wings" },
    },
    {
      title: "Hand-Tossed Moments",
      strapline: "Share the table with bold sauces and vibrant vibes.",
      image: { url: "/images/home-hero-2.jpg", alt: "Vibrant table setting" },
    },
  ],
  reels: [
    { title: "Late Night Beats", tag: "Events" },
    { title: "Chef Rolls", tag: "Kitchen" },
    { title: "Saucy Moments", tag: "Menu" },
  ],
  menuHighlights: [
    {
      name: "Party Bucket",
      description: "12 wings, two sauces, a side of our signature fries.",
    },
    {
      name: "Nashville Stack",
      description: "Hot honey drizzled over stacked buttermilk bites.",
    },
    {
      name: "Fowl Fries",
      description: "Loaded fries, pickled veggies, and fresh herbs.",
    },
  ],
  cateringPromo: {
    headline: "Elevate your next event",
    body: "Bring Party Fowl to your office lunch, block party, or private celebration with curated catering packages.",
    cta: { label: "Plan Catering", href: "/catering" },
  },
  newsUpdates: [
    {
      title: "New rooftop patio open now",
      summary: "Fresh air, skyline views, and craft cocktails to toast the season.",
      date: "February 10, 2025",
    },
    {
      title: "Menu refresh lands this month",
      summary: "Limited-time sauces, sleek sides, and shareable trays.",
      date: "March 01, 2025",
    },
  ],
  mainCTA: { label: "Order Now", href: "/order-now" },
  footerCTA: { label: "Sign up for the Fowl Report", href: "/news" },
  contact: {
    email: "hello@partyfowl.com",
    phone: "(555) 123-4567",
    hours: ["Mon–Thu 11a–11p", "Fri–Sat 11a–1a", "Sun 11a–10p"],
  },
};
