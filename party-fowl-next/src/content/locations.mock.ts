import { routes } from "@/lib/routes";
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
      tagline: "Skyline energy, neon-waved pours.",
      vibe: "Downtown pulse",
      heroImage: {
        url: "/assets/home/slide-03/official_Food_images/nashville-hot-chicken/hot-chicken-poutine.jpg",
        alt: "A hot chicken flight glowing above fries",
      },
      navLinks: [
        { label: "Details", href: "#details" },
        { label: "Menu & Specials", href: "#menu" },
        { label: "Gallery", href: "#gallery" },
        { label: "Plan Your Visit", href: "#visit" },
      ],
      infoHighlights: [
        "Two-story patio with skyline DJs, neon light drops, and a late-night soundtrack.",
        "Craft cocktails built with local spirits and citrus smoked in-house.",
        "Neighborhood crews book table risers for anniversaries and after-work celebrations.",
      ],
      menuHighlights: [
        {
          id: "downtown-flight",
          label: "Menu highlight",
          title: "Downtown Flight",
          description:
            "Three tiers of Nashville wings paired with curated craft pours and citrus-iced spritzers.",
          detail: "Pick: Citrus, Fire, or Glow.",
          ctaLabel: "Order ahead",
          ctaHref: routes.orderNow,
          image: {
            url: "/assets/home/slide-03/official_Food_images/nashville-hot-chicken/hot-chicken-poutine.jpg",
            alt: "Hot chicken and fries under neon light",
          },
        },
        {
          id: "share-board",
          label: "Late-night share",
          title: "Signature Share Board",
          description:
            "Neon-dusted meats, pickled bites, and smoky cheese that keeps the playlist loud.",
          detail: "Serves 4–6 with citrus slaw and charred lemons.",
          ctaLabel: "View the menu",
          ctaHref: routes.menu,
          image: {
            url: "/assets/home/slide-03/official_Food_images/for-the-table/chips-queso.jpg",
            alt: "Share board with chips and queso",
          },
        },
      ],
      specials: [
        {
          id: "skyline-sessions",
          title: "Saturday Skyline Sessions",
          description:
            "Local DJs spin from 10p while complimentary glow sticks light the patio and neon spritzers flow.",
          detail: "Free entry before 9p; reservations recommended.",
          ctaLabel: "See events",
          ctaHref: routes.eventsDeals,
        },
        {
          id: "late-night-pour",
          title: "Late Night Pour House",
          description: "Weeknight pours drop to $10 and the midnight snack flight keeps the bar warm.",
          detail: "Daily, 10p–2a.",
          ctaLabel: "Order now",
          ctaHref: routes.orderNow,
        },
      ],
      gallery: [
        {
          url: "/assets/home/slide-03/official_Food_images/handhelds/triple-dog-dare-smashburger.jpg",
          alt: "Neon-lit smashburger with greens",
        },
        {
          url: "/assets/home/slide-03/official_Food_images/for-the-table/brisket-frito-pie.jpg",
          alt: "Shareable board with brisket and chili",
        },
        {
          url: "/assets/home/slide-03/official_Food_images/sides/fried-cheese-curds.jpg",
          alt: "Fried cheese curds with dipping sauce",
        },
      ],
      closingCta: {
        eyebrow: "Template #6 — Location",
        headline: "Book the flagship table that keeps downtown glowing.",
        subhead:
          "Reserve your window booth, stake the patio for the crew, or order ahead so the neon flight is ready when you arrive.",
        primaryLabel: "Reserve a table",
        primaryHref: routes.locations,
        secondaryLabel: "Order the menu",
        secondaryHref: routes.menu,
      },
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
      tagline: "Mural-drenched backyard energy.",
      vibe: "Eastside grit",
      heroImage: {
        url: "/assets/home/slide-03/official_Food_images/handhelds/cowboy-burger.jpg",
        alt: "Cowboy burger with neon pickles",
      },
      navLinks: [
        { label: "Details", href: "#details" },
        { label: "Menu & Specials", href: "#menu" },
        { label: "Gallery", href: "#gallery" },
        { label: "Plan Your Visit", href: "#visit" },
      ],
      infoHighlights: [
        "Murals wrap the patio so every table feels like a gallery drop.",
        "Neighborhood-first happy hour and craft pours on tap until midnight.",
        "Back-alley windows keep the bartenders close to the music and the crowd.",
      ],
      menuHighlights: [
        {
          id: "cowboy-smash",
          label: "Neighborhood bite",
          title: "Cowboy Smash Burger",
          description:
            "Smoked gouda butter, neon pickles, chili threads, and house BBQ to keep the block loud.",
          detail: "Served with charred pickles and pickled onions.",
          ctaLabel: "Order ahead",
          ctaHref: routes.orderNow,
          image: {
            url: "/assets/home/slide-03/official_Food_images/handhelds/cowboy-burger.jpg",
            alt: "Cast-iron smash burger",
          },
        },
        {
          id: "eastside-bright-board",
          label: "For the table",
          title: "Eastside Brights Board",
          description:
            "Pickled wings, smoky queso, and citrus slaw that mirror the mural glow from the courtyard.",
          detail: "Perfect for crews of 3–4.",
          ctaLabel: "Reserve the board",
          ctaHref: routes.locations,
          image: {
            url: "/assets/home/slide-03/official_Food_images/for-the-table/chicken-quesadilla.jpg",
            alt: "Chicken quesadilla halves",
          },
        },
      ],
      specials: [
        {
          id: "community-nights",
          title: "Wednesday Community Night",
          description:
            "Rotating local artists, a discounted spritzer flight, and backyard DJs keep the vibe collective.",
          detail: "Drink trays drop at 8p every Wednesday.",
          ctaLabel: "Plan your visit",
          ctaHref: routes.locations,
        },
        {
          id: "beats-brunch",
          title: "Sunday Beats & Brunch",
          description: "Daylight pours, spicy beignets, and deep bass for the after-party crowd.",
          detail: "Brunch 10a–2p, after-party til 6p.",
          ctaLabel: "Order brunch",
          ctaHref: routes.orderNow,
        },
      ],
      gallery: [
        {
          url: "/assets/home/slide-03/official_Food_images/handhelds/cuban-sandwich.jpg",
          alt: "Cuban sandwich with bright garnish",
        },
        {
          url: "/assets/home/slide-03/official_Food_images/soups-salads/hot-chick-caesar-salad.jpg",
          alt: "Hot chicken Caesar salad",
        },
        {
          url: "/assets/home/slide-03/official_Food_images/tasty-treats/hot-chicken-beignets.jpg",
          alt: "Hot chicken beignets dusted with sugar",
        },
      ],
      closingCta: {
        eyebrow: "Template #6 — Location",
        headline: "Own the Eastside block with bold eats and craft pours.",
        subhead:
          "Drop in for murals, order the shareable board, and keep the patio humming until midnight.",
        primaryLabel: "Grab a seat",
        primaryHref: routes.locations,
        secondaryLabel: "See the full menu",
        secondaryHref: routes.menu,
      },
    },
  ],
};

export const locationDetails: Record<string, LocationEntry> = {
  downtown: locationsData.locations[0],
  eastside: locationsData.locations[1],
};
