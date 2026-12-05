"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

type Props = {
  navItems: { href: string; label: string }[];
  siteName: string;
  /** Transparent header with white links, for placing over the Home hero gradient. */
  dark?: boolean;
  ctaHref?: string;
  ctaLabel?: string;
};

export default function SiteHeaderClient({ navItems, siteName, dark = false, ctaHref = "/#contact", ctaLabel = "Get in touch" }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className={`site-header${dark ? " site-header--dark" : ""}`}>
      <nav aria-label="Main" className="container nav">
        <Link href="/" className="nav-logo">
          <Image src={dark ? "/images/wecan-logo-white.png" : "/images/wecan-logo.png"} alt={siteName} width={669} height={662} priority />
        </Link>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="main-links"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <div id="main-links" className={`nav-links${open ? " open" : ""}`}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link"
              aria-current={item.href === pathname ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link href={ctaHref} className="btn btn-dark nav-cta" onClick={() => setOpen(false)}>
            {ctaLabel}
          </Link>
        </div>
      </nav>
    </header>
  );
}
