import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Eyebrow from "@/components/Eyebrow";
import LineIcon from "@/components/LineIcon";
import RevealSection from "@/components/RevealSection";
import Spotlight from "@/components/Spotlight";
import { CLIENT_LOGOS } from "@/lib/clients";
import { SERVICES } from "@/lib/services";
import { TRUSTED_MALAYSIA_URL } from "@/lib/site";
import { FOUNDER_TEASER, TEAM } from "@/lib/team";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Home - Chris Choo & Thomas Law Chambers",
    description:
      "Chris Choo & Thomas Law Chambers is a boutique full-service law firm providing practical and client-focused legal solutions.",
  };
}

export default function Home() {
  const [founder, ...colleagues] = TEAM;

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-media">
          <Image
            src="/img/bg1.jpeg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[62%_top] md:object-center"
          />
        </div>
        <div aria-hidden="true" className="hero-shade" />
        <div className="wrap relative">
          <p className="eyebrow">
            Advocates &amp; Solicitors · <span className="md:hidden">KL</span>
            <span className="hidden md:inline">Kuala Lumpur</span>
          </p>
          <h1 className="hero-title">Tailor-made legal solutions, <em>for people and business.</em></h1>
          <p className="max-w-[520px] text-[14.5px] text-muted md:text-base">
            A boutique full-service firm and one-stop centre offering comprehensive legal support, from the courtroom
            to the boardroom.
          </p>
          <div className="mt-6 grid gap-2.5 md:mt-[34px] md:flex md:gap-3.5">
            <Link href="/our-services" className="btn btn-primary">
              Our Services
            </Link>
            <Link href="/contact" className="btn">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section aria-label="Recognition" className="border-y border-line bg-charcoal">
        <div className="wrap grid md:grid-cols-3">
          <a href={TRUSTED_MALAYSIA_URL} target="_blank" rel="noopener noreferrer" className="cred">
            <span className="cred-mark">
              <Image
                src="/img/trusted_malaysia.jpeg"
                alt="Trusted Malaysia"
                width={600}
                height={339}
                sizes="54px"
                className="h-[30px] w-auto rounded-sm bg-white"
              />
            </span>
            <span className="cred-text">
              Top 9 Litigation Firms in Malaysia<small>Trusted Malaysia, 2025</small>
            </span>
          </a>
          <div className="cred">
            <span className="cred-mark">
              <Image
                src="/img/cimb.jpg"
                alt="CIMB Bank"
                width={2048}
                height={2048}
                sizes="30px"
                className="h-[30px] w-auto rounded-sm bg-white p-0.5"
              />
            </span>
            <span className="cred-text">
              Approved mortgage panel<small>CIMB Bank &amp; CIMB Islamic</small>
            </span>
          </div>
          <div className="cred">
            <span className="cred-mark">
              <span className="cred-big">20+</span>
            </span>
            <span className="cred-text">
              Companies advised<small>Local &amp; international</small>
            </span>
          </div>
        </div>
      </section>

      {/* About */}
      <RevealSection as="section" className="wrap grid gap-5 py-[60px] md:grid-cols-[5fr_7fr] md:gap-[72px] md:py-24">
        <div>
          <Eyebrow>About Us</Eyebrow>
          <h2 className="section-title">A partner to our clients, not just their counsel.</h2>
        </div>
        <div className="space-y-4 text-body">
          <p>
            Messrs Chris Choo &amp; Thomas Law Chambers is a boutique full-service firm, serving as a one-stop centre to
            offer comprehensive legal support and solutions. We are committed to partnering with our clients, delivering
            tailor-made legal solutions to address their personal and business requirements.
          </p>
          <p>
            At the heart of our approach lies a deep appreciation for our clients&apos; needs. We prioritize connecting
            with them, striving to understand and proficiently address those needs through our multidisciplinary team of
            experienced and highly capable lawyers and support staff.
          </p>
          <blockquote className="pull-quote">
            &ldquo;Every penny our clients spend on our legal fees should be worth double its value.&rdquo;
          </blockquote>
        </div>
      </RevealSection>

      {/* Practice areas */}
      <section className="bg-charcoal py-[60px] md:py-24">
        <div className="wrap">
          <div className="md:mb-11 md:flex md:items-end md:justify-between">
            <div>
              <Eyebrow>Our Services</Eyebrow>
              <h2 className="section-title">Practice areas</h2>
            </div>
            <Link href="/our-services" className="btn hidden md:inline-flex">
              All services
            </Link>
          </div>
          <RevealSection variant="draw" className="mt-6 grid grid-cols-2 border-t border-l border-line md:mt-0 lg:grid-cols-4">
            {SERVICES.map((service, index) => (
              <Spotlight
                key={service.slug}
                className="draw-item border-r border-b border-line"
                style={{ "--i": index % 4 } as CSSProperties}
              >
                <Link href="/our-services" className="block h-full px-4 pt-5 pb-[22px] md:px-[26px] md:pt-[30px] md:pb-[34px]">
                  <LineIcon name={service.icon} className="h-[26px] w-[26px] md:h-[30px] md:w-[30px]" />
                  <h3
                    className="spot-title draw-text mt-3 font-display text-[17px] leading-[1.2] font-semibold text-heading md:mt-[18px] md:text-[21px]"
                    style={{ "--t": "200ms" } as CSSProperties}
                  >
                    {service.title}
                  </h3>
                  <p
                    className="draw-text mt-2 hidden text-[13px] leading-[1.6] text-muted md:block"
                    style={{ "--t": "400ms" } as CSSProperties}
                  >
                    {service.summary}
                  </p>
                </Link>
              </Spotlight>
            ))}
          </RevealSection>
          <Link href="/our-services" className="btn mt-6 w-full md:hidden">
            All services
          </Link>
        </div>
      </section>

      {/* Team teaser */}
      <RevealSection
        as="section"
        className="wrap grid items-center gap-9 py-[60px] md:grid-cols-[300px_1fr] md:gap-14 md:py-24 lg:grid-cols-[380px_1fr] lg:gap-[72px]"
      >
        <div className="gold-frame mr-3">
          <Image
            src={founder.image}
            alt={founder.name}
            width={founder.width}
            height={founder.height}
            sizes="(min-width: 1024px) 380px, (min-width: 768px) 300px, 100vw"
            className="aspect-[4/5] w-full object-cover object-top"
          />
        </div>
        <div>
          <Eyebrow>Our Team</Eyebrow>
          <h2 className="section-title">{founder.name}</h2>
          <p className="mt-1.5 mb-5 text-[11.5px] tracking-[0.22em] text-gold uppercase">{founder.role}</p>
          <p className="text-body">{FOUNDER_TEASER}</p>
          <ul className="mt-6 grid max-w-[520px] gap-3 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-4">
            {colleagues.map((member) => (
              <li key={member.name} className="flex items-center gap-3 text-[13px] text-ivory">
                <Image
                  src={member.image}
                  alt=""
                  width={member.width}
                  height={member.height}
                  sizes="44px"
                  className="h-11 w-11 rounded-full border border-gold object-cover object-top"
                />
                <span>
                  {member.name}
                  <small className="block text-[11.5px] text-muted">{member.role}</small>
                </span>
              </li>
            ))}
          </ul>
          <Link href="/our-team" className="btn mt-8 w-full sm:w-auto">
            Meet the team
          </Link>
        </div>
      </RevealSection>

      {/* Clients (no motion, per spec §7) */}
      <section className="wrap pt-4 pb-[60px] md:pt-6 md:pb-24">
        <Eyebrow>Official Partner Of</Eyebrow>
        <h2 className="section-title">Trusted by businesses across Malaysia</h2>
        <ul className="mt-6 grid grid-cols-3 gap-2 md:mt-9 md:grid-cols-6 md:gap-3">
          {CLIENT_LOGOS.map((logo) => (
            <li key={logo} className="logo-tile h-[62px] md:h-[84px]">
              <div className="relative h-full w-full">
                <Image src={logo} alt="Partner logo" fill sizes="(min-width: 768px) 180px, 110px" className="object-contain" />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
