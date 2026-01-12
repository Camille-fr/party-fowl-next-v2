import type { MenuCategory } from "@/types/cms";

export type MenuData = {
  hero: {
    title: string;
    description: string;
    note: string;
  };
  categories: MenuCategory[];
};

export const menuData: MenuData = {
  hero: {
    title: "Bold flavors for the whole crew",
    description:
      "Crispy wings, smoky sandwiches, and loaded sides built for sharing and staying loud.",
    note: "Served with sauces crafted in-house.",
  },
  categories: [
    {
      id: "wings",
      name: "Wing Bar",
      description: "Duck into six signature sauces with crunchy, brined wings.",
      items: [
        {
          id: "smoky-maple",
          name: "Smoky Maple",
          description: "Maple glaze with chili crunch.",
          price: "$18",
          category: "Wing Bar",
        },
        {
          id: "nashville",
          name: "Nashville Heat",
          description: "Sweet heat with pickled celery.",
          price: "$20",
          category: "Wing Bar",
        },
      ],
    },
    {
      id: "fowl-sandwiches",
      name: "Sandwich Stacks",
      description: "Sandwiches layered with house-made slaw and sauces.",
      items: [
        {
          id: "double-fowl",
          name: "Double Fowl Stack",
          description: "Stacked buttermilk fried chicken + pepper jam.",
          price: "$24",
          category: "Sandwich Stacks",
        },
        {
          id: "smash-bird",
          name: "Smash Bird Melt",
          description: "Cheese + jalapeño butter pressed chicken.",
          price: "$22",
          category: "Sandwich Stacks",
        },
      ],
    },
    {
      id: "sides",
      name: "Sides + Snacks",
      description: "Fries, tots, and shareable plates.",
      items: [
        {
          id: "loaded-fries",
          name: "Loaded Fowl Fries",
          description: "Crispy fries with pickled onion and cheese.",
          price: "$12",
          category: "Sides + Snacks",
        },
      ],
    },
  ],
};
