import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Eyebrow from "@/components/Eyebrow";
import LineIcon from "@/components/LineIcon";
import PageHeader from "@/components/PageHeader";
import RevealSection from "@/components/RevealSection";
import SocialIcon from "@/components/SocialIcon";
import { CONTACT, OFFICE_HOURS, SOCIAL_LINKS } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Contact Us - Chris Choo & Thomas Law Chambers",
    description: "Get in touch with Chris Choo & Thomas Law Chambers.",
  };
}

export default function ContactPage() {
  return (
    <>
      <PageHeader crumb="Contact Us" title="Contact Us" />
      <section className="wrap py-10 md:py-16">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          <RevealSection as="article" variant="draw" className="contact-card">
            <Eyebrow as="h2">Contact information</Eyebrow>
            <ul>
              <li className="contact-row draw-item" style={{ "--i": 0 } as CSSProperties}>
                <LineIcon name="phone" />
                <div>
                  <p className="contact-label">Phone</p>
                  <a href={CONTACT.phoneHref} className="inline-link">
                    {CONTACT.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="contact-row draw-item" style={{ "--i": 1 } as CSSProperties}>
                <LineIcon name="mail" />
                <div>
                  <p className="contact-label">Email</p>
                  <a href={`mailto:${CONTACT.email}`} className="inline-link">
                    {CONTACT.email}
                  </a>
                </div>
              </li>
            </ul>
          </RevealSection>

          <div className="contents">
            <RevealSection as="article" className="contact-card">
              <Eyebrow as="h2">Connect with us</Eyebrow>
              <div className="flex gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="social-link"
                  >
                    <SocialIcon name={social.label} />
                  </a>
                ))}
              </div>
            </RevealSection>

            <RevealSection as="article" variant="draw" className="contact-card flex gap-[18px] md:col-span-2 lg:col-span-1">
              <LineIcon name="briefcase" />
              <div>
                <h2 className="font-display text-[24px] leading-[1.2] font-semibold text-heading">Join our team</h2>
                <p className="mt-2 mb-[18px] text-sm text-body">
                  If you are interested in joining our team, view our current hiring details and opportunities.
                </p>
                <Link href="/hiring" className="btn">
                  View careers
                </Link>
              </div>
            </RevealSection>
          </div>
        </div>

        <RevealSection as="article" variant="draw" className="contact-card visit-card mt-5 lg:mt-7">
          <div>
            <Eyebrow>Where to find us</Eyebrow>
            <h2 className="section-title -mt-2 mb-6">Visit our office</h2>
            <ul>
              <li className="contact-row draw-item" style={{ "--i": 0 } as CSSProperties}>
                <LineIcon name="pin" />
                <div>
                  <p className="contact-label">Address</p>
                  <a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-link">
                    {CONTACT.addressFull}
                  </a>
                </div>
              </li>
              <li className="contact-row draw-item" style={{ "--i": 1 } as CSSProperties}>
                <LineIcon name="clock" />
                <div>
                  <p className="contact-label">Office hours</p>
                  <dl className="office-hours">
                    {OFFICE_HOURS.map((row) => (
                      <div key={row.days}>
                        <dt>{row.days}</dt>
                        <dd>{row.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </li>
              <li className="contact-row draw-item" style={{ "--i": 2 } as CSSProperties}>
                <LineIcon name="navigate" />
                <div>
                  <p className="contact-label">Navigation</p>
                  <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn w-full px-5 py-2.5 sm:w-auto">
                      Google Maps
                    </a>
                    <a href={CONTACT.wazeUrl} target="_blank" rel="noopener noreferrer" className="btn w-full px-5 py-2.5 sm:w-auto">
                      Waze
                    </a>
                  </div>
                </div>
              </li>
            </ul>
          </div>
          <div className="map-frame">
            <iframe
              src={CONTACT.mapEmbedUrl}
              title="Map: Chris Choo & Thomas Law Chambers"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </RevealSection>
      </section>
    </>
  );
}
