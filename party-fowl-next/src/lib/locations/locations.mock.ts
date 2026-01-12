import { routes } from "@/lib/routes";

export type LocationHours = {
  label: string;
  open: string;
  close: string;
  note?: string;
};

export type LocationCTA = {
  label: string;
  href: string;
  kind: "primary" | "secondary";
};

export type Location = {
  id: string;
  slug: string;
  name: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  zip: string;
  phone?: string;
  lat: number;
  lng: number;
  hours: LocationHours[];
  orderWebsiteUrl: string;
  doordashUrl: string;
  tags?: string[];
  featured?: boolean;
  heroMedia?: {
    src: string;
    alt: string;
    kind: "image" | "video";
  };
  tagline?: string;
};

export type LocationsPageData = {
  headline: string;
  headlineLines?: string[];
  subhead?: string;
  filter: {
    placeholderCity: string;
    placeholderZip: string;
    useMyLocationLabel: string;
    clearLabel: string;
  };
  locations: Location[];
};

type LocationInfoBulletLabel = "Hours" | "Address" | "Phone" | "Notes";

export type LocationInfoBullet = {
  label: LocationInfoBulletLabel;
  value: string;
};

export type LocationInfo = {
  title: string;
  bullets: LocationInfoBullet[];
  mapTeaser?: {
    src: string;
    alt: string;
  };
};

export type LocationMenuSpecials = {
  title: string;
  items: Array<{
    title: string;
    body: string;
    tag?: string;
    cta?: {
      label: "Explore full menu";
      href: string;
    };
  }>;
};

export type LocationAboutSection = {
  title: string;
  body: string;
  media?: {
    src: string;
    alt: string;
  };
  cta?: {
    label: string;
    href: string;
  };
};

export type LocationGallerySection = {
  title: string;
  items: Array<{
    src: string;
    alt: string;
    caption?: string;
  }>;
};

export type LocationDetailsPageData = {
  location: Location;
  hero: {
    headline: string;
    subhead?: string;
    primaryCtas: LocationCTA[];
  };
  stickyTabs: Array<{
    label: "Location Info" | "Menu & Specials" | "About" | "Book a Party";
    anchorId: string;
    order: number;
  }>;
  info: LocationInfo;
  menuSpecials: LocationMenuSpecials;
  about: LocationAboutSection;
  gallery: LocationGallerySection;
  ctaStrip: {
    headline: string;
    buttons: Array<{
      label: "Order Now" | "Book a Party";
      href: string;
      kind: "primary" | "secondary";
    }>;
  };
};

const stickyTabs: LocationDetailsPageData["stickyTabs"] = [
  { label: "Location Info", anchorId: "location-info", order: 1 },
  { label: "Menu & Specials", anchorId: "menu-specials", order: 2 },
  { label: "About", anchorId: "about-location", order: 3 },
  { label: "Book a Party", anchorId: "book-party", order: 4 },
];

const defaultGalleryItems: LocationGallerySection["items"] = [
  {
    src: "/assets/home/slide-03/official_Food_images/handhelds/triple-dog-dare-smashburger.jpg",
    alt: "Smashburger with neon citrus",
  },
  {
    src: "/assets/home/slide-03/official_Food_images/for-the-table/brisket-frito-pie.jpg",
    alt: "Brisket frito pie shareable",
  },
  {
    src: "/assets/home/slide-03/official_Food_images/sides/fried-cheese-curds.jpg",
    alt: "Fried cheese curds with dipping sauce",
  },
];

const buildHeroCtas = (location: Location): LocationCTA[] => [
  { label: "Order pickup", href: location.orderWebsiteUrl, kind: "primary" },
  { label: "Order on DoorDash", href: location.doordashUrl, kind: "secondary" },
];

const buildDefaultMenuSpecials = (): LocationMenuSpecials => ({
  title: "Menu & Specials",
  items: [
    {
      title: "Crispy flight",
      body: "Three heat levels of Nashville-style wings with neon citrus spritzers.",
      tag: "Flagship",
      cta: { label: "Explore full menu", href: routes.menu },
    },
    {
      title: "Charred share board",
      body: "Smoked cheese, pickled veggies, and citrus slaw for crews of four.",
      cta: { label: "Explore full menu", href: routes.menu },
    },
    {
      title: "Late-night pours",
      body: "$10 pours drop after midnight while the patio lights pulse.",
      tag: "Late Night",
      cta: { label: "Explore full menu", href: routes.menu },
    },
  ],
});

