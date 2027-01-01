import type { Metadata } from "next";
import { isComplete } from "@/lib/firm";
import { firmSchema, sharedOpenGraph } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { ServiceBars } from "@/components/ServiceBars";
import { DueDates } from "@/components/DueDates";
import { People } from "@/components/People";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { ...sharedOpenGraph, url: "/" },
};

export default function Home() {
  return (
    <>
      {isComplete && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(firmSchema()).replace(/</g, "\\u003c") }}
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
