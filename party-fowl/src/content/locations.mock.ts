import type { LocationEntry } from "@/types/cms";

export type LocationsData = {
  hero: {
    title: string;
    description: string;
  };
  locations: LocationEntry[];
};

export const locationsData: LocationsData = {
  hero: {
    title: "Where to find us",
    description: "Neighborhood hangouts with patio heat and craft pours.",
  },
  locations: [
    {
      id: "1",
      name: "Party Fowl - Downtown",
      slug: "downtown",
      address: "123 Main St",
      city: "Austin",
      state: "TX",
      zip: "78701",
      phone: "(555) 001-0101",
      hours: ["Mon–Thu 11a–11p", "Fri–Sat 11a–1a", "Sun 10a–10p"],
      description: "The flagship downtown spot with skyline views.",
    },
    {
      id: "2",
      name: "Party Fowl - Eastside",
      slug: "eastside",
      address: "456 East Ave",
      city: "Austin",
      state: "TX",
      zip: "78702",
      phone: "(555) 002-0202",
      hours: ["Daily 11a–12a"],
      description: "Bold murals, loud music, and craft cocktails.",
    },
  ],
};

export const locationDetails: Record<string, LocationEntry> = {
  downtown: locationsData.locations[0],
  eastside: locationsData.locations[1],
};
