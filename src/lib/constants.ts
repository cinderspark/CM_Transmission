export const BUSINESS = {
  name: "CM Transmission & Auto Services",
  legalName: "CM Transmission & Auto Services",
  phone: "+12147833487",
  phoneDisplay: "(214) 783-3487",
  phoneHref: "tel:+12147833487",
  email: "service@cmtransmission.com",
  address: {
    street: "1432 N Belt Line Rd",
    city: "Irving",
    state: "TX",
    zip: "75061",
    country: "US",
    full: "1432 N Belt Line Rd, Irving, TX 75061",
  },
  geo: {
    latitude: 32.829873,
    longitude: -96.992959,
  },
  hours: [
    { day: "Monday", opens: "08:00", closes: "18:00" },
    { day: "Tuesday", opens: "08:00", closes: "18:00" },
    { day: "Wednesday", opens: "08:00", closes: "18:00" },
    { day: "Thursday", opens: "08:00", closes: "18:00" },
    { day: "Friday", opens: "08:00", closes: "18:00" },
    { day: "Saturday", opens: "09:00", closes: "15:00" },
    { day: "Sunday", closed: true },
  ],
  hoursDisplay: {
    weekdays: "Mon–Fri: 8 AM – 6 PM",
    saturday: "Sat: 9 AM – 3 PM",
    sunday: "Sun: Closed",
  },
  serviceAreas: [
    "Irving",
    "Dallas",
    "Grand Prairie",
    "Euless",
    "Bedford",
    "Arlington",
    "Farmers Branch",
    "Grapevine",
    "Las Colinas",
    "Valley Ranch",
  ],
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=CM+Transmission+1432+N+Belt+Line+Rd+Irving+TX+75061",
  priceRange: "$$",
} as const;

/** Static assets under public/images — served from site root (never include "public" in paths). */
export const ASSETS = {
  logo: "/images/logo.png",
  ogImage: "/images/preview.webp",
  heroBackground: "/images/preview (4).webp",
  shopGallery: [
    "/images/preview.webp",
    "/images/preview (1).webp",
    "/images/preview (2).webp",
    "/images/preview (3).webp",
    "/images/preview (4).webp",
    "/images/preview (5).webp",
    "/images/preview (6).webp",
    "/images/preview (7).webp",
    "/images/preview (8).webp",
    "/images/preview (9).webp",
  ] as const,
} as const;

export const SERVICES = [
  {
    id: "transmission-flush",
    title: "Transmission Flush & Service",
    short: "Extend transmission life with professional fluid exchange.",
    keywords: ["transmission repair near me", "transmission flush Irving"],
    icon: "cog",
    image: "/images/preview.webp",
  },
  {
    id: "brake-pads",
    title: "Brake Pad Replacement",
    short: "Stop safely with OEM-quality pads and precision installs.",
    keywords: ["brake service", "affordable brake maintenance"],
    icon: "disc",
    image: "/images/preview (1).webp",
  },
  {
    id: "oil-change",
    title: "Synthetic Oil Change",
    short: "Full-synthetic service to protect your engine under DFW heat.",
    keywords: ["oil change near me", "synthetic oil change Irving"],
    icon: "droplet",
    image: "/images/preview (2).webp",
  },
  {
    id: "check-engine",
    title: "Check Engine Light Diagnostics",
    short: "Advanced scan tools to pinpoint issues fast—no guesswork.",
    keywords: ["check engine light", "auto diagnostics Irving TX"],
    icon: "scan",
    image: "/images/preview (3).webp",
  },
  {
    id: "transmission-repair",
    title: "Transmission Repair & Rebuild",
    short: "Slipping, grinding, or delayed shifts? We diagnose and fix it right.",
    keywords: ["transmission repair near me", "transmission rebuild DFW"],
    icon: "wrench",
    image: "/images/preview (5).webp",
  },
  {
    id: "general-repair",
    title: "Complete Auto Repair",
    short: "From belts to batteries—trusted Irving shop for all makes.",
    keywords: ["auto repair near me", "mechanic Irving TX"],
    icon: "car",
    image: "/images/preview (6).webp",
  },
] as const;

export const REVIEWS = [
  {
    id: "1",
    author: "Marcus T.",
    rating: 5,
    date: "2025-11-12",
    text: "CM Transmission saved my truck. Honest quote, finished same week, and the transmission shifts like new. Best shop on Belt Line.",
    image: "/images/preview (7).webp",
  },
  {
    id: "2",
    author: "Priya S.",
    rating: 5,
    date: "2025-10-28",
    text: "Brought my Camry in for brakes and an oil change. Fair pricing, no upsells, and they explained everything clearly. Highly recommend in Irving.",
    image: "/images/preview (8).webp",
  },
  {
    id: "3",
    author: "James R.",
    rating: 5,
    date: "2025-09-15",
    text: "Check engine light had me stressed. They diagnosed it in under an hour and the repair was affordable. Real professionals—will be back.",
    image: "/images/preview (9).webp",
  },
  {
    id: "4",
    author: "Elena M.",
    rating: 5,
    date: "2025-08-03",
    text: "Family has used CM for years. Transmission flush, diagnostics, general repair—they do it all and stand behind their work.",
    image: "/images/preview (1).webp",
  },
  {
    id: "5",
    author: "David K.",
    rating: 5,
    date: "2025-07-19",
    text: "Closest thing to a dealership without the dealership bill. Fast turnaround near 161 and 183. Five stars.",
    image: "/images/preview (2).webp",
  },
] as const;

export const SEO_KEYWORDS = [
  "transmission repair near me",
  "transmission repair Irving TX",
  "brake service Irving",
  "auto repair Belt Line Rd",
  "check engine light diagnostics DFW",
  "CM Transmission Irving",
] as const;

export const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#quote", label: "Get Quote" },
  { href: "#reviews", label: "Reviews" },
  { href: "#book", label: "Book" },
  { href: "#contact", label: "Contact" },
] as const;
