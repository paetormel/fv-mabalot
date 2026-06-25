import type { Metadata } from "next";

import { CONTACT, PRODUCTS } from "@/lib/business";

/** Set NEXT_PUBLIC_SITE_URL to your live domain before deploying (e.g. https://fv-mabalot.com) */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const SITE = {
  name: "FV-Mabalot",
  legalName: "FV-Mabalot",
  tagline: "Fresh Eggs & More in Bantay, Ilocos Sur",
  defaultTitle:
    "FV-Mabalot | Egg Supplier in Bantay, Ilocos Sur — White Eggs, Balot, Pugo",
  defaultDescription:
    "FV-Mabalot supplies fresh white eggs, red eggs, pugo, balot, and cooking oil in Sitio Paa, Taleb, Bantay, Ilocos Sur. Call 0906 355 1752 or 0906 306 8210 for orders and pricing.",
  locale: "en_PH",
  postalCode: "2727",
  region: "Ilocos Region",
} as const;

export const SEO_KEYWORDS = [
  "FV-Mabalot",
  "FV Mabalot",
  "egg supplier Bantay",
  "egg supplier Ilocos Sur",
  "itlog supplier Bantay",
  "fresh eggs Bantay Ilocos Sur",
  "white eggs Bantay",
  "red eggs Ilocos Sur",
  "balot supplier Bantay",
  "balot Ilocos Sur",
  "pugo eggs Bantay",
  "cooking oil Bantay",
  "egg supplier Taleb",
  "Sitio Paa Taleb Bantay",
  "wholesale eggs Ilocos Sur",
  "Francis Mabalot eggs",
] as const;

export const OG_IMAGE = {
  path: "/opengraph.jpg",
  width: 1200,
  height: 630,
  alt: "FV-Mabalot — Fresh eggs, balot, pugo, and cooking oil in Bantay, Ilocos Sur",
} as const;

export function absoluteUrl(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

type PageMetaInput = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
};

export function createPageMetadata({
  title,
  description,
  path = "/",
  keywords,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const keywordList = keywords ?? [...SEO_KEYWORDS];

  return {
    title,
    description,
    keywords: keywordList,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: SITE.locale,
      url,
      siteName: SITE.name,
      title,
      description,
      images: [
        {
          url: absoluteUrl(OG_IMAGE.path),
          width: OG_IMAGE.width,
          height: OG_IMAGE.height,
          alt: OG_IMAGE.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl(OG_IMAGE.path)],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function getLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#localbusiness`,
    name: SITE.name,
    description: SITE.defaultDescription,
    url: SITE_URL,
    image: absoluteUrl(OG_IMAGE.path),
    telephone: CONTACT.phones.map((phone) => phone.href.replace("tel:", "")),
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT.address.sitio,
      addressLocality: "Bantay",
      addressRegion: "Ilocos Sur",
      postalCode: SITE.postalCode,
      addressCountry: "PH",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: CONTACT.coordinates.lat,
      longitude: CONTACT.coordinates.lng,
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Bantay, Ilocos Sur",
    },
    sameAs: [CONTACT.facebook.url],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "06:00",
        closes: "18:00",
      },
    ],
    priceRange: "₱₱",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "FV-Mabalot Products",
      itemListElement: PRODUCTS.map((product, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Product",
          name: product.name,
          description: product.description,
          image: absoluteUrl(product.image),
        },
      })),
    },
  };
}

export function getWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE.name,
    url: SITE_URL,
    description: SITE.defaultDescription,
    inLanguage: "en-PH",
    publisher: {
      "@id": `${SITE_URL}/#localbusiness`,
    },
  };
}

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE.name,
    url: SITE_URL,
    logo: absoluteUrl("/icon"),
    sameAs: [CONTACT.facebook.url],
    contactPoint: CONTACT.phones.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone.href.replace("tel:", ""),
      contactType: "customer service",
      areaServed: "PH",
      availableLanguage: ["English", "Filipino"],
    })),
  };
}
