export type Product = {
  id: string;
  name: string;
  collection: string;
  price: string;
  carat: string;
  metal: string;
  tag: string;
  accent: string;
};

export const products: Product[] = [
  {
    id: "eternity-solitaire",
    name: "Eternity Solitaire",
    collection: "Signature",
    price: "$24,800",
    carat: "2.4ct",
    metal: "18k Yellow Gold",
    tag: "Bestseller",
    accent: "#f0dd97",
  },
  {
    id: "aurora-halo",
    name: "Aurora Halo",
    collection: "Celestial",
    price: "$31,200",
    carat: "3.1ct",
    metal: "18k Rose Gold",
    tag: "New",
    accent: "#f3c6a5",
  },
  {
    id: "imperial-pavé",
    name: "Imperial Pavé",
    collection: "Heritage",
    price: "$42,500",
    carat: "4.0ct",
    metal: "Platinum & Gold",
    tag: "Limited",
    accent: "#e9e7e2",
  },
  {
    id: "midnight-emerald",
    name: "Midnight Emerald",
    collection: "Rare Stones",
    price: "$58,900",
    carat: "5.2ct",
    metal: "18k White Gold",
    tag: "Atelier",
    accent: "#3ddc97",
  },
];

export type GalleryItem = {
  id: string;
  name: string;
  detail: string;
  span: string;
  hue: string;
};

export const gallery: GalleryItem[] = [
  { id: "g1", name: "Solstice", detail: "Round Brilliant · 2.0ct", span: "md:col-span-2 md:row-span-2", hue: "from-gold-500/30" },
  { id: "g2", name: "Vesper", detail: "Emerald Cut · 1.8ct", span: "", hue: "from-rose-300/25" },
  { id: "g3", name: "Lumière", detail: "Oval Halo · 2.6ct", span: "", hue: "from-amber-200/25" },
  { id: "g4", name: "Reverie", detail: "Pear Solitaire · 3.0ct", span: "md:col-span-2", hue: "from-gold-300/25" },
  { id: "g5", name: "Aria", detail: "Cushion Pavé · 2.2ct", span: "", hue: "from-emerald-300/20" },
  { id: "g6", name: "Celeste", detail: "Marquise · 1.9ct", span: "", hue: "from-sky-200/20" },
];

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "The moment I opened the box, time stopped. Aurelia didn't just craft a ring — they captured a feeling and set it in gold.",
    name: "Isabella Moreau",
    role: "Collector · Paris",
  },
  {
    id: "t2",
    quote:
      "Every facet catches the light like it was made for her hand alone. The configurator made the design feel deeply personal.",
    name: "James Whitlock",
    role: "Private Client · London",
  },
  {
    id: "t3",
    quote:
      "Unmatched craftsmanship. The virtual try-on convinced me, but holding it confirmed Aurelia is in a class of its own.",
    name: "Naomi Tanaka",
    role: "Art Director · Tokyo",
  },
  {
    id: "t4",
    quote:
      "From the first sketch to the final polish, the atelier treated my commission like a masterpiece. Truly eternal.",
    name: "Aria Castellano",
    role: "Patron · Milan",
  },
];

export type TimelineEntry = {
  year: string;
  title: string;
  body: string;
};

export const timeline: TimelineEntry[] = [
  {
    year: "1924",
    title: "The First Flame",
    body: "Founded in a small Florentine atelier, Aurelia begins shaping gold by hand under candlelight.",
  },
  {
    year: "1968",
    title: "The Eternal Cut",
    body: "Our master jewelers pioneer a 73-facet brilliant cut engineered to maximize fire and scintillation.",
  },
  {
    year: "1999",
    title: "House of Light",
    body: "The maison opens its flagship salon, blending heritage craftsmanship with cinematic presentation.",
  },
  {
    year: "2024",
    title: "Crafted for Eternity",
    body: "Aurelia unveils a digital atelier — design, configure, and try on a masterpiece from anywhere.",
  },
];

export type MetalOption = {
  id: string;
  name: string;
  color: string;
  emissive: string;
};

export const metals: MetalOption[] = [
  { id: "yellow", name: "Yellow Gold", color: "#e6b422", emissive: "#5a4410" },
  { id: "rose", name: "Rose Gold", color: "#e8a987", emissive: "#5c2f20" },
  { id: "white", name: "White Gold", color: "#e9e7e2", emissive: "#3a3a3a" },
  { id: "champagne", name: "Champagne", color: "#f0dd97", emissive: "#5a4d1f" },
];

export type GemOption = {
  id: string;
  name: string;
  color: string;
};

export const gems: GemOption[] = [
  { id: "diamond", name: "Diamond", color: "#ffffff" },
  { id: "ruby", name: "Ruby", color: "#e0115f" },
  { id: "emerald", name: "Emerald", color: "#2ee6a0" },
  { id: "sapphire", name: "Sapphire", color: "#3b6fe0" },
];

export const navLinks = [
  { label: "Collection", href: "#collection" },
  { label: "Atelier", href: "#story" },
  { label: "Configure", href: "#configurator" },
  { label: "Try-On", href: "#try-on" },
  { label: "Book", href: "#booking" },
];
