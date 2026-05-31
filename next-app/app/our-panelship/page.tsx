import type { Metadata } from "next";
import Image from "next/image";
import GoldText from "@/components/GoldText";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Our Panelship - Chris Choo & Thomas Law Chambers",
    description: "Our approved panelship and institutional legal partnerships.",
  };
}

export default function OurPanelshipPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <GoldText as="h1" variant="formal" className="text-4xl">
        Our Panelship
      </GoldText>

      <article className="mt-8 rounded-lg border border-gold/30 bg-surface p-6">
        <GoldText as="h2" variant="formal" className="text-2xl underline decoration-gold">
          CIMB Bank
        </GoldText>
        <div className="relative mt-4 h-36 w-80 sm:h-40 sm:w-96">
          <Image src="/img/cimb.jpg" alt="CIMB Bank" fill className="object-contain object-left" sizes="(min-width: 640px) 384px, 320px" />
        </div>
        <p className="mt-5 text-sm leading-relaxed text-gold-light md:text-base">
          We are honored to have been selected as a member of CIMB Islamic Bank Berhad and CIMB Bank
          Berhad&apos;s approved mortgage panel of solicitors.
        </p>
      </article>
    </section>
  );
}
