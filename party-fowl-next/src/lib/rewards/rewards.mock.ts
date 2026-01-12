import { routes } from "@/lib/routes";
import type { CTA } from "@/types/cta";

type HeroMedia = {
  id: string;
  url: string;
  alt: string;
  label?: string;
};

type PerkCard = {
  id: string;
  title: string;
  description: string;
  icon: string;
  highlight?: boolean;
};

type Step = {
  order: number;
  title: string;
  description: string;
  icon: string;
};

type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  caption?: string;
};

type RewardsHero = {
  kicker: string;
  headline: string;
  subheadline: string;
  description: string;
  backgroundMedia: HeroMedia[];
  ctas: CTA[];
};

type MemberPerks = {
  title: string;
  description: string;
  perks: PerkCard[];
};

type HowItWorks = {
  headline: string;
  lead: string;
  steps: Step[];
};

type RewardsGallery = {
  headline: string;
  description: string;
  images: GalleryImage[];
};

type RewardsCTAStrip = {
  headline: string;
  description: string;
  cta: CTA;
};

export type RewardsPageData = {
  hero: RewardsHero;
  memberPerks: MemberPerks;
  howItWorks: HowItWorks;
  gallery: RewardsGallery;
  ctaStrip: RewardsCTAStrip;
};

export const rewardsPageData: RewardsPageData = {
  hero: {
    kicker: "The Flock Circle",
    headline: "Rewards shaped like a private table",
    subheadline: "Warm light, steady music, and service that remembers your name.",
    description:
      "You belong here. No flashing tiers, no points chasing—just curated invites, quiet pours, and a membership that keeps the stories flowing long after the plate is empty.",
    backgroundMedia: [
      {
        id: "hero-table",
        url: "/assets/home/slide-03/official_Food_images/nashville-hot-chicken/half-bird-fried.jpg",
        alt: "Hot chicken plated beneath soft, amber lighting",
        label: "House Table",
      },
      {
        id: "hero-drop",
        url: "/assets/home/slide-03/official_Food_images/handhelds/chimi-chick-dinner.jpg",
        alt: "A sandwich framed by warm studio lighting and candles",
        label: "Members Only",
      },
      {
        id: "hero-spread",
        url: "/assets/home/slide-03/official_Food_images/for-the-table/chicken-quesadilla.jpg",
        alt: "A quesadilla shared across a long, polished table",
        label: "Shared Rituals",
      },
    ],
    ctas: [
      { label: "Request an invite", href: routes.orderNow, variant: "primary" },
      {
        label: "Already part of the flock",
        href: `${routes.orderNow}?view=account`,
        variant: "secondary",
      },
    ],
  },
  memberPerks: {
    title: "Perks for the inner circle",
    description:
      "We keep the mechanics quiet and the experiences deliberate—perks are delivered through human touch, not dashboards.",
    perks: [
      {
        id: "perk-chefs-table",
        title: "Chef's table moments",
        description:
          "Quarterly tasting menus hosted with wine, sound, and stories reserved for members plus one.",
        icon: "✶",
      },
      {
        id: "perk-soundcheck",
        title: "Soundcheck reservations",
        description:
          "Early access to late-night service, the best seats on the floor, and a host who knows your crew before you arrive.",
        icon: "‣",
      },
      {
        id: "perk-pour",
        title: "Reserved pours",
        description:
          "Private pours, limited-edition sauces, and collaborations delivered before they reach the main menu.",
        icon: "◦",
      },
      {
        id: "perk-notify",
        title: "First-look drops",
        description:
          "Be the first to hear about new releases, pop-up nights, and merch that we only share with the flock.",
        icon: "⌁",
      },
      {
        id: "perk-quiet-host",
        title: "Quiet host",
        description:
          "A dedicated host to keep your moments balanced—whether you swing by solo or bring the whole crew.",
        icon: "✷",
      },
    ],
  },
  howItWorks: {
    headline: "How membership feels",
    lead: "Three gestures that let you know we remember you.",
    steps: [
      {
        order: 1,
        title: "Receive the welcome",
        description:
          "Drop us a note, tell us how you celebrate, and our team delivers a personal invitation to the flock.",
        icon: "key",
      },
      {
        order: 2,
        title: "Show up with intent",
        description:
          "Come in for dinner, drinks, or whatever the night needs. We log the moments, not the points.",
        icon: "pulse",
      },
      {
        order: 3,
        title: "Let the story unfold",
        description:
          "Claim curated dinners, vinyl spins, and limited drops that feel like a quiet reward for showing up.",
        icon: "tide",
      },
    ],
  },
  gallery: {
    headline: "Moments from the coop",
    description:
      "Lifestyle proof that membership is lived across chef tables, soft light, and the folks who keep the room warm.",
    images: [
      {
        id: "gallery-nachos",
        src: "/assets/home/slide-03/official_Food_images/brunch/nacho-ordinary-breakfast-nachos.jpg",
        alt: "A layered brunch plate under gentle light",
        caption: "Chef-table brunch",
      },
      {
        id: "gallery-chimi",
        src: "/assets/home/slide-03/official_Food_images/handhelds/chimi-chick-dinner.jpg",
        alt: "Friends sharing a sandwich beside candles",
        caption: "Members-only drop",
      },
      {
        id: "gallery-caesar",
        src: "/assets/home/slide-03/official_Food_images/sides/hot-chick-caesar-salad.jpg",
        alt: "Fresh salad at an intimate table",
        caption: "Late-night greens",
      },
      {
        id: "gallery-happy-hour",
        src: "/assets/home/slide-05/happy-hour.png",
        alt: "Cocktails neat on a communal bar",
        caption: "Signature pours",
      },
    ],
  },
  ctaStrip: {
    headline: "Pull up a seat, keep the lights warm.",
    description:
      "Lock in your membership, let the crew know you are here, and let us handle the rest of the story.",
    cta: { label: "Request my spot", href: routes.orderNow, variant: "primary" },
  },
};
