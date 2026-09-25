import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Hiring - Chris Choo & Thomas Law Chambers",
    description: "Career opportunities at Chris Choo & Thomas Law Chambers.",
  };
}

export default function HiringPage() {
  return (
    <>
      <PageHeader
        crumb="Careers"
        title="Hiring"
        lede="If you are interested to join our team, please review the poster below."
      />
      <section className="wrap py-10 md:py-16">
        <div className="gold-frame mr-3 border border-line bg-charcoal p-2.5 sm:mx-auto sm:max-w-[560px] md:p-[18px]">
          <Image
            src="/img/Hiring.jpeg"
            alt="Hiring poster"
            width={809}
            height={1080}
            sizes="(min-width: 640px) 560px, 100vw"
            className="h-auto w-full"
          />
        </div>
      </section>
    </>
  );
}
