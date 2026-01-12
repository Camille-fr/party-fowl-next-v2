import type { MediaItem } from "@/types/media";
import type { CTA } from "@/types/cta";

export type CateringHero = {
  headline: string;
  tagline: string;
  backgroundMedia: MediaItem[];
  accentStyle?: "electric" | "teal" | "radiant";
  ctas: CTA[];
};

export type CateringNavTab = {
  label: string;
  anchorId: string;
  order: number;
};

export type CateringPackage = {
  id: string;
  name: string;
  description: string;
  priceLabel: string;
  groupSize: string;
  image?: MediaItem;
  tags?: string[];
  highlights?: string[];
};

export type CateringMediaSection = {
  headline: string;
  body: string;
  media: MediaItem[];
  cta: CTA;
};

export type CateringFormField = {
  label: string;
  name: string;
  type: "text" | "email" | "tel" | "date" | "number" | "select" | "textarea";
  placeholder?: string;
  required: boolean;
  options?: string[];
  fullWidth?: boolean;
};

export type CateringFormBlock = {
  eyebrow?: string;
  headline: string;
  body: string;
  fields: CateringFormField[];
  submitCTA: CTA;
  note?: string;
};

export type CateringPageData = {
  hero: CateringHero;
  tabs: CateringNavTab[];
  packages: CateringPackage[];
  pickupSection: CateringMediaSection;
  privateEventSection: CateringMediaSection;
  form: CateringFormBlock;
};

const heroMedia: MediaItem[] = [
  {
    url: "/assets/home/slide-05/happy-hour.png",
    alt: "Crowd raising drinks under neon lighting",
    type: "image",
  },
];

export const cateringPageData: CateringPageData = {
  hero: {
    headline: "Design the Night",
    tagline:
      "We choreograph neon-lit tables, chef-driven courses, and electric crowd energy so guests feel invited before they even arrive.",
    backgroundMedia: heroMedia,
    accentStyle: "electric",
    ctas: [
      { label: "Reserve the Night", href: "#book-party", variant: "primary" },
      { label: "See the Offerings", href: "#catering-menu", variant: "ghost" },
    ],
  },
  tabs: [
    { label: "Catering Menu", anchorId: "catering-menu", order: 1 },
    { label: "Pickup Catering", anchorId: "pickup-catering", order: 2 },
    { label: "Private Event", anchorId: "private-event", order: 3 },
    { label: "Book a Party", anchorId: "book-party", order: 4 },
  ],
  packages: [
    {
      id: "skyline-spread",
      name: "Skyline Spread",
      priceLabel: "$295 | feeds 12-16",
      groupSize: "12–16 guests",
      description: "Signature wings, double-dipped tots, and our neon Caesar salad with charred lemon.",
      image: {
        url: "/assets/home/slide-03/official_Food_images/handhelds/chimi-chick-dinner.jpg",
        alt: "Chimi chick dinner platter with vibrant sauces",
        type: "image",
      },
      tags: ["Signature", "Crowd favorite"],
      highlights: ["Add craft cocktails", "Optional chef hot-side"],
    },
    {
      id: "midnight-feast",
      name: "Midnight Feast",
      priceLabel: "$420 | feeds 20-26",
      groupSize: "20–26 guests",
      description: "Premium smoked proteins, loaded sides, and two sharable dessert boards for after-dark cravings.",
      image: {
        url: "/assets/home/slide-03/official_Food_images/handhelds/smoked-gouda-turkey-burger.jpg",
        alt: "Smoked Gouda turkey burger on a dark plate",
        type: "image",
      },
      tags: ["Premium", "Chef-driven"],
      highlights: ["Smoked turkey bars", "Dessert flight for 8+"],
    },
    {
      id: "sunset-comfort",
      name: "Sunset Comfort",
      priceLabel: "$210 | feeds 8-12",
      groupSize: "8–12 guests",
      description: "House tenders, ranch fries, and citrus slaw served with crispy hush puppies for laid-back office gatherings.",
      image: {
        url: "/assets/home/slide-03/official_Food_images/handhelds/chicken-tender-3.jpg",
        alt: "Chicken tender basket with fries",
        type: "image",
      },
      tags: ["Office-friendly", "Pickup ready"],
      highlights: ["Delivery or pickup", "Upgrades for salads + sides"],
    },
    {
      id: "after-hours-deluxe",
      name: "After Hours Deluxe",
      priceLabel: "$620 | feeds 30-40",
      groupSize: "30–40 guests",
      description: "Layered trays with Nashville hot wings, loaded mac, and citrus-knife grilled veggies for luxe late-night energy.",
      image: {
        url: "/assets/home/slide-03/official_Food_images/handhelds/triple-dog-dare-smashburger.jpg",
        alt: "Smashburgers stacked on a dark table",
        type: "image",
      },
      tags: ["Corporate", "Late night"],
      highlights: ["Dedicated on-site host", "Neon garnish bar"],
    },
  ],
  pickupSection: {
    headline: "Pickup Catering That Keeps the Office Rolling",
    body: "Swing through our neon window, collect trays choreographed for energy, and send your team back to the agenda with chef-fresh heat cues that keep the glow intact.",
    media: [
      {
        url: "/assets/home/slide-05/pre-party-to-go.png",
        alt: "Pickup order being handed off through a neon-lit window",
        type: "image",
        label: "Pickup ease",
      },
    ],
    cta: { label: "Order Catering Pickup", href: "/order-now", variant: "secondary" },
  },
  privateEventSection: {
    headline: "Private Events & After Hour Takeovers",
    body: "From rooftop parties to intimate lounges, we choreograph playlists, lighting cues, and chef-crafted tables so your guests feel transported the second they step in.",
    media: [
      {
        url: "/assets/home/slide-05/local-love-college-night.png",
        alt: "Private event with guests celebrating in low light",
        type: "image",
        label: "Private event energy",
      },
    ],
    cta: { label: "Book a Party", href: "#book-party", variant: "primary" },
  },
  form: {
    eyebrow: "Book a Party",
    headline: "Tell us about the vibe",
    body: "Drop your details, and our catering captain will reply within one business day with a curated plan.",
    fields: [
      { label: "Name", name: "name", type: "text", placeholder: "Avery Rivers", required: true },
      { label: "Email", name: "email", type: "email", placeholder: "you@partyfowl.com", required: true },
      { label: "Phone", name: "phone", type: "tel", placeholder: "XXX-XXX-XXXX", required: true },
      {
        label: "Event type",
        name: "eventType",
        type: "select",
        placeholder: "Choose an option",
        required: true,
        options: ["Birthday", "Corporate", "Office Happy Hour", "Private Dinner", "Other"],
      },
      { label: "Event date", name: "eventDate", type: "date", required: true },
      {
        label: "Estimated guests",
        name: "guests",
        type: "number",
        placeholder: "25",
        required: true,
      },
      {
        label: "Tell us more",
        name: "message",
        type: "textarea",
        placeholder: "Preferred packages, inspirations, or playlists we should know.",
        required: false,
        fullWidth: true,
      },
    ],
    submitCTA: { label: "Submit Request", href: "#book-party", variant: "primary" },
    note: "No booking fees. We'll confirm availability within one business day.",
  },
};
