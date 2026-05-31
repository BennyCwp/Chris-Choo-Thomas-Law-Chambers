"use client";

import { useId, useState } from "react";
import Image from "next/image";
import GoldText from "./GoldText";

type ServiceCardProps = {
  title: string;
  image: string;
  description: string;
};

export default function ServiceCard({ title, image, description }: ServiceCardProps) {
  const [isMobileDescriptionOpen, setIsMobileDescriptionOpen] = useState(false);
  const descriptionId = useId();

  return (
    <article className="service-card-frame group flex flex-col overflow-hidden">
      <GoldText as="h3" variant="formal" className="px-4 pt-4 pb-2 text-center text-xl leading-tight md:text-2xl">
        {title}
      </GoldText>
      <div className="relative flex min-h-[20vh] flex-1 items-center justify-center px-4 pb-4 max-[440px]:min-h-[25vh]">
        <Image
          src={image}
          alt={title}
          width={250}
          height={150}
          className="h-auto max-h-[15vh] w-auto min-w-[200px] max-w-[250px] object-contain max-[440px]:min-w-0 max-[440px]:max-h-[19vh] max-[440px]:max-w-[45vw]"
        />
        <div
          id={descriptionId}
          className={`absolute inset-y-0 right-0 flex w-full items-center bg-[#1b1b14]/95 px-5 py-4 transition-transform duration-700 ease-out ${
            isMobileDescriptionOpen ? "translate-x-0" : "translate-x-full"
          } md:translate-x-full md:group-hover:translate-x-0`}
        >
          <p className="text-sm leading-relaxed text-gold-light">{description}</p>
        </div>
      </div>
      <div className="px-4 pb-5 md:hidden">
        <button
          type="button"
          aria-expanded={isMobileDescriptionOpen}
          aria-controls={descriptionId}
          onClick={() => setIsMobileDescriptionOpen((prev) => !prev)}
          className="w-full rounded border border-gold/30 px-3 py-2 text-sm text-gold-light transition-colors hover:border-gold hover:text-gold"
        >
          {isMobileDescriptionOpen ? "Hide description" : "Show description"}
        </button>
      </div>
    </article>
  );
}
