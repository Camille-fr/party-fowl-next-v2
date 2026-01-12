import type { CTA } from "@/types/cta";

export type CateringPackage = {
  name: string;
  price: string;
  description: string;
};

export type CateringData = {
  hero: {
    title: string;
    body: string;
  };
  packages: CateringPackage[];
  contactCTA: CTA;
};

export const cateringData: CateringData = {
  hero: {
    title: "Catering crafted for your crew",
    body: "Delivery, pickup, or private chef service with modular menus, plated courses, and playful vibes.",
  },
  packages: [
    {
      name: "Neighborhood Spread",
      price: "$250",
      description: "Feeds 10+ with signature wings, fries, and salads.",
    },
    {
      name: "Boss Tray",
      price: "$450",
      description: "Premium proteins, sides, and dessert board for 20+.",
    },
  ],
  contactCTA: {
    label: "Inquire Now",
    href: "/catering",
  },
};
