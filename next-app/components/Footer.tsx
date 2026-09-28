import Link from "next/link";
import Brand from "./Brand";
import { CONTACT, NAV_LINKS, SOCIAL_LINKS } from "@/lib/site";

const FIRM_LINKS = [...NAV_LINKS, { href: "/hiring", label: "Careers" }];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-footer pt-11 md:pt-16">
      <div className="wrap">
        <div className="grid gap-7 md:grid-cols-[2fr_1fr_1.3fr] md:gap-12">
          <div>
            <Brand variant="footer" />
            <p className="footer-link mt-4 max-w-[330px]">{CONTACT.addressShort}</p>
          </div>

          <nav aria-label="Firm">
            <h2 className="footer-heading">Firm</h2>
            {FIRM_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="footer-link">
                {link.label}
              </Link>
            ))}
          </nav>

          <div>
            <h2 className="footer-heading">Contact</h2>
            <a href={CONTACT.phoneHref} className="footer-link">
              {CONTACT.phoneDisplay}
            </a>
            <a href={`mailto:${CONTACT.email}`} className="footer-link">
              {CONTACT.email}
            </a>
            <p className="footer-link">
              {SOCIAL_LINKS.map((social, index) => (
                <span key={social.label}>
                  {index > 0 ? <span aria-hidden="true"> · </span> : null}
                  <a href={social.href} target="_blank" rel="noopener noreferrer" className="hover:text-gold-hi">
                    {social.label}
                  </a>
                </span>
              ))}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-1 border-t border-line py-5 text-xs text-faint sm:flex-row sm:justify-between md:mt-[52px]">
          <span>© 2026 Chris Choo &amp; Thomas Law Chambers</span>
          <Link href="/disclaimers" className="hover:text-gold-hi">
            Disclaimers
          </Link>
        </div>
      </div>
    </footer>
  );
}
