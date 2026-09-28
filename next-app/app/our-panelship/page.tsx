import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import RevealSection from "@/components/RevealSection";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Our Panelship - Chris Choo & Thomas Law Chambers",
    description: "Our approved panelship and institutional legal partnerships.",
  };
}

export default function OurPanelshipPage() {
  return (
    <>
      <PageHeader crumb="Our Panelship" title="Our Panelship" />
      <section className="wrap py-10 md:py-16">
        <RevealSection className="grid items-center gap-6 border border-line bg-charcoal p-6 md:grid-cols-[320px_1fr] md:gap-12 md:p-10">
          <div className="logo-tile h-[120px] md:h-[170px]">
            <div className="relative h-full w-full">
              <Image src="/img/cimb.jpg" alt="CIMB Bank" fill sizes="320px" className="object-contain" />
            </div>
          </div>
          <div>
            <p className="eyebrow">Approved panel</p>
            <h2 className="mt-2 mb-3.5 font-display text-[34px] leading-[1.12] font-medium text-heading">CIMB Bank</h2>
            <p className="text-body">
              We are honored to have been selected as a member of CIMB Islamic Bank Berhad and CIMB Bank
              Berhad&apos;s approved mortgage panel of solicitors.
            </p>
          </div>
        </RevealSection>
      </section>
    </>
  );
}
