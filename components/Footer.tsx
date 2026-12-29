import Image from "next/image";
import Link from "next/link";
import { caIndiaLogo } from "@/content/firm";
import { show } from "@/lib/firm";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <div>
          <p><strong>{show("name")}</strong><br />Chartered Accountants</p>
          <p>Firm registration no. {show("frn")}<br />{show("address")}</p>
          {caIndiaLogo && <Image src={caIndiaLogo.src} width={caIndiaLogo.width} height={caIndiaLogo.height} alt="CA India" className="ca-logo" />}
        </div>
        <nav aria-label="Footer">
          <Link href="/#services">Services</Link>
          <Link href="/#due-dates">Due dates</Link>
          <Link href="/#people">People</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
        <nav aria-label="Legal and official links">
          <Link href="/privacy">Privacy</Link>
          <Link href="/disclaimer">Disclaimer</Link>
          <a href="https://www.icai.org/">ICAI</a>
        </nav>
      </div>
      <p className="wrap footer-note">Last updated: {show("lastUpdated")}</p>
    </footer>
  );
}
