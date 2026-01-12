import { routes } from "@/lib/routes";
import type { CTA } from "@/types/cta";
import type { MediaItem } from "@/types/media";

export type AboutHero = {
  accentTag?: string;
  headline: string;
  subhead: string;
  bannerMedia: {
    src: string;
    alt: string;
    kind: string;
  };
};

export type StoryHighlight = {
  title: string;
  body: string;
  icon: string;
};

export type StorySection = {
  title: string;
  blurb: string;
  highlights: StoryHighlight[];
};

export type DifferentiatorItem = {
  title: string;
  body: string;
  icon: string;
};

export type DifferentiatorsSection = {
  title: string;
  items: DifferentiatorItem[];
};

export type SpiceLevel = {
  label: string;
  heat: number;
  note: string;
};

export type HotChickenSection = {
  title: string;
  body: string;
  spiceScale: {
    levels: SpiceLevel[];
    defaultSelected?: number;
  };
};

export type VibeSection = {
  title: string;
  body: string;
  bullets?: string[];
  textureNotes?: string;
};

export type MascotSection = {
  title: string;
  name: "Coop" | "Poot";
  tagline: string;
  body: string;
  media?: MediaItem;
};

export type HeadedSection = {
  title: string;
  body: string;
  teaser: string;
  mapTeaser?: MediaItem;
  cta: CTA;
};

export type GallerySection = {
  title: string;
  items: Array<{
    src: string;
    alt: string;
    caption?: string;
  }>;
};

export type AboutCTAStrip = {
  headline: string;
  buttons: CTA[];
};

export type AboutPageData = {
  hero: AboutHero;
  story: StorySection;
  differentiators: DifferentiatorsSection;
  hotChicken: HotChickenSection;
  vibe: VibeSection;
  mascot: MascotSection;
  headed: HeadedSection;
  gallery: GallerySection;
  ctaStrip: AboutCTAStrip;
};

