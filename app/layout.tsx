import type { Metadata, Viewport } from "next";
import { Host_Grotesk } from "next/font/google";
import { office, siteUrl } from "@/content/firm";
import { isComplete, show } from "@/lib/firm";
import { sharedOpenGraph } from "@/lib/seo";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const grotesk = Host_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });

const title = `${show("name")}, Chartered Accountants in ${show("city")}`;
const description = `Accounting, GST, income tax and company law compliance in ${show("city")}, ${office.state}. Services, statutory due dates and contact details.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${show("name")}` },
  description,
  openGraph: sharedOpenGraph,
  twitter: { card: "summary_large_image" },
  robots: { index: isComplete, follow: isComplete },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={grotesk.variable}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
