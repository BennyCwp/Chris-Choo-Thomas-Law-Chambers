import type { Metadata } from "next";
import Image from "next/image";
import GoldText from "@/components/GoldText";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Hiring - Chris Choo & Thomas Law Chambers",
    description: "Career opportunities at Chris Choo & Thomas Law Chambers.",
  };
}

export default function HiringPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <GoldText as="h1" variant="formal" className="text-4xl">
        Hiring
      </GoldText>
      <p className="mt-3 text-gold-light">If you are interested to join our team, please review the poster below.</p>
      <div className="relative mt-8 h-[70vh] min-h-[420px] w-full overflow-hidden rounded-lg border border-gold/30 bg-surface">
        <Image src="/img/Hiring.jpeg" alt="Hiring poster" fill className="object-contain" />
      </div>
    </section>
  );
}
