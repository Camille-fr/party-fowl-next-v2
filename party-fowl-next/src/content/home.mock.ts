import type { CTA } from "@/types/cta";
import { routes } from "@/lib/routes";

export type HomeHeroMedia = {
  type: "image" | "video";
  src: string;
  poster?: string;
  alt?: string;
};

export type HomeHeroSlide = {
  id: string;
  headlineLines: string[];
  subcopyLines: string[];
  media: HomeHeroMedia;
  primaryCta?: CTA;
  secondaryCta?: CTA;
};

export type HomeSlide02ReelMediaPoster = {
  src?: string | null;
  alt?: string | null;
};

export type HomeSlide02ReelMedia = {
  videoUrl?: string | null;
  poster?: HomeSlide02ReelMediaPoster | null;
};

export type HomeSlide02Reel = {
  id: string;
  platform: "instagram" | "facebook" | "x";
  title?: string | null;
  caption?: string | null;
  href?: string | null;
  media?: HomeSlide02ReelMedia | null;
};

export type HomeSlide02Social = {
  label: string;
  iconName: "instagram" | "facebook" | "x";
  iconSrc?: string;
  accent?: "hot" | "teal";
  href?: string;
};

export type HomeSlide02 = {
  headline: string;
  swipeHint: string;
  socials: HomeSlide02Social[];
  items: HomeSlide02Reel[];
};

export type HomeReel = {
  title: string;
  tag: string;
  href: string;
  thumb: {
    src: string;
    alt: string;
  };
  duration: string;
  label?: string;
};

export type HomeHighlight = {
  name: string;
  description: string;
  category?: string;
  imageSrc?: string;
  imageAlt?: string;
  tag?: string;
  cta?: CTA;
};

const slide03ImageBase = "/assets/home/slide-03/official_Food_images";

export type HomeCateringFeatureKey = "trays" | "rooms" | "custom";

export type HomeCateringFeature = {
  label: string;
  iconKey: HomeCateringFeatureKey;
};

export type HomeCateringPromo = {
  eyebrow: string;
  title: string;
  body: string;
  image: {
    src: string;
    alt: string;
  };
  videoSrc?: string;
  ctaLabel: string;
  ctaHref: string;
  noteLine?: string;
  features: HomeCateringFeature[];
};

export type HomeNewsUpdate = {
  title: string;
  excerpt: string;
  date: string;
  href: string;
  tags: string[];
  metaLabel: string;
  image: {
    src: string;
    alt: string;
  };
  category?: string | string[];
  ctaLabel?: string;
};

export type WhatsHotCategory = {
  value: string;
  label: string;
  backgroundColor: string;
  borderColor: string;
  textColor: string;
  glowColor: string;
  haloColor: string;
};

export type WhatsHotPayload = {
  categories: WhatsHotCategory[];
  items: HomeNewsUpdate[];
};

export type HomeContact = {
  email: string;
  phone: string;
  hours: string[];
};

export type HomeFooterLink = {
  label: string;
  href: string;
};

export type HomeFooterSocial = {
  label: string;
  href: string;
  iconName: "instagram" | "facebook" | "x";
  iconSrc?: string;
};

export type HomeFooterNewsletter = {
  headline: string;
  body: string;
  placeholder: string;
  ctaLabel: string;
  actionHref: string;
};

export type HomeFooterContact = {
  email: string;
  phone: string;
  addressLines: string[];
  hours: string[];
};

export type HomeFooter = {
  brandCopy: string;
  marquee: string;
  logoSrc: string;
  contact: HomeFooterContact;
  socials: HomeFooterSocial[];
  primaryLinks: HomeFooterLink[];
  secondaryLinks: HomeFooterLink[];
  newsletter: HomeFooterNewsletter;
  legalLine: string;
  legalLinks: HomeFooterLink[];
  textureSrc: string;
};

export type RewardPerk = {
  title: string;
  description: string;
  iconSrc: string;
  statValue?: string;
};

export type RewardsMedia = {
  type: "image" | "video";
  src: string;
  alt: string;
  poster?: string;
};

export type RewardsSpotlight = {
  eyebrow?: string;
  headline: string | string[];
  tagline?: string;
  body: string;
  supportText?: string;
  perks: RewardPerk[];
  primaryCta: CTA;
  secondaryCta?: CTA;
  media: RewardsMedia;
};

export type HomeCelebrateCTAButton = CTA & {
  iconSrc?: string;
};

