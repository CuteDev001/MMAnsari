import type { Metadata } from "next";
import { show } from "@/lib/firm";
import { sharedOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${show("name")} uses and protects the details you send through this website, and the choices you have.`,
  alternates: { canonical: "/privacy" },
  openGraph: { ...sharedOpenGraph, url: "/privacy" },
};

export default function Privacy() {
  return (
    <article className="legal wrap">
      <h1>Privacy</h1>
      <p>This notice explains what {show("name")} does with personal data sent through this website.</p>

      <h2>What we collect and why</h2>
      <p>The enquiry form asks for your name, email address, phone number, the service you are asking about and your message. We use these only to reply to your enquiry. Phone number is optional.</p>
      <p>Please do not send PAN, Aadhaar, bank details, passwords or documents through the form.</p>

      <h2>Where it goes</h2>
      <p>The form sends your enquiry to the firm by email. The website does not keep a copy. To limit spam, the server holds your IP address in memory for a few minutes. Our hosting and email providers process data on our behalf.</p>
      <p>We do not sell your data or use it for advertising. This website sets no advertising or analytics cookies.</p>

      <h2>How long we keep it</h2>
      <p>We keep enquiry emails for as long as needed to deal with the enquiry. If you become a client, professional and legal record-keeping rules apply.</p>

      <h2>Google Maps</h2>
      <p>The office map loads only when you select “Show map”. Google then receives your IP address and applies its own privacy policy.</p>

      <h2>Your choices</h2>
      <p>You can ask to see, correct or delete your data, or withdraw your consent, by writing to {show("email")}. Withdrawing consent is as simple as sending that email. You can use the same address for any complaint. If we do not resolve it, you may complain to the Data Protection Board of India.</p>

      <p>Last updated: {show("lastUpdated")}</p>
    </article>
  );
}
