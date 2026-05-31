import Image from "next/image";
import GoldText from "./GoldText";

type TeamMemberProps = {
  name: string;
  role?: string;
  image: string;
  bio: string[];
};

export default function TeamMember({ name, role, image, bio }: TeamMemberProps) {
  return (
    <article className="grid gap-6 rounded-lg border border-gold/30 bg-surface p-5 md:grid-cols-[240px_1fr]">
      <div className="relative mx-auto h-72 w-56 overflow-hidden rounded border border-gold/30">
        <Image src={image} alt={name} fill className="object-cover" />
      </div>
      <div>
        <GoldText as="h3" variant="formal" className="text-2xl">
          {name}
        </GoldText>
        {role ? <p className="mt-1 text-sm uppercase tracking-wide text-gold-light/90">{role}</p> : null}
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-gold-light">
          {bio.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
