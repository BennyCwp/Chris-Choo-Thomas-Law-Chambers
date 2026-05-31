import type { Metadata } from "next";
import Image from "next/image";
import GoldText from "@/components/GoldText";
import RevealSection from "@/components/RevealSection";

const partners = [
  "/img/Customer/Customer.jpeg",
  "/img/Customer/Customer2.jpeg",
  "/img/Customer/Customer3.jpeg",
  "/img/Customer/Customer4.jpeg",
  "/img/Customer/Customer5.jpeg",
  "/img/Customer/Customer7.jpeg",
  "/img/Customer/Customer8.jpeg",
  "/img/Customer/Customer9.jpeg",
  "/img/Customer/Customer10.jpeg",
  "/img/Customer/Customer11.jpeg",
  "/img/Customer/Customer14.jpeg",
  "/img/Customer/Customer15.jpeg",
  "/img/Customer/Customer6.jpeg",
  "/img/Customer/Customer17.jpeg",
  "/img/Customer/Customer18.jpeg",
  "/img/Customer/Customer16.jpeg",
  "/img/Customer/Customer12.jpeg",
];

const partnerLogoStyles: Record<string, { cell?: string; image?: string }> = {
  "/img/Customer/Customer16.jpeg": {
    cell: "h-24",
    image: "scale-[1.65] origin-center",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Home - Chris Choo & Thomas Law Chambers",
    description:
      "Chris Choo & Thomas Law Chambers is a boutique full-service law firm providing practical and client-focused legal solutions.",
  };
}

export default function Home() {
  return (
    <div>
      <section className="w-full">
        <Image
          src="/img/bg1.jpeg"
          alt="Law firm background"
          width={1600}
          height={896}
          priority
          sizes="100vw"
          className="h-auto w-full"
        />
      </section>

      <RevealSection className="mx-auto max-w-4xl px-4 py-14">
        <GoldText as="h2" variant="formal" className="text-3xl">
          About Us
        </GoldText>
        <div className="mt-5 space-y-4 text-sm leading-relaxed text-gold-light md:text-base">
          <p>
            Messrs Chris Choo & Thomas Law Chambers is a boutique full-service firm, serving as a
            one-stop centre to offer comprehensive legal support and solutions. We are committed to
            partnering with our clients, delivering tailor-made legal solutions to address their personal and
            business requirements.
          </p>
          <p>
            At the heart of our approach lies a deep appreciation for our clients&apos; needs. We prioritize
            connecting with them, striving to understand and proficiently address those needs through our
            multidisciplinary team of experienced and highly capable lawyers and support staff.
          </p>
          <p>
            We are honored to be recognized by{" "}
            <a
              href="https://www.trustedmalaysia.com/top-litigation-law-firms-malaysia/#chris-choo-amp-thomas-law-chambers"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Trusted Malaysia Top 9 Litigation Firms listing"
              className="mx-1 inline-block align-middle transition hover:opacity-85"
            >
              <Image
                src="/img/trusted_malaysia.jpeg"
                alt="Trusted Malaysia"
                width={140}
                height={44}
                className="inline h-8 w-auto md:h-9"
              />
            </a>{" "}
            as one of the Top 9 Litigation Firms in
            Malaysia for 2025. We remain committed to continuous improvement and to delivering dedicated,
            high-quality service to the public.
          </p>
          <p>
            Our fundamental aim is to ensure that every penny our clients spend on our legal fees is worth
            double its value.
          </p>
        </div>
      </RevealSection>

      <RevealSection className="mx-auto max-w-6xl px-4 pb-10">
        <GoldText as="h2" variant="formal" className="text-3xl">
          Official Partner Of
        </GoldText>
        <div className="mt-6 grid grid-cols-2 gap-4 rounded-lg bg-white p-4 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6">
          {partners.map((logo) => (
            <div
              key={logo}
              className={`relative overflow-hidden ${partnerLogoStyles[logo]?.cell ?? "h-20"}`}
            >
              <Image
                src={logo}
                alt="Partner logo"
                fill
                className={`object-contain ${partnerLogoStyles[logo]?.image ?? ""}`}
              />
            </div>
          ))}
        </div>
      </RevealSection>
    </div>
  );
}
