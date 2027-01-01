import type { Metadata } from "next";
import { show } from "@/lib/firm";
import { sharedOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: `The terms on which ${show("name")} provides the general information and due dates on this website.`,
  alternates: { canonical: "/disclaimer" },
  openGraph: { ...sharedOpenGraph, url: "/disclaimer" },
};

export default function Disclaimer() {
  return (
    <article className="legal wrap">
      <h1>Disclaimer</h1>
      <p>This website gives general information about {show("name")} and its services. It is not an advertisement or an invitation to engage the firm.</p>
      <p>Nothing here is professional advice. Tax and company law change often, and how they apply depends on your facts. Please take advice on your own situation before acting.</p>
      <p>Due dates are listed for convenience. Authorities can change them at short notice, so confirm each date on the official website.</p>
      <p>Reading this website or sending an enquiry does not make you a client of the firm. That happens only when the firm confirms the engagement in writing.</p>
      <p>Links to other websites are for reference. The firm does not control their content.</p>
      <p>Last updated: {show("lastUpdated")}</p>
    </article>
  );
}
