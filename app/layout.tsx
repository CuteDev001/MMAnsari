import type { Metadata, Viewport } from "next";
import { Host_Grotesk } from "next/font/google";
import { siteUrl } from "@/content/firm";
import { isComplete, show } from "@/lib/firm";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const grotesk = Host_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });

const title = `${show("name")}, Chartered Accountants in ${show("city")}`;
const description = `Accounting, GST, income tax and company law compliance in ${show("city")}. Services, statutory due dates and contact details.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${show("name")}` },
  description,
  openGraph: { title, description, type: "website", locale: "en_IN" },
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
