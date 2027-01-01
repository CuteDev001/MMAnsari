import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <article className="legal wrap">
      <h1>Page not found</h1>
      <p>This address does not match any page on the website.</p>
      <p><Link href="/">Go to the home page</Link> or <Link href="/#contact">contact the firm</Link>.</p>
    </article>
  );
}
