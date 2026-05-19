import { ASSETS, BUSINESS, SERVICES } from "@/lib/constants";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://cmtransmission.com";

/** Precomputed at build time — zero per-request schema assembly. */
const schema = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "@id": `${siteUrl}/#business`,
  name: BUSINESS.name,
  legalName: BUSINESS.legalName,
  image: [
    `${siteUrl}${ASSETS.logo}`,
    `${siteUrl}${ASSETS.ogImage}`,
    ...ASSETS.shopGallery.map((path) => `${siteUrl}${path}`),
  ],
  logo: `${siteUrl}${ASSETS.logo}`,
  url: siteUrl,
  telephone: BUSINESS.phone,
  email: BUSINESS.email,
  priceRange: BUSINESS.priceRange,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.address.street,
    addressLocality: BUSINESS.address.city,
    addressRegion: BUSINESS.address.state,
    postalCode: BUSINESS.address.zip,
    addressCountry: BUSINESS.address.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS.geo.latitude,
    longitude: BUSINESS.geo.longitude,
  },
  openingHoursSpecification: BUSINESS.hours
    .filter((h) => "opens" in h)
    .map((h) => {
      const entry = h as { day: string; opens: string; closes: string };
      return {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: entry.day,
        opens: entry.opens,
        closes: entry.closes,
      };
    }),
  areaServed: BUSINESS.serviceAreas.map((city) => ({
    "@type": "City",
    name: `${city}, TX`,
  })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Auto Repair Services",
    itemListElement: SERVICES.map((s, i) => ({
      "@type": "Offer",
      position: i + 1,
      itemOffered: {
        "@type": "Service",
        name: s.title,
        description: s.short,
        image: `${siteUrl}${s.image}`,
      },
    })),
  },
  sameAs: [BUSINESS.googleMapsUrl],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: "47",
    bestRating: "5",
    worstRating: "1",
  },
  knowsAbout: [
    "Transmission Repair",
    "Transmission Flush",
    "Brake Service",
    "Synthetic Oil Change",
    "Check Engine Light Diagnostics",
    "Auto Repair",
  ],
};

export const SCHEMA_LD_JSON = JSON.stringify(schema);
