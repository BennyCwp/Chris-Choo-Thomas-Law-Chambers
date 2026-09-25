import Image from "next/image";
import RevealSection from "./RevealSection";
import type { TeamMember as Member } from "@/lib/team";

type TeamMemberProps = {
  member: Member;
};

export default function TeamMember({ member }: TeamMemberProps) {
  return (
    <RevealSection
      as="article"
      className="grid items-start gap-8 border-b border-line py-8 md:grid-cols-[260px_1fr] md:gap-14 md:py-10 lg:grid-cols-[300px_1fr]"
    >
      <div className="gold-frame mr-3">
        <Image
          src={member.image}
          alt={member.name}
          width={member.width}
          height={member.height}
          sizes="(min-width: 1024px) 300px, (min-width: 768px) 260px, 100vw"
          className="aspect-[4/5] w-full object-cover object-top"
        />
      </div>
      <div>
        <h2 className="font-display text-[30px] leading-[1.12] font-medium text-heading md:text-[34px]">{member.name}</h2>
        <p className="mt-2 mb-5 text-[11.5px] tracking-[0.22em] text-gold uppercase">{member.role}</p>
        <div className="space-y-3.5 text-body">
          {member.bio.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
