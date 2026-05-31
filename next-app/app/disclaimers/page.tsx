import type { Metadata } from "next";
import GoldText from "@/components/GoldText";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Disclaimers - Chris Choo & Thomas Law Chambers",
    description: "Legal disclaimer for the Chris Choo & Thomas Law Chambers website.",
  };
}

export default function DisclaimersPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <GoldText as="h1" variant="formal" className="text-4xl">
        Disclaimers
      </GoldText>

      <div className="mt-8 space-y-4 rounded-lg border border-gold/30 bg-surface p-6 text-sm leading-relaxed text-gold-light md:text-base">
        <p>
          This website is intended for informational purposes only. Nothing in this website is to be
          considered as either creating an attorney-client relationship between the reader and CCTLC or as
          rendering of legal advice for any specific matter. Readers are responsible for obtaining such
          advice from their own legal counsel.
        </p>
        <p>
          No client or other reader should act or refrain from acting on the basis of any information
          contained in this website without seeking appropriate legal or other professional advice on the
          particular facts and circumstances at issue. We accept no responsibility for loss which may arise
          from accessing or reliance on information contained on this website. We hereby expressly disclaim,
          to the fullest extent permitted by applicable law, any and all liability with respect to acts or
          omissions made by clients or other readers on the basis on such information.
        </p>
        <p>
          This website may contain links to external websites and external websites may link to this website.
          CCTLC is not responsible for the content or operation of any such external sites.
        </p>
      </div>
    </section>
  );
}