export type HomeCelebrateCTA = {
  headline: string;
  body?: string;
  textureSrc?: string;
  videoSrc?: string;
  videoPoster?: string;
  ctaPrimary: HomeCelebrateCTAButton;
  ctaSecondary: HomeCelebrateCTAButton;
};

export type HomeData = {
  hero: {
    slides: HomeHeroSlide[];
  };
  slide02: HomeSlide02;
  reels: HomeReel[];
  menuHighlights: HomeHighlight[];
  cateringPromo: HomeCateringPromo;
  newsUpdates: HomeNewsUpdate[];
  whatsHot: WhatsHotPayload;
  celebrateCTA: HomeCelebrateCTA;
  mainCTA: CTA;
  footerCTA: CTA;
  footer: HomeFooter;
};

const LATEST_WHATS_HOT_CATEGORIES: WhatsHotCategory[] = [
  {
    value: "all",
    label: "All",
    backgroundColor: "#ffffff",
    borderColor: "rgba(255, 255, 255, 0.85)",
    textColor: "#03060b",
    glowColor: "rgba(0, 0, 0, 0.25)",
    haloColor: "rgba(255, 255, 255, 0.25)",
  },
  {
    value: "events",
    label: "Events",
    backgroundColor: "#ff1f2b",
    borderColor: "rgba(255, 31, 43, 0.9)",
    textColor: "#130a0f",
    glowColor: "rgba(255, 31, 43, 0.35)",
    haloColor: "rgba(255, 31, 43, 0.25)",
  },
  {
    value: "give-use",
    label: "Give & Use",
    backgroundColor: "#7dc3b8",
    borderColor: "rgba(125, 195, 184, 0.95)",
    textColor: "#0f1a16",
    glowColor: "rgba(125, 195, 184, 0.35)",
    haloColor: "rgba(125, 195, 184, 0.25)",
  },
  {
    value: "new",
    label: "New",
    backgroundColor: "#f0d07a",
    borderColor: "rgba(240, 208, 122, 0.9)",
    textColor: "#2c1c05",
    glowColor: "rgba(240, 208, 122, 0.35)",
    haloColor: "rgba(240, 208, 122, 0.25)",
  },
];

const LATEST_NEWS_UPDATES: HomeNewsUpdate[] = [
  {
    title: "Pre-Party Dine-In - Vanderbilt @ Aertson",
    excerpt:
      "Party Fowl invites guests to preview the new Vanderbilt location with a free dine-in meal and a sneak-peek at the bar. Boozy slushies and NASHVILLE HOT CHICKEN vibes (drinks available for purchase).",
    date: "April 05, 2026",
    href: `${routes.news}#pre-party-dine-in`,
    tags: ["event", "new"],
    category: ["events", "new"],
    metaLabel: "Limited Preview",
    image: {
      src: "/assets/home/slide-05/pre-party-dine-in.png",
      alt: "Friends sharing NASHVILLE HOT CHICKEN at a Party Fowl preview event",
    },
  },
  {
    title: "Pre-Party To-Go - Vanderbilt @ Aertson",
    excerpt:
      "Complimentary NASHVILLE HOT CHICKEN meals packed to enjoy at home. Reserve your pickup by calling (615) 610-0750.",
    date: "April 08, 2026",
    href: "tel:16156100750",
    tags: ["event", "new"],
    category: ["events", "new"],
    metaLabel: "Reserve Ahead",
    image: {
      src: "/assets/home/slide-05/pre-party-to-go.png",
      alt: "Crispy NASHVILLE HOT CHICKEN tenders packed for takeout",
    },
  },
  {
    title: "Happy Hour - All Day, Every Day",
    excerpt:
      "Running now through the end of the year: $2 domestic light beers, $3 single wells, $4 house wines and $5 house margaritas. All day, every day.",
    date: "March 18, 2026",
    href: `${routes.news}#happy-hour`,
    tags: ["deal"],
    category: "give-use",
    metaLabel: "Happening Now",
    image: {
      src: "/assets/home/slide-05/happy-hour.png",
      alt: "Cocktails lined up on the Party Fowl bar",
    },
  },
  {
    title: "Cheap Chick Monday & Kids Eat Free",
    excerpt:
      "Mondays (5 pm - close): $2 domestic drafts and an $8 two-tender basket. Kids eat free with the purchase of an adult entrée - a perfect family night.",
    date: "March 02, 2026",
    href: `${routes.news}#cheap-chick`,
    tags: ["deal"],
    category: "give-use",
    metaLabel: "Mondays",
    image: {
      src: "/assets/home/slide-05/cheap-chick-monday.png",
      alt: "Child smiling while eating NASHVILLE HOT CHICKEN at Party Fowl",
    },
  },
  {
    title: "Local Love / College Night - Wednesdays",
    excerpt:
      "Wednesdays (5 pm - close): $4 shotskis, $5 burgers and $6 boozy slushies. Rep your school colours and bring the zero-chill energy.",
    date: "February 19, 2026",
    href: `${routes.news}#local-love-college-night`,
    tags: ["event", "deal"],
    category: ["events", "give-use"],
    metaLabel: "Wednesdays",
    image: {
      src: "/assets/home/slide-05/local-love-college-night.png",
      alt: "Friends toasting drinks and smiling",
    },
  },
  {
    title: "Give Back Nights - Community Feed",
    excerpt:
      "Join our kitchen crew every Thursday as we cook community meals, donate proceeds, and rally local artists for late-night generosity.",
    date: "February 12, 2026",
    href: `${routes.news}#give-back-nights`,
    tags: ["give", "new"],
    category: ["give-use", "new"],
    metaLabel: "Thursdays",
    image: {
      src: "/assets/home/slide-05/give-back-community-feed.png",
      alt: "Volunteers sharing hot food from the kitchen",
    },
  },
];

