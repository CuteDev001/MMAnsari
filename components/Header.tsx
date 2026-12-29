"use client";

import Link from "next/link";
import { useState } from "react";
import { show } from "@/lib/firm";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#due-dates", label: "Due dates" },
  { href: "/#people", label: "People" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="header" onKeyDown={(e) => e.key === "Escape" && close()}>
      <div className="wrap header-row">
        <Link className="header-name" href="/" onClick={close}>{show("name")}</Link>
        <button
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className="nav" data-open={open} aria-label="Main">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={close}>{link.label}</Link>
          ))}
          <Link className="button" href="/#contact" onClick={close}>Contact us</Link>
        </nav>
      </div>
    </header>
  );
}
