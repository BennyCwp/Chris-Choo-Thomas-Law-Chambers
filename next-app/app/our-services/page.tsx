import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ServiceList from "@/components/ServiceList";
import { SERVICES } from "@/lib/services";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Our Services - Chris Choo & Thomas Law Chambers",
    description: "Explore our legal services including litigation, corporate, conveyancing, criminal defence, and family law.",
  };
}

export default function OurServicesPage() {
  return (
    <>
      <PageHeader crumb="Our Services" title="Our Services" />
      <section className="wrap py-10 md:pt-16 md:pb-20">
        <ServiceList services={SERVICES} />
      </section>
    </>
  );
}
