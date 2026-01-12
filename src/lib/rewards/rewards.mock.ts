import type { CTA } from "@/types/cta";
import type { MediaItem } from "@/types/media";

export type RewardsHero = {
  headline: string;
  subheadline?: string;
  description?: string;
  backgroundMedia: MediaItem[];
  ctas: CTA[];
};

export type MemberPerk = {
  title: string;
  description: string;
  icon?: string;
  highlight?: boolean;
};

export type MemberPerksBlock = {
  title: string;
  description?: string;
  perks: MemberPerk[];
};

export type HowItWorksStep = {
  title: string;
  description: string;
  icon: string;
  order: number;
};

export type HowItWorksBlock = {
  headline: string;
  lead?: string;
  steps: HowItWorksStep[];
};

export type RewardsGalleryImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type RewardsGalleryBlock = {
  headline: string;
  description?: string;
  images: RewardsGalleryImage[];
};

export type RewardsCTAStrip = {
  headline: string;
  body?: string;
  cta: CTA;
};

export type RewardsPageData = {
  hero: RewardsHero;
  memberPerks: MemberPerksBlock;
  howItWorks: HowItWorksBlock;
  gallery: RewardsGalleryBlock;
  ctaStrip: RewardsCTAStrip;
};

const heroMedia: MediaItem[] = [
  {
    url: "/assets/home/slide-05/happy-hour.png",
    alt: "Party crowd raising neon cocktails under blue lighting",
    type: "image",
  },
  {
    url: "/assets/home/slide-05/local-love-college-night.png",
    alt: "Friends celebrating at a neon-lit table with wings",
    type: "image",
  },
  {
    url: "/assets/home/slide-03/official_Food_images/handhelds/triple-dog-dare-smashburger.jpg",
    alt: "Smashburger stacked inside a glowing wrapper",
    type: "image",
  },
];

const galleryImages: RewardsGalleryImage[] = [
  {
    src: "/assets/home/slide-03/official_Food_images/for-the-table/chips-queso.jpg",
    alt: "Cheese dip surrounded by chips and neon garnish",
    caption: "Snack-side glow to share",
  },
  {
    src: "/assets/home/slide-03/official_Food_images/handhelds/smoked-gouda-turkey-burger.jpg",
    alt: "Smoked turkey burger with gooey Gouda",
    caption: "Signature burgers charged in neon tones",
  },
  {
    src: "/assets/home/slide-03/official_Food_images/sides/fried-cheese-curds.jpg",
    alt: "Crispy fried cheese curds with herb sprinkle",
    caption: "Crunchy sides for every mood",
  },
  {
    src: "/assets/home/slide-05/pre-party-dine-in.png",
    alt: "Full dining room with neon banners overhead",
    caption: "The room where the flock gathers",
  },
];

export const rewardsPageData: RewardsPageData = {
  hero: {
    headline: "Rewards that glow as bright as the flock",
    subheadline: "Neon-premium loyalty built on flavor, texture, and glow.",
    description:
      "Join the crew, earn points with every order, and redeem curated perks before the next drop hits the menu.",
    backgroundMedia: heroMedia,
    ctas: [
      { label: "Sign up today", href: "#join", variant: "primary" },
      { label: "Sign in to my account", href: "/order-now", variant: "ghost" },
    ],
  },
  memberPerks: {
    title: "Member Perks",
    description: "Stacked neon benefits crafted for the bold and the hungry.",
    perks: [
      {
        title: "Free slushie on sign-up",
        description: "Kick things off with a blue-hued slushie charged by your first online or in-house order.",
        icon: "🧊",
        highlight: true,
      },
      {
        title: "Birthday bucket",
        description: "Celebrate with a custom bucket and dessert shot on your birthday.",
        icon: "🎂",
        highlight: true,
      },
      {
        title: "Exclusive drops",
        description: "Access members-only merch, late-night menus, and DJ-curated tasting previews.",
        icon: "💎",
      },
      {
        title: "Always-earning points",
        description: "Earn 3 points per dollar no matter the order channel. Bonus points land on special nights.",
        icon: "⚡",
      },
      {
        title: "Invite-only late nights",
        description: "Members-only reservations for neon parties, playlist drops, and private chef tastings.",
        icon: "🎟️",
      },
    ],
  },
  howItWorks: {
    headline: "How it works",
    lead: "Simple, neon-quick steps to start earning.",
    steps: [
      {
        title: "Join the flock",
        description: "Share a few details, unlock your digital membership, and instantly get your welcome slushie.",
        icon: "✦",
        order: 1,
      },
      {
        title: "Earn points",
        description: "Stack 3 points per dollar, plus bonus drops for special nights and curated events.",
        icon: "✨",
        order: 2,
      },
      {
        title: "Redeem perks",
        description: "Turn points into neon-feel bites, tickets, merch, or dedicated glow lounges.",
        icon: "🔥",
        order: 3,
      },
    ],
  },
  gallery: {
    headline: "Eats & vibes",
    description: "Candids from the dining room, late-night trays, and the blue glow that keeps the party wired.",
    images: galleryImages,
  },
  ctaStrip: {
    headline: "Feed the Flock — Start Earning Today.",
    body: "Points, perks, and glow-level access unlock with every order. Tap in and keep the vibe premium.",
    cta: { label: "Sign up today", href: "#join", variant: "primary" },
  },
};