const buildDefaultAbout = (location: Location): LocationAboutSection => ({
  title: "About this coop",
  body: `Expect bold pours, curated playlists, and crews that stay neon-bright around ${location.city}.`,
  media: location.heroMedia
    ? { src: location.heroMedia.src, alt: location.heroMedia.alt }
    : {
        src: "/assets/home/slide-03/official_Food_images/for-the-table/brisket-frito-pie.jpg",
        alt: "Glowing shareable board",
      },
  cta: { label: `Order Now — ${location.name}`, href: location.orderWebsiteUrl },
});

const buildDefaultInfo = (location: Location): LocationInfo => {
  const today = location.hours[0];
  const addressSegments = [location.address1, location.address2].filter(Boolean);
  const bullets: LocationInfoBullet[] = [
    {
      label: "Hours",
      value: `${today.label} · ${today.open} – ${today.close}${today.note ? ` · ${today.note}` : ""}`,
    },
    {
      label: "Address",
      value: `${addressSegments.join(", ")}, ${location.city}, ${location.state} ${location.zip}`,
    },
  ];

  if (location.phone) {
    bullets.push({ label: "Phone", value: location.phone });
  }

  if (location.tagline) {
    bullets.push({ label: "Notes", value: location.tagline });
  }

  return {
    title: `${location.city} location info`,
    bullets,
    mapTeaser: {
      src: "/assets/home/backgg.png",
      alt: `${location.name} abstract map texture`,
    },
  };
};

const buildDefaultGallery = (): LocationGallerySection => ({
  title: "Photo gallery",
  items: defaultGalleryItems,
});

const buildDefaultCtaStrip = (location: Location) => ({
  headline: "Don’t Wait — Celebrate Every Day.",
  buttons: [
    { label: "Order Now", href: location.orderWebsiteUrl, kind: "primary" },
    { label: "Book a Party", href: routes.catering, kind: "secondary" },
  ],
});

const buildDefaultDetails = (location: Location): LocationDetailsPageData => ({
  location,
  hero: {
    headline: location.name,
    subhead: location.tagline,
    primaryCtas: buildHeroCtas(location),
  },
  stickyTabs,
  info: buildDefaultInfo(location),
  menuSpecials: buildDefaultMenuSpecials(),
  about: buildDefaultAbout(location),
  gallery: buildDefaultGallery(),
  ctaStrip: buildDefaultCtaStrip(location),
});

