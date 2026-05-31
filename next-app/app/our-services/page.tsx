import type { Metadata } from "next";
import GoldText from "@/components/GoldText";
import RevealSection from "@/components/RevealSection";
import ServiceCard from "@/components/ServiceCard";

const services = [
  {
    title: "Conveyancing",
    image: "/img/Conveyancing.jpeg",
    description:
      "Whether you're buying, selling, or transferring property, our expert team is here to facilitate your transaction with professionalism and efficiency.",
  },
  {
    title: "Corporate",
    image: "/img/Corporate.jpeg",
    description:
      "We have vast experience in corporate law. Our clientele comprises both prominent local enterprises and esteemed international corporations. We currently serve as legal advisors to a minimum of twenty companies, encompassing both local and international sectors, with additional partnerships on the horizon.",
  },
  {
    title: "Corporate & Commercial Dispute Resolution",
    image: "/img/Commercial.jpeg",
    description:
      "Our approach to dispute resolution is tailored to meet our clients' business needs, whether it involves safeguarding their interests, pre-litigation, negotiating settlements through mediation, or litigating the matter to trial. We prioritize collaborative strategy planning with our clients and international instructing solicitors. Our philosophy emphasizes crafting effective interlocutory strategies, meticulous trial preparation, and a commitment to alternative dispute resolution.",
  },
  {
    title: "Criminal Defence",
    image: "/img/Criminal.jpeg",
    description:
      "We bring extensive expertise in handling cases encompassing various legal statutes, including but not limited to s.302 of the Penal Code (Murder), s.39b Dangerous Drugs Act 1952 (Drug trafficking), s.376 of the Penal Code (Rape), and AMLA.",
  },
  {
    title: "Employment & Industrial Relations",
    image: "/img/IndustrialRelation.jpeg",
    description:
      "We specialize in representing both employee and employers, offering comprehensive legal services across both contentious and non-contentious employment law matters.",
  },
  {
    title: "Family Law",
    image: "/img/FamilyLaw.jpeg",
    description:
      "We take pride in our attentive approach, actively listening to our clients' needs. Whether it's navigating joint or single petitions for divorce, addressing matters of maintenance, custody, adoption, or even marriage annulment, our commitment remains unwavering: to tailor the best possible solution to your unique circumstances.",
  },
  {
    title: "Franchising",
    image: "/img/Franchise.jpeg",
    description:
      "We support international franchisors in navigating Malaysian franchise regulations, aiding in the registration and approval processes for granting franchises within Malaysia. Additionally, we offer guidance to prospective franchisees, ensuring they understand their rights and responsibilities when negotiating franchise agreements.",
  },
  {
    title: "Wills & Probate",
    image: "/img/Will.jpeg",
    description:
      "With significant expertise in wills and probate, we offer comprehensive guidance and representation to families, executors, administrators, trustees, and beneficiaries. Whether it's navigating contentious or non-contentious probate, trust, or estate matters, we're here to support you every step of the way.",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Our Services - Chris Choo & Thomas Law Chambers",
    description: "Explore our legal services including litigation, corporate, conveyancing, criminal defence, and family law.",
  };
}

export default function OurServicesPage() {
  return (
    <RevealSection className="mx-auto max-w-6xl px-4 py-12">
      <GoldText as="h1" variant="formal" className="text-4xl">
        Our Services
      </GoldText>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
    </RevealSection>
  );
}
