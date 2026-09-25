import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import TeamMember from "@/components/TeamMember";
import { TEAM } from "@/lib/team";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Our Team - Chris Choo & Thomas Law Chambers",
    description: "Meet the legal professionals at Chris Choo & Thomas Law Chambers.",
  };
}

export default function OurTeamPage() {
  return (
    <>
      <PageHeader crumb="Our Team" title="Our Team" />
      <section className="wrap pt-4 pb-16 md:pb-20">
        {TEAM.map((member) => (
          <TeamMember key={member.name} member={member} />
        ))}
      </section>
    </>
  );
}
