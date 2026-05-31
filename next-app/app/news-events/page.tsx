import type { Metadata } from "next";
import GoldText from "@/components/GoldText";
import ImagePreviewGallery from "@/components/ImagePreviewGallery";
import RevealSection from "@/components/RevealSection";

const events = [
  {
    image: "/img/Event/lunch.jpeg",
    caption: "Farewell lunch.",
  },
  {
    image: "/img/Event/lunch1.jpeg",
    caption: "Firm dinner — celebrating milestones together.",
  },
  {
    image: "/img/Event/paintball.jpeg",
    caption: "Paintball day.",
  },
  {
    image: "/img/Event/movie.jpeg",
    caption: "Customer's movie premiere.",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "News & Event - Chris Choo & Thomas Law Chambers",
    description: "Company activities, updates, and highlights from Chris Choo & Thomas Law Chambers.",
  };
}

export default function NewsEventsPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <GoldText as="h1" variant="formal" className="text-4xl">
        Company Events
      </GoldText>
      <p className="mt-3 max-w-3xl text-sm text-gold-light md:text-base">
        A glimpse into our firm&apos;s culture — moments from team outings, celebrations, and community
        events that bring us closer together.
      </p>

      <RevealSection className="mt-8">
        <ImagePreviewGallery items={events} />
      </RevealSection>
    </section>
  );
}