const locationList: Location[] = [
  {
    id: "nashville-downtown",
    slug: "nashville-downtown",
    name: "Party Fowl Downtown Nashville",
    address1: "152 Eleventh Ave S",
    address2: "Suite 102",
    city: "Nashville",
    state: "TN",
    zip: "37203",
    phone: "(615) 555-0101",
    lat: 36.1584,
    lng: -86.7769,
    hours: [
      { label: "Today", open: "11:00 AM", close: "2:00 AM", note: "Late-night DJs + patio glow" },
      { label: "Mon–Thu", open: "11:00 AM", close: "2:00 AM" },
      { label: "Fri–Sat", open: "11:00 AM", close: "3:00 AM" },
      { label: "Sun", open: "11:00 AM", close: "11:00 PM" },
    ],
    orderWebsiteUrl: "https://order.partyfowl.com/nashville-downtown",
    doordashUrl: "https://www.doordash.com/store/party-fowl-nashville-downtown",
    tags: ["Flagship", "Late Night", "Patio"],
    featured: true,
    heroMedia: {
      src: "/assets/home/slide-03/official_Food_images/nashville-hot-chicken/hot-chicken-poutine.jpg",
      alt: "Neon-lit hot chicken flight",
      kind: "image",
    },
    tagline: "Skyline pours & neon glow",
  },
  {
    id: "nashville-east",
    slug: "nashville-east",
    name: "Party Fowl East Nashville",
    address1: "101 Woodland St",
    address2: "Inside Eastside Market",
    city: "Nashville",
    state: "TN",
    zip: "37206",
    phone: "(615) 555-0102",
    lat: 36.1240,
    lng: -86.7611,
    hours: [
      { label: "Today", open: "11:30 AM", close: "1:00 AM", note: "Murals glow late" },
      { label: "Mon–Thu", open: "11:30 AM", close: "1:00 AM" },
      { label: "Fri–Sat", open: "11:30 AM", close: "2:00 AM" },
      { label: "Sun", open: "10:00 AM", close: "10:00 PM" },
    ],
    orderWebsiteUrl: "https://order.partyfowl.com/nashville-east",
    doordashUrl: "https://www.doordash.com/store/party-fowl-nashville-east",
    tags: ["Murals", "Community Pick-Up"],
    heroMedia: {
      src: "/assets/home/slide-03/official_Food_images/handhelds/cowboy-burger.jpg",
      alt: "Cowboy burger with neon pickles",
      kind: "image",
    },
    tagline: "Mural-lit pours + community grit",
  },
  {
    id: "franklin",
    slug: "franklin",
    name: "Party Fowl Franklin",
    address1: "1001 Sevier Ct",
    city: "Franklin",
    state: "TN",
    zip: "37064",
    phone: "(615) 555-0103",
    lat: 35.9251,
    lng: -86.8689,
    hours: [
      { label: "Today", open: "11:00 AM", close: "12:00 AM", note: "Porch seating + playlist" },
      { label: "Mon–Thu", open: "11:00 AM", close: "12:00 AM" },
      { label: "Fri–Sat", open: "11:00 AM", close: "12:30 AM" },
      { label: "Sun", open: "10:00 AM", close: "10:00 PM" },
    ],
    orderWebsiteUrl: "https://order.partyfowl.com/franklin",
    doordashUrl: "https://www.doordash.com/store/party-fowl-franklin",
    tags: ["Historic", "Family Friendly"],
    heroMedia: {
      src: "/assets/home/slide-03/official_Food_images/handhelds/triple-dog-dare-smashburger.jpg",
      alt: "Smashburger with neon citrus",
      kind: "image",
    },
    tagline: "Porch nights with a neon sheen",
  },
  {
    id: "brentwood",
    slug: "brentwood",
    name: "Party Fowl Brentwood",
    address1: "1501 Galleria Blvd",
    address2: "Suite 210",
    city: "Brentwood",
    state: "TN",
    zip: "37027",
    phone: "(615) 555-0104",
    lat: 36.0331,
    lng: -86.7827,
    hours: [
      { label: "Today", open: "11:00 AM", close: "1:00 AM", note: "Cocktail lounge on the patio" },
      { label: "Mon–Thu", open: "11:00 AM", close: "1:00 AM" },
      { label: "Fri–Sat", open: "11:00 AM", close: "2:00 AM" },
    ],
    orderWebsiteUrl: "https://order.partyfowl.com/brentwood",
    doordashUrl: "https://www.doordash.com/store/party-fowl-brentwood",
    tags: ["Upscale", "Patio"],
    heroMedia: {
      src: "/assets/home/slide-03/official_Food_images/handhelds/cuban-sandwich.jpg",
      alt: "Cuban sandwich with neon garnish",
      kind: "image",
    },
    tagline: "Upscale pours beside the shops",
  },
  {
    id: "murfreesboro",
    slug: "murfreesboro",
    name: "Party Fowl Murfreesboro",
    address1: "1325 SE Broad St",
    city: "Murfreesboro",
    state: "TN",
    zip: "37130",
    phone: "(615) 555-0105",
    lat: 35.8456,
    lng: -86.3903,
    hours: [
      { label: "Today", open: "11:00 AM", close: "11:00 PM" },
      { label: "Mon–Thu", open: "11:00 AM", close: "11:00 PM" },
      { label: "Fri–Sat", open: "11:00 AM", close: "1:30 AM" },
      { label: "Sun", open: "10:00 AM", close: "10:00 PM" },
    ],
    orderWebsiteUrl: "https://order.partyfowl.com/murfreesboro",
    doordashUrl: "https://www.doordash.com/store/party-fowl-murfreesboro",
    tags: ["Students", "Drive-Thru"],
    heroMedia: {
      src: "/assets/home/slide-03/official_Food_images/for-the-table/brisket-frito-pie.jpg",
      alt: "Brisket frito pie with neon sauce",
      kind: "image",
    },
    tagline: "Late-night study fuel",
  },
  {
    id: "hendersonville",
    slug: "hendersonville",
    name: "Party Fowl Hendersonville",
    address1: "121 Sawyer Brown Rd",
    city: "Hendersonville",
    state: "TN",
    zip: "37075",
    phone: "(615) 555-0106",
    lat: 36.3040,
    lng: -86.6208,
    hours: [
      { label: "Today", open: "11:00 AM", close: "12:00 AM", note: "Lakefront patio" },
      { label: "Mon–Thu", open: "11:00 AM", close: "12:00 AM" },
      { label: "Fri–Sat", open: "11:00 AM", close: "1:30 AM" },
    ],
    orderWebsiteUrl: "https://order.partyfowl.com/hendersonville",
    doordashUrl: "https://www.doordash.com/store/party-fowl-hendersonville",
    tags: ["Lakefront", "Family Friendly"],
    heroMedia: {
      src: "/assets/home/slide-03/official_Food_images/handhelds/crispy-chicken-caesar-wrap.jpg",
      alt: "Crispy chicken Caesar wrap",
      kind: "image",
    },
    tagline: "Sunset porch + tiki pours",
  },
  {
    id: "spring-hill",
    slug: "spring-hill",
    name: "Party Fowl Spring Hill",
    address1: "2030 Columbia Pike",
    city: "Spring Hill",
    state: "TN",
    zip: "37174",
    phone: "(615) 555-0107",
    lat: 35.6415,
    lng: -86.8100,
    hours: [
      { label: "Today", open: "11:00 AM", close: "12:00 AM", note: "Drive-thru + dine-in" },
      { label: "Mon–Thu", open: "11:00 AM", close: "12:00 AM" },
      { label: "Fri–Sat", open: "11:00 AM", close: "1:30 AM" },
    ],
    orderWebsiteUrl: "https://order.partyfowl.com/spring-hill",
    doordashUrl: "https://www.doordash.com/store/party-fowl-spring-hill",
    tags: ["Suburban", "Drive-Thru"],
    heroMedia: {
      src: "/assets/home/slide-03/official_Food_images/handhelds/boneless-basket.jpg",
      alt: "Boneless wings in a neon basket",
      kind: "image",
    },
    tagline: "Cruise-out neon takeout hub",
  },
  {
    id: "clarksville",
    slug: "clarksville",
    name: "Party Fowl Clarksville",
    address1: "801 Warfield Blvd",
    city: "Clarksville",
    state: "TN",
    zip: "37040",
    phone: "(931) 555-0108",
    lat: 36.5298,
    lng: -87.3590,
    hours: [
      { label: "Today", open: "11:00 AM", close: "11:00 PM" },
      { label: "Mon–Thu", open: "11:00 AM", close: "11:00 PM" },
      { label: "Fri–Sat", open: "11:00 AM", close: "1:00 AM" },
    ],
    orderWebsiteUrl: "https://order.partyfowl.com/clarksville",
    doordashUrl: "https://www.doordash.com/store/party-fowl-clarksville",
    tags: ["Drive-Thru", "Community"],
    heroMedia: {
      src: "/assets/home/slide-03/official_Food_images/sides/fried-cheese-curds.jpg",
      alt: "Fried cheese curds with dipping sauce",
      kind: "image",
    },
    tagline: "Riverside crew hub",
  },
  {
    id: "chattanooga-northshore",
    slug: "chattanooga-northshore",
    name: "Party Fowl North Shore Chattanooga",
    address1: "311 Market St",
    address2: "Suite 208",
    city: "Chattanooga",
    state: "TN",
    zip: "37405",
    phone: "(423) 555-0109",
    lat: 35.0456,
    lng: -85.3097,
    hours: [
      { label: "Today", open: "11:00 AM", close: "1:00 AM", note: "Riverfront patio" },
      { label: "Mon–Thu", open: "11:00 AM", close: "1:00 AM" },
      { label: "Fri–Sat", open: "11:00 AM", close: "2:30 AM" },
    ],
    orderWebsiteUrl: "https://order.partyfowl.com/chattanooga-northshore",
    doordashUrl: "https://www.doordash.com/store/party-fowl-chattanooga-northshore",
    tags: ["Riverfront", "Patio"],
    featured: true,
    heroMedia: {
      src: "/assets/home/slide-03/official_Food_images/tasty-treats/hot-chicken-beignets.jpg",
      alt: "Hot chicken beignets under neon",
      kind: "image",
    },
    tagline: "Riverfront neon nights",
  },
  {
    id: "knoxville",
    slug: "knoxville",
    name: "Party Fowl Knoxville",
    address1: "201 S Gay St",
    city: "Knoxville",
    state: "TN",
    zip: "37902",
    phone: "(865) 555-0110",
    lat: 35.9606,
    lng: -83.9207,
    hours: [
      { label: "Today", open: "11:00 AM", close: "12:00 AM" },
      { label: "Mon–Thu", open: "11:00 AM", close: "12:00 AM" },
      { label: "Fri–Sat", open: "11:00 AM", close: "1:30 AM" },
    ],
    orderWebsiteUrl: "https://order.partyfowl.com/knoxville",
    doordashUrl: "https://www.doordash.com/store/party-fowl-knoxville",
    tags: ["City Center", "Late Night"],
    featured: true,
    heroMedia: {
      src: "/assets/home/slide-03/official_Food_images/handhelds/not-so-poboy.jpg",
      alt: "Poboy sandwich with neon backdrop",
      kind: "image",
    },
    tagline: "Riverwalk energy + after-dark heat",
  },
  {
    id: "lexington",
    slug: "lexington",
    name: "Party Fowl Lexington",
    address1: "1000 S Broadway",
    city: "Lexington",
    state: "KY",
    zip: "40508",
    phone: "(859) 555-0111",
    lat: 38.0406,
    lng: -84.5037,
    hours: [
      { label: "Today", open: "11:00 AM", close: "11:00 PM", note: "Derby pours + mint juleps" },
      { label: "Mon–Thu", open: "11:00 AM", close: "11:00 PM" },
      { label: "Fri–Sat", open: "11:00 AM", close: "1:00 AM" },
    ],
    orderWebsiteUrl: "https://order.partyfowl.com/lexington",
    doordashUrl: "https://www.doordash.com/store/party-fowl-lexington",
    tags: ["College Town", "Drive-Thru"],
    heroMedia: {
      src: "/assets/home/slide-03/official_Food_images/handhelds/smoked-gouda-turkey-burger.jpg",
      alt: "Smoked gouda turkey burger",
      kind: "image",
    },
    tagline: "Derby city pours with drive-thru flips",
  },
  {
    id: "huntsville",
    slug: "huntsville",
    name: "Party Fowl Huntsville",
    address1: "1801 University Dr NW",
    city: "Huntsville",
    state: "AL",
    zip: "35801",
    phone: "(256) 555-0112",
    lat: 34.731,
    lng: -86.5861,
    hours: [
      { label: "Today", open: "11:00 AM", close: "12:00 AM", note: "Rocket City glow" },
      { label: "Mon–Thu", open: "11:00 AM", close: "12:00 AM" },
      { label: "Fri–Sat", open: "11:00 AM", close: "1:30 AM" },
    ],
    orderWebsiteUrl: "https://order.partyfowl.com/huntsville",
    doordashUrl: "https://www.doordash.com/store/party-fowl-huntsville",
    tags: ["Innovation", "Family Friendly"],
    heroMedia: {
      src: "/assets/home/slide-03/official_Food_images/handhelds/chicken-tender-3.jpg",
      alt: "Chicken tenders with neon glint",
      kind: "image",
    },
    tagline: "Rocket City glow for the family crew",
  },
];

