import type { Metadata } from "next";
import GoldText from "@/components/GoldText";
import TeamMember from "@/components/TeamMember";

const team = [
  {
    name: "Choo Wai Hou, Chris",
    role: "Founder and Managing Partner",
    image: "/img/Chris.jpeg",
    bio: [
      "Founder and Managing Partner of Chris Choo & Thomas Law Chambers. He possesses an enduring passion for courtroom advocacy, a quality he believes is essential for being a skilled advocate. He specializes in criminal and civil litigation, alongside providing legal consultancy services to numerous local and international corporations. With a drive to excel, he aspires to become one of Malaysia's leading lawyers.",
      "His expertise encompasses defending clients against a wide array of charges, including s.302 of the Penal Code (Murder), s.39b Dangerous Drugs Act 1952 (Drug trafficking), s.376 of the Penal Code (Rape), and AMLA violations, among others.",
      "He is equally proficient in civil litigation, advocating for dispute resolution while demonstrating a readiness to litigate when necessary.",
    ],
  },
  {
    name: "Teo Ying Rou",
    role: "Senior Associate",
    image: "/img/YingRou.jpeg",
    bio: [
      "Ms Teo is a Senior Associate in Chris Choo & Thomas Law Chambers. She graduated with a LL.B (Hons) from Multimedia University (MMU). With expertise in drafting Sale and Purchase Agreements and extensive experience in sub-sale transactions for both landed and non-landed properties, as well as mixed developments, Ms Teo is dedicated to providing efficient and effective legal solutions across all aspects of property transactions.",
      "She also actively advises purchasers of developers' projects and prepares the necessary documentation for financial loan applications with major banking institutions in Malaysia. With a can-do spirit, she expeditiously approaches each case, aiming to ensure a seamless transaction for her client.",
    ],
  },
  {
    name: "Priscilla Tin",
    role: "Administrative Manager",
    image: "/img/Admin.jpeg",
    bio: [
      "Ms Tin serves as Administrative Manager, overseeing the firm's day-to-day office operations and administrative support for counsel and clients.",
      "Her work includes coordinating appointments and enquiries, managing office records and correspondence, and ensuring internal processes run smoothly so the legal team can focus on client matters.",
    ],
  },
];

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Our Team - Chris Choo & Thomas Law Chambers",
    description: "Meet the legal professionals at Chris Choo & Thomas Law Chambers.",
  };
}

export default function OurTeamPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <GoldText as="h1" variant="formal" className="text-4xl">
        Our Team
      </GoldText>

      <div className="mt-8 space-y-6">
        {team.map((member) => (
          <TeamMember key={member.name} {...member} />
        ))}
      </div>
    </section>
  );
}
