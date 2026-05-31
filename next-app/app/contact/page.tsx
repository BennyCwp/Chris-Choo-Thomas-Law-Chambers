import type { Metadata } from "next";
import Link from "next/link";
import GoldText from "@/components/GoldText";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.473 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zM4.943 13.5V6.169H2.542V13.5zm-1.2-8.333c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.21 2.4 3.919c0 .694.521 1.248 1.327 1.248zm4.908 8.333V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634V13.5h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193V6.169h-2.4c.03.678 0 7.331 0 7.331z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  );
}

function LocationIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Contact Us - Chris Choo & Thomas Law Chambers",
    description: "Get in touch with Chris Choo & Thomas Law Chambers.",
  };
}

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <GoldText as="h1" variant="formal" className="text-4xl">
        Contact Us
      </GoldText>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <article className="rounded-lg border border-gold/30 bg-surface p-6">
          <GoldText as="h2" variant="formal" className="text-2xl">
            Contact Information
          </GoldText>
          <p className="mt-4 text-gold-light">
            Phone:{" "}
            <a href="tel:+60395403636" className="underline decoration-gold/60 hover:text-gold">
              +6 03-9540 3636
            </a>
          </p>
          <p className="mt-2 text-gold-light">
            Email:{" "}
            <a href="mailto:cctlclaw@gmail.com" className="underline decoration-gold/60 hover:text-gold">
              cctlclaw@gmail.com
            </a>
          </p>
        </article>

        <article className="rounded-lg border border-gold/30 bg-surface p-6">
          <GoldText as="h2" variant="formal" className="text-2xl">
            Connect With Us
          </GoldText>
          <div className="mt-4 flex flex-wrap gap-4 text-gold-light">
            <a
              href="https://www.facebook.com/people/Chris-Choo-Thomas-Law-Chambers/61557807699134/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="rounded border border-gold/30 p-3 text-gold-light transition-colors hover:border-gold hover:text-gold"
            >
              <FacebookIcon className="h-6 w-6" />
            </a>
            <a
              href="https://www.linkedin.com/in/chris-choo-and-thomas-law-chambers-2383a4302/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded border border-gold/30 p-3 text-gold-light transition-colors hover:border-gold hover:text-gold"
            >
              <LinkedInIcon className="h-6 w-6" />
            </a>
            <a
              href="https://www.instagram.com/chrischoothomaslawchambers/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="rounded border border-gold/30 p-3 text-gold-light transition-colors hover:border-gold hover:text-gold"
            >
              <InstagramIcon className="h-6 w-6" />
            </a>
          </div>
        </article>
      </div>

      <article className="mt-6 rounded-lg border border-gold/30 bg-surface p-6">
        <GoldText as="h2" variant="formal" className="text-2xl">
          Where To Find Us
        </GoldText>
        <div className="mt-4 flex gap-3 text-sm leading-relaxed text-gold-light md:text-base">
          <LocationIcon className="mt-0.5 h-6 w-6 shrink-0 text-gold" />
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.google.com/maps/place/Chris+Choo+%26+Thomas+Law+Chambers+%E6%9C%B1%E4%B8%8E%E6%9E%97%E5%BE%8B%E5%B8%88%E4%BA%8B%E5%8A%A1%E6%89%80/@3.0894905,101.7401915,17z/data=!3m1!4b1!4m6!3m5!1s0x31cc35a59266f119:0x31f6a09b1acad99a!8m2!3d3.0894851!4d101.7427718!16s%2Fg%2F11gm8tc8dv?entry=ttu"
            className="underline decoration-gold/60 hover:text-gold"
          >
            No. 41, Ground Floor & No. 35-1, First Floor, Jalan Manis 4, Taman Segar, 56100, Wilayah
            Persekutuan Kuala Lumpur
          </a>
        </div>
      </article>

      <article className="mt-6 rounded-lg border border-gold/30 bg-surface p-6">
        <GoldText as="h2" variant="formal" className="text-2xl">
          Join Our Team
        </GoldText>
        <p className="mt-2 text-sm leading-relaxed text-gold-light md:text-base">
          If you are interested in joining our team,{" "}
          <Link
            href="/hiring"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-anchor-link"
          >
            click here
          </Link>{" "}
          to view our current hiring details and opportunities.
        </p>
      </article>
    </section>
  );
}