const detailOverrides: Record<string, Partial<LocationDetailsPageData>> = {
  "nashville-downtown": {
    hero: {
      headline: "Downtown neon flagship",
      subhead: "Skyline pours, rooftop DJs, and patio risers keep every night bright.",
    },
    info: {
      title: "Downtown coordinates",
      bullets: [
        {
          label: "Hours",
          value: "Mon–Thu 11:00 AM – 2:00 AM • Fri–Sat 11:00 AM – 3:00 AM • Sun 11:00 AM – 11:00 PM",
        },
        {
          label: "Address",
          value: "152 Eleventh Ave S, Suite 102, Nashville, TN 37203",
        },
        { label: "Phone", value: "(615) 555-0101" },
        { label: "Notes", value: "Reserve the skyline patio riser for neon-night celebrations." },
      ],
      mapTeaser: {
        src: "/assets/home/backgg.png",
        alt: "Downtown Nashville abstract map texture",
      },
    },
    menuSpecials: {
      title: "Flagship menu & specials",
      items: [
        {
          title: "Skyline Flight",
          body: "Three heat levels paired with neon spritzers and citrus smoke.",
          tag: "Featured",
          cta: { label: "Explore full menu", href: routes.menu },
        },
        {
          title: "Neon Share Board",
          body: "Charred cheeses, citrus pickles, and cured bites for the skyline crew.",
          cta: { label: "Explore full menu", href: routes.menu },
        },
        {
          title: "Late Night Pour Ritual",
          body: "$10 pours after midnight while the DJ keeps the patio glowing.",
          tag: "Late Night",
          cta: { label: "Explore full menu", href: routes.menu },
        },
      ],
    },
    about: {
      title: "Flagship downtown energy",
      body: "Two stories of glow-lit tables, DJs, and artful cocktails that mirror the skyline.",
      media: {
        src: "/assets/home/slide-03/official_Food_images/for-the-table/brisket-frito-pie.jpg",
        alt: "Brisket frito pie with neon garnish",
      },
    },
    gallery: {
      title: "Downtown gallery",
      items: [
        {
          src: "/assets/home/slide-03/official_Food_images/nashville-hot-chicken/hot-chicken-poutine.jpg",
          alt: "Neon-lit hot chicken flight",
          caption: "Featured downtown flight",
        },
        {
          src: "/assets/home/slide-03/official_Food_images/tasty-treats/hot-chicken-beignets.jpg",
          alt: "Hot chicken beignets with citrus dust",
          caption: "Late-night dessert drop",
        },
        {
          src: "/assets/home/slide-03/official_Food_images/sides/side-salad.jpg",
          alt: "Bright side salad under neon",
          caption: "Patio porch plates",
        },
      ],
    },
  },
  "nashville-east": {
    hero: {
      headline: "East Nashville electric",
      subhead: "Murals, back-alley patios, and community pours.",
    },
    info: {
      title: "Eastside beat",
      bullets: [
        {
          label: "Hours",
          value: "Mon–Thu 11:30 AM – 1:00 AM • Fri–Sat 11:30 AM – 2:00 AM • Sun 10:00 AM – 10:00 PM",
        },
        {
          label: "Address",
          value: "101 Woodland St, Inside Eastside Market, Nashville, TN 37206",
        },
        { label: "Phone", value: "(615) 555-0102" },
        { label: "Notes", value: "Murals, patio swings, and community pours every night." },
      ],
      mapTeaser: {
        src: "/assets/home/backgg.png",
        alt: "East Nashville abstract map texture",
      },
    },
    menuSpecials: {
      title: "Eastside flavors",
      items: [
        {
          title: "Mural Flight",
          body: "Hot honey, citrus, and neon spritzers built for the mural crowd.",
          tag: "Murals",
          cta: { label: "Explore full menu", href: routes.menu },
        },
        {
          title: "Community Share",
          body: "Smoked boards with pickled wings and porch-side slaws.",
          cta: { label: "Explore full menu", href: routes.menu },
        },
        {
          title: "Spritz Deck",
          body: "Rotating spritzers drop nightly with live porch performers.",
          tag: "Drink",
          cta: { label: "Explore full menu", href: routes.menu },
        },
      ],
    },
    about: {
      title: "Murals + backyard energy",
      body: "This mural-wrapped coop keeps the windows open late for porch sets and craft pours.",
      media: {
        src: "/assets/home/slide-03/official_Food_images/for-the-table/chips-queso.jpg",
        alt: "Chips and queso under neon lights",
      },
    },
    gallery: {
      title: "Eastside gallery",
      items: [
        {
          src: "/assets/home/slide-03/official_Food_images/handhelds/cowboy-burger.jpg",
          alt: "Cowboy burger with neon pickles",
          caption: "Patio-born smash",
        },
        {
          src: "/assets/home/slide-03/official_Food_images/handhelds/not-so-poboy.jpg",
          alt: "Poboy sandwich with fries",
          caption: "Eastside night drive",
        },
        {
          src: "/assets/home/slide-03/official_Food_images/for-the-table/chicken-quesadilla.jpg",
          alt: "Chicken quesadilla halves",
          caption: "Community board",
        },
      ],
    },
  },
  franklin: {
    hero: {
      headline: "Franklin porch & picks",
      subhead: "Historic main street energy with porch-friendly pours.",
    },
    info: {
      title: "Franklin porch notes",
      bullets: [
        {
          label: "Hours",
          value: "Mon–Thu 11:00 AM – 12:00 AM • Fri–Sat 11:00 AM – 12:30 AM • Sun 10:00 AM – 10:00 PM",
        },
        { label: "Address", value: "1001 Sevier Ct, Franklin, TN 37064" },
        { label: "Phone", value: "(615) 555-0103" },
        { label: "Notes", value: "Porch seating + late-night vibes near Main Street." },
      ],
    },
    menuSpecials: {
      title: "Southern picks",
      items: [
        {
          title: "Porch Flight",
          body: "Three heat levels served with porch slaw and citrus wash.",
          tag: "Flagship",
          cta: { label: "Explore full menu", href: routes.menu },
        },
        {
          title: "Main Street Board",
          body: "Smoked meats, pickles, and lettuce wraps for crews of four.",
          cta: { label: "Explore full menu", href: routes.menu },
        },
        {
          title: "Sunset Spritz",
          body: "Canned spritz combos for lingering porch glow.",
          tag: "Cocktails",
          cta: { label: "Explore full menu", href: routes.menu },
        },
      ],
    },
    about: {
      title: "Portrait of Franklin nights",
      body: "A porch-esque dining room where craft pours and fried flights meet downtown charm.",
      media: {
        src: "/assets/home/slide-03/official_Food_images/for-the-table/homemade-pimento-cheese.jpg",
        alt: "Pimento cheese board under neon",
      },
    },
    gallery: {
      title: "Franklin gallery",
      items: [
        {
          src: "/assets/home/slide-03/official_Food_images/handhelds/smoked-gouda-turkey-burger.jpg",
          alt: "Smoked gouda turkey burger",
          caption: "Porch-ready smash",
        },
        {
          src: "/assets/home/slide-03/official_Food_images/for-the-table/brisket-frito-pie.jpg",
          alt: "Brisket frito pie with neon glow",
          caption: "Southern share",
        },
        {
          src: "/assets/home/slide-03/official_Food_images/sides/fried-cheese-curds.jpg",
          alt: "Fried cheese curds with dipping sauce",
          caption: "Late-night bite",
        },
      ],
    },
  },
  knoxville: {
    hero: {
      headline: "Knoxville riverfront pulse",
      subhead: "Volunteer Landing energy with after-dark pours.",
    },
    info: {
      title: "Knoxville intel",
      bullets: [
        {
          label: "Hours",
          value: "Mon–Thu 11:00 AM – 12:00 AM • Fri–Sat 11:00 AM – 1:30 AM",
        },
        { label: "Address", value: "201 S Gay St, Knoxville, TN 37902" },
        { label: "Phone", value: "(865) 555-0110" },
        { label: "Notes", value: "Riverwalk views and rooftop glow after dark." },
      ],
    },
    menuSpecials: {
      title: "Volunteer favorites",
      items: [
        {
          title: "Volunteer Flight",
          body: "Three heat levels with citrus wash for late-night crews.",
          tag: "Late Night",
          cta: { label: "Explore full menu", href: routes.menu },
        },
        {
          title: "Riverboard Share",
          body: "Charred boards built for skyline reflections.",
          cta: { label: "Explore full menu", href: routes.menu },
        },
        {
          title: "Nightfall Spritz",
          body: "Sparkling spritzers keep the Patio glow alive.",
          tag: "Cocktails",
          cta: { label: "Explore full menu", href: routes.menu },
        },
      ],
    },
    about: {
      title: "Volunteer Landing energy",
      body: "Riverwalk hang where late-night plates pair with downtown views.",
      media: {
        src: "/assets/home/slide-03/official_Food_images/handhelds/not-so-poboy.jpg",
        alt: "Poboy sandwich and fries",
      },
    },
    gallery: {
      title: "Knoxville gallery",
      items: [
        {
          src: "/assets/home/slide-03/official_Food_images/handhelds/not-so-poboy.jpg",
          alt: "Poboy sandwich with neon light",
          caption: "Riverwalk savor",
        },
        {
          src: "/assets/home/slide-03/official_Food_images/for-the-table/brisket-frito-pie.jpg",
          alt: "Brisket board with neon sauce",
          caption: "Volunteer share",
        },
        {
          src: "/assets/home/slide-03/official_Food_images/tasty-treats/hot-chicken-beignets.jpg",
          alt: "Hot chicken beignets with citrus dust",
          caption: "Late-night finish",
        },
      ],
    },
  },
  lexington: {
    hero: {
      headline: "Lexington horse-country pulse",
      subhead: "Bourbon-spiked pours for derby city crews.",
    },
    info: {
      title: "Lexington intel",
      bullets: [
        {
          label: "Hours",
          value: "Mon–Thu 11:00 AM – 11:00 PM • Fri–Sat 11:00 AM – 1:00 AM",
        },
        { label: "Address", value: "1000 S Broadway, Lexington, KY 40508" },
        { label: "Phone", value: "(859) 555-0111" },
        { label: "Notes", value: "Derby pours and mint julep-inspired flights." },
      ],
    },
    menuSpecials: {
      title: "Derby city pours",
      items: [
        {
          title: "Derby Flight",
          body: "Mint-honey hot honey flight with bourbon citrus.",
          tag: "Featured",
          cta: { label: "Explore full menu", href: routes.menu },
        },
        {
          title: "Bluegrass Board",
          body: "Charred board with bourbon glaze and citrus pickles.",
          cta: { label: "Explore full menu", href: routes.menu },
        },
        {
          title: "Mint Julep Pour",
          body: "Sparkling mint pours keep the crowd riding the rails.",
          tag: "Cocktails",
          cta: { label: "Explore full menu", href: routes.menu },
        },
      ],
    },
    about: {
      title: "Mint julep energy",
      body: "Bluegrass city coop with bourbon-forward pours and drive-thru comfort.",
      media: {
        src: "/assets/home/slide-03/official_Food_images/handhelds/smoked-gouda-turkey-burger.jpg",
        alt: "Smoked gouda turkey burger",
      },
    },
    gallery: {
      title: "Lexington gallery",
      items: [
        {
          src: "/assets/home/slide-03/official_Food_images/handhelds/smoked-gouda-turkey-burger.jpg",
          alt: "Smoked gouda turkey burger with neon glow",
          caption: "Derby mash",
        },
        {
          src: "/assets/home/slide-03/official_Food_images/for-the-table/chicken-quesadilla.jpg",
          alt: "Chicken quesadilla halves",
          caption: "Board heat",
        },
        {
          src: "/assets/home/slide-03/official_Food_images/sides/fried-cheese-curds.jpg",
          alt: "Fried cheese curds",
          caption: "Crowd favorite",
        },
      ],
    },
  },
  "chattanooga-northshore": {
    hero: {
      headline: "North Shore river glow",
      subhead: "Riverfront patio pours with glowing shareables.",
    },
    info: {
      title: "North Shore intel",
      bullets: [
        {
          label: "Hours",
          value: "Mon–Thu 11:00 AM – 1:00 AM • Fri–Sat 11:00 AM – 2:30 AM",
        },
        { label: "Address", value: "311 Market St, Suite 208, Chattanooga, TN 37405" },
        { label: "Phone", value: "(423) 555-0109" },
        { label: "Notes", value: "Riverfront patio on the north shore with neon glow." },
      ],
    },
    menuSpecials: {
      title: "Riverfront specials",
      items: [
        {
          title: "Riverfront Flight",
          body: "Neon-dipped wings meant for the riverwalk crew.",
          tag: "Patio",
          cta: { label: "Explore full menu", href: routes.menu },
        },
        {
          title: "Glow Share",
          body: "Charred board with citrus slaw that mirrors the water lights.",
          cta: { label: "Explore full menu", href: routes.menu },
        },
        {
          title: "Neon Pour",
          body: "After-dark pours with glowing stirrers and chilled citrus.",
          tag: "Late Night",
          cta: { label: "Explore full menu", href: routes.menu },
        },
      ],
    },
    about: {
      title: "Riverfront hang",
      body: "North Shore hang serving river-view neon nights with glowing shareables.",
      media: {
        src: "/assets/home/slide-03/official_Food_images/for-the-table/chicken-quesadilla.jpg",
        alt: "Chicken quesadilla under soft light",
      },
    },
    gallery: {
      title: "North Shore gallery",
      items: [
        {
          src: "/assets/home/slide-03/official_Food_images/tasty-treats/hot-chicken-beignets.jpg",
          alt: "Hot chicken beignets on a plate",
          caption: "Riverfront dessert",
        },
        {
          src: "/assets/home/slide-03/official_Food_images/for-the-table/chips-queso.jpg",
          alt: "Chips and queso with neon glow",
          caption: "Glow share",
        },
        {
          src: "/assets/home/slide-03/official_Food_images/handhelds/cuban-sandwich.jpg",
          alt: "Cuban sandwich with sides",
          caption: "Riverfront handheld",
        },
      ],
    },
  },
};

