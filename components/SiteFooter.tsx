import Image from "next/image";
import Link from "next/link";
import { contact, navItems, socials } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="stack" style={{ flex: "1 1 300px", gap: 14 }}>
            <Image src="/images/wecan-logo-white.png" alt="We Can Social Innovators" width={1030} height={406} className="footer-logo" />
            <span style={{ maxWidth: "36ch" }}>
              Social innovators working with elected leaders for socio-economic development across Kerala.
            </span>
          </div>
          <nav aria-label="Footer" className="footer-cols">
            <div className="footer-col">
              <span className="label">Pages</span>
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="footer-col">
              <span className="label">Follow</span>
              {socials.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              ))}
            </div>
            <div className="footer-col">
              <span className="label">Contact</span>
              <a href={contact.phoneHref}>{contact.phone}</a>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </div>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} We Can Social Innovators. All rights reserved.</span>
          <span>Terms and Conditions · Privacy Policy</span>
        </div>
      </div>
    </footer>
  );
}