const LATEST_WHATS_HOT_PAYLOAD: WhatsHotPayload = {
  categories: LATEST_WHATS_HOT_CATEGORIES,
  items: LATEST_NEWS_UPDATES,
};

const SLIDE_02_SOCIALS: HomeSlide02Social[] = [
  {
    label: "Instagram",
    iconName: "instagram",
    accent: "teal",
    href: "https://www.instagram.com/partyfowl/",
  },
  {
    label: "Facebook",
    iconName: "facebook",
    accent: "hot",
    href: "https://www.facebook.com/partyfowl/",
  },
  {
    label: "X",
    iconName: "x",
    accent: "teal",
    iconSrc: "/assets/legacy/slide-02/x.png",
    href: "https://x.com/partyfowl/",
  },
];

const SLIDE_02_REELS: HomeSlide02Reel[] = [
  {
    id: "insta1",
    platform: "facebook",
    title: "Late night beats and neon energy",
    caption: "Late night beats and neon energy",
    href: "https://www.facebook.com/partyfowl/",
    media: {
      videoUrl: "/assets/legacy/slide-02/insta1.mov",
      poster: {
        src: "/assets/legacy/slide-02/insta1.png",
        alt: "Late night beats and neon energy",
      },
    },
  },
  {
    id: "insta2",
    platform: "instagram",
    title: "Chef rolling Nashville hot chicken",
    caption: "Chef rolling Nashville hot chicken",
    href: "https://www.instagram.com/partyfowl/",
    media: {
      videoUrl: "/assets/legacy/slide-02/insta2.mov",
      poster: {
        src: "/assets/legacy/slide-02/insta2.png",
        alt: "Chef rolling Nashville hot chicken",
      },
    },
  },
  {
    id: "insta3",
    platform: "instagram",
    title: "Cocktails and saucy glaze shots",
    caption: "Cocktails and saucy glaze shots",
    href: "https://www.instagram.com/partyfowl/",
    media: {
      videoUrl: "/assets/legacy/slide-02/insta3.mov",
      poster: {
        src: "/assets/legacy/slide-02/insta3.png",
        alt: "Cocktails and saucy glaze shots",
      },
    },
  },
  {
    id: "insta4",
    platform: "facebook",
    title: "Crowd of friends vibing in the dark",
    caption: "Crowd of friends vibing in the dark",
    href: "https://www.facebook.com/partyfowl/",
    media: {
      videoUrl: "/assets/legacy/slide-02/insta4.mov",
      poster: {
        src: "/assets/legacy/slide-02/insta4.png",
        alt: "Crowd of friends vibing in the dark",
      },
    },
  },
];

