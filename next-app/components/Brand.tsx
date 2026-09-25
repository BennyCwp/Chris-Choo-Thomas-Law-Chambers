type BrandProps = {
  /** "header" breaks the English name onto two lines below the lg breakpoint. */
  variant?: "header" | "footer";
};

export default function Brand({ variant = "header" }: BrandProps) {
  const isHeader = variant === "header";

  return (
    <span className="block">
      <span
        className={`block font-display leading-[1.1] font-semibold text-gold-hi ${
          isHeader ? "text-[16.5px] lg:text-[18px] lg:whitespace-nowrap xl:text-[21px]" : "text-[19px] md:text-[23px]"
        }`}
      >
        Chris Choo &amp; Thomas {isHeader ? <br className="lg:hidden" /> : null}Law Chambers
      </span>
      <span className="brand-sub mt-[3px] block whitespace-nowrap text-muted uppercase">
        Advocates &amp; Solicitors
        <span aria-hidden="true" className="mx-1">
          ·
        </span>
        <span lang="zh-Hans" className="brand-zh font-zh normal-case">
          朱与林律师事务所
        </span>
      </span>
    </span>
  );
}
