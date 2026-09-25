import type { Metadata } from "next";
import ImagePreviewGallery from "@/components/ImagePreviewGallery";
import PageHeader from "@/components/PageHeader";
import RevealSection from "@/components/RevealSection";

const events = [
  { image: "/img/Event/lunch.jpeg", caption: "Farewell lunch." },
  { image: "/img/Event/lunch1.jpeg", caption: "Firm dinner — celebrating milestones together." },
  { image: "/img/Event/paintball.jpeg", caption: "Paintball day." },
  { image: "/img/Event/movie.jpeg", caption: "Customer's movie premiere." },
];

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "News & Event - Chris Choo & Thomas Law Chambers",
    description: "Company activities, updates, and highlights from Chris Choo & Thomas Law Chambers.",
  };
}

export default function NewsEventsPage() {
  return (
    <>
      <PageHeader
        crumb="News & Events"
        title="Company Events"
        lede="A glimpse into our firm's culture — moments from team outings, celebrations, and community events that bring us closer together."
      />
      <section className="wrap py-10 md:py-16">
        <RevealSection>
          <ImagePreviewGallery items={events} />
        </RevealSection>
      </section>
    </>
  );
}