export const locationDetailsPageData: Record<string, LocationDetailsPageData> = locationList.reduce(
  (acc, location) => {
    const base = buildDefaultDetails(location);
    const override = detailOverrides[location.slug];

    if (!override) {
      acc[location.slug] = base;
      return acc;
    }

    acc[location.slug] = {
      ...base,
      ...override,
      hero: override.hero ? { ...base.hero, ...override.hero } : base.hero,
      info: override.info ? { ...base.info, ...override.info } : base.info,
      menuSpecials: override.menuSpecials ?? base.menuSpecials,
      about: override.about ? { ...base.about, ...override.about } : base.about,
      gallery: override.gallery ?? base.gallery,
      ctaStrip: override.ctaStrip ? { ...base.ctaStrip, ...override.ctaStrip } : base.ctaStrip,
    };

    return acc;
  },
  {} as Record<string, LocationDetailsPageData>,
);

export const locationsPageData: LocationsPageData = {
  headline: "Locations",
  headlineLines: ["LOCATIONS", "NASHVILLE & BEYOND"],
  subhead: "Filter by city, ZIP, or let your phone lock in the closest coop.",
  filter: {
    placeholderCity: "City, e.g. Nashville",
    placeholderZip: "ZIP code",
    useMyLocationLabel: "Use My Location",
    clearLabel: "Clear filters",
  },
  locations: locationList,
};
