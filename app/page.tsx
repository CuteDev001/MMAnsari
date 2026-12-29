import { firm, siteUrl } from "@/content/firm";
import { isComplete } from "@/lib/firm";
import { Hero } from "@/components/Hero";
import { ServiceBars } from "@/components/ServiceBars";
import { DueDates } from "@/components/DueDates";
import { People } from "@/components/People";
import { Contact } from "@/components/Contact";

const schema = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  name: firm.name,
  url: siteUrl,
  telephone: firm.phone,
  email: firm.email,
  foundingDate: firm.established,
  address: {
    "@type": "PostalAddress",
    streetAddress: firm.address,
    addressLocality: firm.city,
    addressCountry: "IN",
  },
};

export default function Home() {
  return (
    <>
      {isComplete && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
      )}
      <Hero />
      <ServiceBars />
      <DueDates />
      <People />
      <Contact />
    </>
  );
}
