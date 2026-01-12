import { routes } from "@/lib/routes";
import type { CTA } from "@/types/cta";
import type { MediaItem } from "@/types/media";

export type NewsHero = {
  kicker?: string;
  headline: string;
  titleLines?: string[];
  subheadline?: string;
  description?: string;
  backgroundMedia?: MediaItem[];
  ctas?: CTA[];
};

export type NewsCategory = {
  id: string;
  label: string;
  slug: string;
  accent: string;
  order: number;
};

export type NewsItem = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  categorySlug: string;
  date?: string;
  image?: {
    url: string;
    alt: string;
  };
  featured?: boolean;
};

export type NewsCTA = {
  headline: string;
  description?: string;
  buttons: CTA[];
};

export type NewsPageData = {
  hero: NewsHero;
  categories: NewsCategory[];
  items: NewsItem[];
  ctaStrip: NewsCTA;
};

export type EventsHighlight = {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  status: string;
  invite: string;
  tag: string;
  image: MediaItem;
};

export type EventsPulseUpdate = {
  id: string;
  when: string;
  headline: string;
  detail: string;
  vibe: string;
};

export const newsHero: NewsHero = {
  kicker: "Events Studio",
  headline: "Events & What’s Hot",
  titleLines: ["Events &", "What’s Hot", "Right Now"],
  subheadline:
    "Curated activations and press-worthy drops that keep the coop glowing long after last call.",
  description:
    "We choreograph neon nights, hush-hush tastings, and unexpected pours so every event feels cinematic.",
  backgroundMedia: [
    {
      url: "/assets/home/slide-05/give-back-community-feed.png",
      alt: "Volunteers serving hot food beneath neon lighting",
      label: "Community",
    },
    {
      url: "/assets/home/slide-05/pre-party-to-go.png",
      alt: "Neon order bags waiting for guests",
      label: "Events",
    },
    {
      url: "/assets/home/slide-05/cheap-chick-monday.png",
      alt: "Limited-time neon chicken platter",
      label: "Deals",
    },
  ],
  ctas: [
    { label: "Plan a Crew Drop", href: routes.catering, variant: "primary" },
    { label: "Find the Nearest Coop", href: routes.locations, variant: "ghost" },
  ],
};

export const newsCategories: NewsCategory[] = [
  {
    id: "category-press",
    label: "Press",
    slug: "press",
    accent: "#7fd9ff",
    order: 10,
  },
  {
    id: "category-events",
    label: "Events",
    slug: "events",
    accent: "#ff5c88",
    order: 20,
  },
  {
    id: "category-deals",
    label: "Deals",
    slug: "deals",
    accent: "#fbc03f",
    order: 30,
  },
];

export const newsItems: NewsItem[] = [
  {
    id: "press-01",
    slug: "press-new-yorker-feature",
    title: "The New Yorker spotlights our neon lab",
    excerpt:
      "The feature traces the origins of our glow-up sauces, how we choreograph lighting, and why Nashville hot should feel cinematic.",
    categorySlug: "press",
    date: "2025-01-09",
    image: {
      url: "/assets/home/slide-03/official_Food_images/handhelds/chimi-chick-dinner.jpg",
      alt: "Chef plating glowing roasted chicken",
    },
    featured: true,
  },
  {
    id: "events-01",
    slug: "events-neon-night-market",
    title: "Neon Night Market returns every Friday",
    excerpt:
      "DJ crews, craft cocktails, and pop-up bites rule the yard when the glow lanterns drop. RSVP for first dibs on the guest list.",
    categorySlug: "events",
    date: "2025-01-17",
    image: {
      url: "/assets/home/slide-05/happy-hour.png",
      alt: "Neon cocktails lined up at the bar",
    },
  },
  {
    id: "deals-01",
    slug: "deals-cheap-chick-monday",
    title: "Cheap Chick Monday is back with bold pours",
    excerpt:
      "A new eight-song playlist, discounted wings, and craft lemonades mark the start of the brightest week of the month.",
    categorySlug: "deals",
    date: "2025-01-07",
    image: {
      url: "/assets/home/slide-05/cheap-chick-monday.png",
      alt: "Limited-time neon chicken platter",
    },
  },
  {
    id: "press-02",
    slug: "press-thrillist-lists",
    title: "Thrillist names Party Fowl a must-visit bar",
    excerpt:
      "Editors applaud our late-night boardwalk, award-winning perforated wings, and how the textures read both in photos and in person.",
    categorySlug: "press",
    date: "2025-02-03",
  },
  {
    id: "events-02",
    slug: "events-weekend-climax-set",
    title: "Weekend Climax: DJs, lasers, and chicken lates",
    excerpt:
      "We take over the warehouse with full light rigs, multi-tiered pour stations, and a midnight menu drop that only lasts the weekend.",
    categorySlug: "events",
    date: "2025-02-14",
    image: {
      url: "/assets/home/slide-03/official_Food_images/sides/hot-chick-caesar-salad.jpg",
      alt: "Night service with drinks and salads",
    },
  },
  {
    id: "deals-02",
    slug: "deals-midnight-flight",
    title: "Flash deal: Midnight wing flight",
    excerpt:
      "From 11 PM–1 AM, three rare sauces and rotating proteins land on a shared flight with a glow rim bonus.",
    categorySlug: "deals",
    date: "2025-02-12",
  },
  {
    id: "press-03",
    slug: "press-chef-roundtable",
    title: "Chef roundtable dives into the spice vault",
    excerpt:
      "Local legends break down how we layer heat, pair sides, and stay ahead of the neon trends that keep guests standing.",
    categorySlug: "press",
    date: "2025-03-18",
  },
  {
    id: "events-03",
    slug: "events-press-pre-party",
    title: "Press preview + glow lounge pop-up",
    excerpt:
      "We invite press partners to a private tasting before the doors swing open for the biggest weekend of the year.",
    categorySlug: "events",
    date: "2025-03-22",
    image: {
      url: "/assets/home/slide-03/official_Food_images/for-the-table/chicken-quesadilla.jpg",
      alt: "Neon club snack board",
    },
  },
  {
    id: "deals-03",
    slug: "deals-insider-drop",
    title: "Members-only insider drop",
    excerpt:
      "Join the text club to unlock a hush-hush deal on new shareables and a free neon slushie at opening night.",
    categorySlug: "deals",
    date: "2025-03-22",
  },
  {
    id: "press-04",
    slug: "press-podcast-spotlight",
    title: "Podcast spotlight: inside the coop",
    excerpt:
      "Our crew guests on a flavor podcast, trading stories about what it takes to keep menus fresh when the nights are long.",
    categorySlug: "press",
    date: "2025-04-02",
  },
  {
    id: "events-04",
    slug: "events-mothers-day-kinetic",
    title: "Mother’s Day kinetic brunch with surprise mixes",
    excerpt:
      "Glow brunch, live tape loops, and cinematic plating headline this annual celebration of vintage neon cocktails.",
    categorySlug: "events",
    date: "2025-04-27",
    image: {
      url: "/assets/home/slide-03/official_Food_images/brunch/nacho-ordinary-breakfast-nachos.jpg",
      alt: "Stacked brunch nachos with neon lighting",
    },
  },
  {
    id: "deals-04",
    slug: "deals-text-club-exclusive",
    title: "Text club exclusive: late-night cluck pass",
    excerpt:
      "Receive a text after midnight for a surprise pairing, available at the bar only while the neon pulse is high.",
    categorySlug: "deals",
    date: "2025-04-12",
  },
];

