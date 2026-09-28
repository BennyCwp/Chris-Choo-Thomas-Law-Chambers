import type { Metadata } from "next";
import ImagePreviewGallery from "@/components/ImagePreviewGallery";
import PageHeader from "@/components/PageHeader";
import RevealSection from "@/components/RevealSection";

// Hidden page: intentionally not linked from any navigation.
const gallery = [
  { image: "/img/Customer/Customer12.jpeg", caption: "Firm dinner — celebrating milestones together." },
  { image: "/img/Customer/Customer16.jpeg", caption: "Weekend outing — team hike and brunch." },
  { image: "/img/Customer/Customer14.jpeg", caption: "Community service — giving back." },
  { image: "/img/Customer/Customer18.jpeg", caption: "Festive celebration in the office." },
];

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Team Bonding - Chris Choo & Thomas Law Chambers",
    description: "A gallery of team bonding moments at Chris Choo & Thomas Law Chambers.",
  };
}

export default function TeamBondingPage() {
  return (
    <>
      <PageHeader
        crumb="Team Bonding"
        title="Team Bonding"
        lede="A glimpse into our firm's culture — moments from team outings, celebrations, and community events that bring us closer together."
      />
      <section className="wrap py-10 md:py-16">
        <RevealSection>
          <ImagePreviewGallery items={gallery} />
        </RevealSection>
      </section>
    </>
  );
}
