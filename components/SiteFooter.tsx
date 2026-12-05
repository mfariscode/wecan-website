import Image from "next/image";
import Link from "next/link";
import { getSite } from "@/lib/cms";
import { ed } from "@/lib/edit";

export default async function SiteFooter() {
  const { contact, navItems, socials, siteText } = await getSite();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="stack" style={{ flex: "1 1 300px", gap: 14 }}>
            <Image src={siteText.logoWhite || "/images/wecan-logo-white.png"} alt={siteText.siteName} width={669} height={662} className="footer-logo" />
            <span {...ed("siteText", siteText.id)} style={{ maxWidth: "36ch" }}>{siteText.footerBlurb}</span>
          </div>
          <nav aria-label="Footer" className="footer-cols">
            <div className="footer-col">
              <span className="label">{siteText.footerPages}</span>
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="footer-col">
              <span className="label">{siteText.footerFollow}</span>
              {socials.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              ))}
            </div>
            <div className="footer-col">
              <span className="label">{siteText.footerContact}</span>
              <a href={contact.phoneHref}>{contact.phone}</a>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </div>
          </nav>
        </div>
        <div className="footer-bottom">
          <span {...ed("siteText", siteText.id)}>© {new Date().getFullYear()} {siteText.footerCopyright}. {siteText.footerRights}</span>
          <span {...ed("siteText", siteText.id)}>{siteText.footerLegal}</span>
        </div>
      </div>
    </footer>
  );
}