export const homeData: HomeData = {
  hero: {
    slides: [
      {
        id: "home-01-above-fold",
        headlineLines: ["NASHVILLE HOT CHICKEN.", "BOOZY SLUSHIES.", "ZERO CHILL."],
        subcopyLines: [
          "Known for its legendary NASHVILLE HOT CHICKEN and late-night party energy.",
          "Party Fowl is where groups come to eat, drink, and push their limits together.",
        ],
        media: {
          type: "video",
          src: "/assets/legacy/slide-01/herov2.mp4",
          poster: "/assets/legacy/slide-01/background.png",
          alt: "Atmospheric coop interior with the hero video playing",
        },
      },
    ],
  },
  slide02: {
    headline: "WHAT'S NEW",
    swipeHint: "Swipe to see more",
    socials: SLIDE_02_SOCIALS,
    items: SLIDE_02_REELS,
  },
  reels: [
    {
      title: "Late Night Beats",
      tag: "Events",
      href: "/events#late-night-beats",
      thumb: {
        src: "/assets/legacy/slide-05/reel-late-night-beats.png",
        alt: "DJ spinning vinyl under neon lights as guests dance",
      },
      duration: "0:38",
      label: "Fresh drop",
    },
    {
      title: "Chef Rolls",
      tag: "Kitchen",
      href: "/kitchen#chef-rolls",
      thumb: {
        src: "/assets/legacy/slide-05/reel-chef-rolls.png",
        alt: "Chef stacking Nashville hot chicken with a neon-lit backdrop",
      },
      duration: "0:26",
      label: "From the kitchen",
    },
    {
      title: "Saucy Moments",
      tag: "Menu",
      href: "/menu#saucy-moments",
      thumb: {
        src: "/assets/legacy/slide-05/reel-saucy-moments.png",
        alt: "Glazed chicken and cocktails bathed in magenta lighting",
      },
      duration: "0:42",
      label: "Glaze therapy",
    },
    {
      title: "Community Vibes",
      tag: "Community",
      href: "/community#community-feed",
      thumb: {
        src: "/assets/legacy/slide-05/reel-community-vibes.png",
        alt: "Friends cheering with drinks beneath neon colors",
      },
      duration: "0:35",
      label: "Local crew",
    },
  ],
  menuHighlights: [
    {
      name: "Brunch",
      description: "Late-morning legends stacked with bold spice and brunch energy.",
      category: "brunch",
      tag: "Brunch",
      imageSrc: `${slide03ImageBase}/brunch/nacho-ordinary-breakfast-nachos.jpg`,
      imageAlt: "Brunch spread with bold nachos and toppings",
    },
    {
      name: "For the Table",
      description: "Shareable plates loaded with punchy dips for every table.",
      category: "for-the-table",
      tag: "For the Table",
      imageSrc: `${slide03ImageBase}/for-the-table/chips-queso.jpg`,
      imageAlt: "Chips and queso ready for sharing",
    },
    {
      name: "Soups & Salads",
      description: "Crisp greens and smoky bowls finished with tangy heat.",
      category: "soups-salads",
      tag: "Soups & Salads",
      imageSrc: `${slide03ImageBase}/soups-salads/hot-chick-caesar-salad.jpg`,
      imageAlt: "Caesar salad topped with hot chicken bites",
    },
    {
      name: "Nashville Hot Chicken",
      description: "Signature Nashville-level spice layered over perfectly fried chicken.",
      category: "hot-chicken",
      tag: "Hot Chicken",
      imageSrc: `${slide03ImageBase}/nashville-hot-chicken/half-bird-fried.jpg`,
      imageAlt: "Half bird of fried Nashville hot chicken",
    },
    {
      name: "Not Hot Chicken & Handhelds",
      description: "Juicy burgers, wraps, and handhelds delivering comfort without the burn.",
      category: "handhelds",
      tag: "Handhelds",
      imageSrc: `${slide03ImageBase}/handhelds/cowboy-burger.jpg`,
      imageAlt: "Cowboy burger stacked with cheese",
    },
    {
      name: "Sides",
      description: "Crisp sides and creamy dips that elevate every order.",
      category: "sides",
      tag: "Sides",
      imageSrc: `${slide03ImageBase}/sides/fried-cheese-curds.jpg`,
      imageAlt: "Fried cheese curds with dipping sauce",
    },
    {
      name: "Tasty Treats",
      description: "Sweet endings with sugar-dusted beignets and neon glow.",
      category: "tasty-treats",
      tag: "Desserts",
      imageSrc: `${slide03ImageBase}/tasty-treats/hot-chicken-beignets.jpg`,
      imageAlt: "Neon-lit beignets dusted with sugar",
    },
  ],
  cateringPromo: {
    eyebrow: "CATERING & EVENTS",
    title: "BRING THE PARTY TO YOU",
    body: "Party bookings and curated catering packages with NASHVILLE HOT CHICKEN spreads, boozy slushie bars & private spaces built for big nights.",
    image: {
      src: "/assets/home/slide-04/backgroundslide4.png",
      alt: "Catering trays and neon-lit interior",
    },
    videoSrc: "/assets/home/slide-04/04_catering.mp4",
    features: [
      {
        label: "Catering trays for game days, office events & celebrations",
        iconKey: "trays",
      },
      {
        label: "Private rooms from cozy dinners to 200-guest parties",
        iconKey: "rooms",
      },
      {
        label: "Custom menus, heat levels & drink setups for your crew",
        iconKey: "custom",
      },
    ],
    ctaLabel: "Explore Catering & Events",
    ctaHref: "/catering",
    noteLine: "From The Coop to intimate VIP rooms, your next party starts here.",
  },
  newsUpdates: LATEST_NEWS_UPDATES,
  whatsHot: LATEST_WHATS_HOT_PAYLOAD,
  celebrateCTA: {
    headline: "Don’t Wait — Celebrate!",
    body: "NASHVILLE HOT CHICKEN, boozy slushies & zero chill, served now or waiting at your nearest Party Fowl.",
    textureSrc: "/assets/home/slide-06/home-06-cta-bg.png",
    videoSrc: "/assets/home/slide-06/home_06_title.mp4",
    videoPoster: "/assets/home/slide-06/home-06-cta-bg.png",
    ctaPrimary: {
      label: "Order Now",
      href: "/order-now",
      iconSrc: "/assets/home/slide-06/order.png",
    },
    ctaSecondary: {
      label: "Find a Location",
      href: "/locations",
      iconSrc: "/assets/home/slide-06/location.png",
    },
  },
  mainCTA: { label: "Order Now", href: "/order-now" },
  footerCTA: { label: "Sign up for the Fowl Report", href: "/news" },
  footer: {
    brandCopy:
      "Legendary Nashville Hot Chicken, boozy slushies, and zero chill. Party Fowl is where groups come to eat, drink, and push their limits together.",
    marquee: "NASHVILLE HOT CHICKEN. BOZZY SLUSHIES. ZERO CHILL.",
    logoSrc: "/assets/legacy/slide-08/logo.png",
    contact: {
      email: "hello@partyfowl.com",
      phone: "(615) 610-0750",
      addressLines: [
        "1115 McGavock St, Nashville, TN 37203",
        "124 W Main St, Murfreesboro, TN 37130",
      ],
      hours: ["Mon–Thu 11a–11p", "Fri–Sat 11a–1a", "Sun 11a–10p"],
    },
    socials: [
      {
        label: "Instagram",
        href: "https://www.instagram.com/partyfowl/",
        iconName: "instagram",
      },
      {
        label: "Facebook",
        href: "https://www.facebook.com/partyfowl/",
        iconName: "facebook",
      },
      {
        label: "X",
        href: "https://x.com/partyfowl",
        iconName: "x",
        iconSrc: "/assets/legacy/slide-08/x.png",
      },
    ],
    primaryLinks: [
      { label: "Brunch", href: "/menu#brunch" },
      { label: "For the Table", href: "/menu#for-the-table" },
      { label: "Soups & Salads", href: "/menu#soups-salads" },
      { label: "Nashville Hot Chicken", href: "/menu#hot-chicken" },
      { label: "Not Hot Chicken & Handhelds", href: "/menu#handhelds" },
      { label: "Sides", href: "/menu#sides" },
      { label: "Tasty Treats", href: "/menu#desserts" },
    ],
    secondaryLinks: [
      { label: "Locations", href: "/locations" },
      { label: "Order Online", href: "/order-now" },
      { label: "Catering & Events", href: "/catering" },
      { label: "Rewards", href: "/rewards" },
      { label: "Gift Cards", href: "/gift-cards" },
    ],
    newsletter: {
      headline: "Stay in the flock",
      body: "By joining, you agree to receive Party Fowl updates.",
      placeholder: "Enter your email",
      ctaLabel: "Get Updates",
      actionHref: "/news",
    },
    legalLine: "(c) 2025 Party Fowl. All Rights Reserved.",
    legalLinks: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Accessibility", href: "/accessibility" },
    ],
    textureSrc: "/assets/legacy/slide-08/home-06-cta-bg.png",
  },
};
