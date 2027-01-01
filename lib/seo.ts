import type { Metadata } from "next";
import { firm, office, openingHours, siteUrl } from "@/content/firm";
import { people } from "@/content/people";
import { services } from "@/content/services";
import { digits, show } from "./firm";

/** A page that sets its own openGraph replaces the layout's, so the shared part lives here. */
export const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${show("name")}, Chartered Accountants, ${office.city}, ${office.state}`,
};
export const sharedOpenGraph = {
  type: "website",
  locale: "en_IN",
  siteName: show("name"),
  images: [shareImage],
} satisfies Metadata["openGraph"];

/**
 * Facts for search engines. Only what the page itself shows: no ratings, reviews
 * or prices, and no services reserved for Chartered Accountants (Code of Ethics
 * 2026, 3.1.3E, 3.3.3 and 3.3.7).
 */
export function firmSchema() {
  const proprietor = people[0];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AccountingService",
        "@id": `${siteUrl}/#firm`,
        name: firm.name,
        url: siteUrl,
        image: `${siteUrl}/opengraph-image`,
        telephone: `+${digits(firm.phone ?? "")}`,
        email: firm.email,
        foundingDate: firm.established,
        identifier: { "@type": "PropertyValue", name: "ICAI firm registration number", value: firm.frn },
        address: {
          "@type": "PostalAddress",
          streetAddress: office.street,
          addressLocality: office.city,
          addressRegion: office.state,
          postalCode: office.postalCode,
          addressCountry: "IN",
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: openingHours.days,
          opens: openingHours.opens,
          closes: openingHours.closes,
        },
        founder: {
          "@type": "Person",
          name: proprietor.name,
          jobTitle: proprietor.role,
          email: proprietor.email,
          identifier: {
            "@type": "PropertyValue",
            name: proprietor.details[0].label,
            value: proprietor.details[0].value,
          },
          memberOf: {
            "@type": "Organization",
            name: "The Institute of Chartered Accountants of India",
            url: "https://www.icai.org",
          },
          image: siteUrl + proprietor.photo.src,
        },
        areaServed: { "@type": "City", name: office.city },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          itemListElement: services
            .filter((service) => !service.reserved)
            .map((service) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: service.title,
                description: `${service.summary} Includes: ${service.items.join("; ")}.`,
              },
            })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: firm.name,
        url: siteUrl,
        inLanguage: "en-IN",
        publisher: { "@id": `${siteUrl}/#firm` },
      },
    ],
  };
}