export const aboutPageData: AboutPageData = {
  hero: {
    accentTag: "Flagship Brand Narrative",
    headline: "Neon rites, legendary heat — Party Fowl as a featured story",
    subhead:
      "This about page reads like a magazine profile; we let neon strokes underline each sentence instead of boxing it in so the brand statement breathes.",
    bannerMedia: {
      src: "/assets/home/slide-03/official_Food_images/nashville-hot-chicken/half-bird-fried.jpg",
      alt: "Editorial frame of a half bird lit by neon streaks",
      kind: "Cover story",
    },
  },
  story: {
    title: "The Party Fowl story",
    blurb:
      "We narrate Party Fowl like a feature dispatch — from 2014 basement pop-ups to the neon-residency nights that followed, every chapter is written with bold punctuation and a pulse that never softens.",
    highlights: [
      {
        title: "2014 — The neon debut",
        body: "Basement pop-ups, handcrafted spice, and a crew daring a heat-first manifesto that read like a love letter to Nashville.",
        icon: "spark",
      },
      {
        title: "Residencies in motion",
        body: "City-to-city takeovers sharpened the storytelling; the coop became a tour of curated playlists, layered textures, and shareable heat.",
        icon: "pulse",
      },
      {
        title: "Culture of neon discipline",
        body: "Sauces, pickles, and service choreography all orbit the same discipline: keep it tactile, keep it elevated, keep it respectful of the crunch.",
        icon: "flame",
      },
      {
        title: "Zero Chill creed",
        body: "Language stays confident, rhythms stay raw, and every night ends with the same headline: don't wait, celebrate.",
        icon: "zap",
      },
    ],
  },
  differentiators: {
    title: "Our differentiators",
    items: [
      {
        title: "Confident heat",
        body: "Precision technique, layered spice, and just enough shimmer so the heat feels like a spotlight instead of a gimmick.",
        icon: "flame",
      },
      {
        title: "Curated energy",
        body: "Rooms tuned to the same magazine palette — neon underlines, restrained glow, and playlists that push guests into the same confident rhythm.",
        icon: "music",
      },
      {
        title: "Adaptive celebration",
        body: "Three pillars remain: heat, vibe, and inclusion. Every visit restores the same promise, no matter how loud the room.",
        icon: "confetti",
      },
    ],
  },
  hotChicken: {
    title: "What is Nashville hot chicken?",
    body: "It's a sculpted heat object that sits on the page like slow-burning neon — vapor-thin skins, habanero-brushed spice, and a static scale that lets guests read the tone without tapping a single button.",
    spiceScale: {
      defaultSelected: 3,
      levels: [
        { label: "Soft Neon", heat: 1, note: "Sweet butter and glow" },
        { label: "Warm Underline", heat: 2, note: "Citrus-lit ember" },
        { label: "Midnight Feature", heat: 3, note: "Signature sauce carried by balance" },
        { label: "Blaze Column", heat: 4, note: "Smoke-laced flares" },
        { label: "Insane Finale", heat: 5, note: "Reserved for the fearless" },
      ],
    },
  },
  vibe: {
    title: "Our vibe — zero chill since day one",
    body:
      "Typography takes the lead while texture hums underneath; every line breathes editorial rhythm so the neon never becomes a frame.",
    bullets: [
      "Typefaces stack like magazine columns with generous letter-spacing",
      "Texture slides in as a dusty blue grit, letting the copy carry the energy",
      "Neon underlines draw attention, never cage the message",
      "Service phrases stay sharp, warm, and respectfully electric",
    ],
    textureNotes:
      "Imagine neon haze as a soft underline, dusty denim textures, and just enough blue grit so the background hums without shouting.",
  },
  mascot: {
    title: "Meet Coop",
    name: "Coop",
    tagline: "Rule #1 Don't Wait, Celebrate.",
    body: "Coop is the brand asset that stakes the room — not a cartoon figure but a neon sigil reminding every guest to lean into the heat and the celebration.",
    media: {
      url: "/assets/home/slide-05/local-love-college-night.png",
      alt: "Coop framed as a neon emblem beside a glowing window",
    },
  },
  headed: {
    title: "Where we're headed",
    body:
      "Flying to more college towns near you while keeping the same gritty glow, experimental menus, and venue-ready energy that made the original coop feel like a headline.",
    teaser: "Flying to more college towns near you.",
    mapTeaser: {
      url: "/assets/home/slide-06/location.png",
      alt: "Stylized pulsating map of future college towns",
    },
    cta: {
      label: "Find a Location",
      href: routes.locations,
      variant: "secondary",
    },
  },
  gallery: {
    title: "Photo gallery",
    items: [
      {
        src: "/assets/home/slide-03/official_Food_images/handhelds/triple-dog-dare-smashburger.jpg",
        alt: "Triple dog dare smashburger kissed by neon",
        caption: "Stacked neon energy",
      },
      {
        src: "/assets/home/slide-03/official_Food_images/handhelds/chimi-chick-dinner.jpg",
        alt: "Chimi chick dinner with bright garnishes",
        caption: "Late-night cravings",
      },
      {
        src: "/assets/home/slide-03/official_Food_images/brunch/nacho-ordinary-breakfast-nachos.jpg",
        alt: "Nacho ordinary brunch nachos with fresh jalapeños",
        caption: "Brunch glow",
      },
      {
        src: "/assets/home/slide-03/official_Food_images/for-the-table/chicken-quesadilla.jpg",
        alt: "Sliced chicken quesadilla with charred edges",
        caption: "Shareable fire",
      },
      {
        src: "/assets/home/slide-03/official_Food_images/for-the-table/chips-queso.jpg",
        alt: "Chips and queso dripping neon heat",
        caption: "Late-night snack",
      },
      {
        src: "/assets/home/slide-03/official_Food_images/sides/fried-cheese-curds.jpg",
        alt: "Fried cheese curds served with bright dipping sauce",
        caption: "Golden crunch",
      },
      {
        src: "/assets/home/slide-03/official_Food_images/soups-salads/hot-chick-caesar-salad.jpg",
        alt: "Hot chick Caesar salad crowned with spicy chicken",
      },
      {
        src: "/assets/home/slide-03/official_Food_images/nashville-hot-chicken/hot-chicken-poutine.jpg",
        alt: "Hot chicken poutine under neon lights",
      },
      {
        src: "/assets/home/slide-03/official_Food_images/tasty-treats/hot-chicken-beignets.jpg",
        alt: "Hot chicken beignets dusted in sugar",
        caption: "Sugary heat",
      },
      {
        src: "/assets/home/slide-03/official_Food_images/handhelds/cuban-sandwich.jpg",
        alt: "Cuban sandwich with grilled patties",
      },
    ],
  },
  ctaStrip: {
    headline: "Don't Wait — Celebrate Every Day.",
    buttons: [
      { label: "Order Now", href: routes.orderNow, variant: "primary" },
      { label: "Join Rewards", href: routes.rewards, variant: "ghost" },
    ],
  },
};
