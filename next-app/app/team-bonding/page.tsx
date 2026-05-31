import type { Metadata } from "next";
import Image from "next/image";
import GoldText from "@/components/GoldText";
import RevealSection from "@/components/RevealSection";

const gallery = [
  {
    image: "/img/Customer/Customer12.jpeg",
    caption: "Firm dinner — celebrating milestones together.",
  },
  {
    image: "/img/Customer/Customer16.jpeg",
    caption: "Weekend outing — team hike and brunch.",
  },
  {
    image: "/img/Customer/Customer14.jpeg",
    caption: "Community service — giving back.",
  },
  {
    image: "/img/Customer/Customer18.jpeg",
    caption: "Festive celebration in the office.",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Team Bonding - Chris Choo & Thomas Law Chambers",
    description: "A gallery of team bonding moments at Chris Choo & Thomas Law Chambers.",
  };
}

export default function TeamBondingPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <GoldText as="h1" variant="formal" className="text-4xl">
        Team Bonding
      </GoldText>
      <p className="mt-3 max-w-3xl text-sm text-gold-light md:text-base">
        A glimpse into our firm&apos;s culture — moments from team outings, celebrations, and community
        events that bring us closer together.
      </p>

      <RevealSection className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {gallery.map((item) => (
          <article key={item.image} className="overflow-hidden rounded-lg border border-gold/30 bg-surface">
            <div className="relative h-56">
              <Image src={item.image} alt={item.caption} fill className="object-cover transition duration-500 hover:scale-105" />
            </div>
            <p className="p-3 text-sm text-gold-light">{item.caption}</p>
          </article>
        ))}
      </RevealSection>
    </section>
  );
}