export const newsCTA: NewsCTA = {
  headline: "Don’t Wait — Celebrate Every Day.",
  description:
    "Lock in every drop, plan your crew outing, and celebrate with neon wings. Bookings and walk-ins stay equally charged.",
  buttons: [
    { label: "Order Now", href: routes.orderNow, variant: "primary" },
    { label: "Find a Location", href: routes.locations, variant: "secondary" },
  ],
};

export const eventsHighlights: EventsHighlight[] = [
  {
    id: "highlight-neon-night-market",
    title: "Neon Night Market",
    description:
      "Lantern-lit DJs, craft pours, and pop-up bites take over the yard when the glow pendulum hits midnight.",
    date: "Fridays • 10 PM – 1 AM",
    location: "Warehouse Yard",
    status: "Limited RSVP",
    invite: "Add your name to the lantern list.",
    tag: "Neon Market",
    image: {
      url: "/assets/home/slide-05/happy-hour.png",
      alt: "Neon cocktails lined up at the bar",
    },
  },
  {
    id: "highlight-weekend-climax",
    title: "Weekend Climax Sessions",
    description:
      "We melt the warehouse with lasers, synth-heavy DJs, and a midnight menu that only exists for one weekend.",
    date: "Every Last Friday",
    location: "The Vault",
    status: "Doors open 10 PM",
    invite: "Request the glow menu, add your crew to the list.",
    tag: "Late Night",
    image: {
      url: "/assets/home/slide-03/official_Food_images/sides/hot-chick-caesar-salad.jpg",
      alt: "Night service with glowing appetizers",
    },
  },
  {
    id: "highlight-preview-lounge",
    title: "Insider Preview Lounge",
    description:
      "Press partners and crew get a hush-hush tasting of new slushies, secret sauces, and vinyl spins before the doors open.",
    date: "Mar 22 • 8 PM",
    location: "Private Loft",
    status: "Invite-only",
    invite: "Tap the link to request access.",
    tag: "Press & Crew",
    image: {
      url: "/assets/home/slide-03/official_Food_images/for-the-table/chicken-quesadilla.jpg",
      alt: "Neon club snack board",
    },
  },
];

export const eventsPulseUpdates: EventsPulseUpdate[] = [
  {
    id: "pulse-glow-flight",
    when: "Rolling Now",
    headline: "Late Night Glow Flight",
    detail:
      "Three rare sauces, neon-rimmed cocktails, and a playlist you feel in the bones.",
    vibe: "Flash drop",
  },
  {
    id: "pulse-community-feed",
    when: "Thursdays",
    headline: "Community Feed",
    detail:
      "The kitchen opens to volunteers and guests for goodwill trays, bright pours, and free-form art.",
    vibe: "Give back",
  },
  {
    id: "pulse-text-club",
    when: "After Midnight",
    headline: "Text Club Whispers",
    detail:
      "Members get the first ping on hush-hush slushies and access to secret pour windows.",
    vibe: "Insider",
  },
  {
    id: "pulse-cheap-chick",
    when: "Mondays",
    headline: "Cheap Chick Monday Ritual",
    detail:
      "$5 craft lemonades, discounted wing stacks, and the neon playlist everyone copies.",
    vibe: "Weekday ritual",
  },
];

export const newsPageData: NewsPageData = {
  hero: newsHero,
  categories: newsCategories,
  items: newsItems,
  ctaStrip: newsCTA,
};
