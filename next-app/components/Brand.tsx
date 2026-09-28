type BrandProps = {
  /**
   * "header": below the lg breakpoint the English name is larger and breaks onto two lines,
   * and the Chinese name gets its own line ("Advocates & Solicitors" is hidden there).
   */
  variant?: "header" | "footer";
};

export default function Brand({ variant = "header" }: BrandProps) {
  const isHeader = variant === "header";

  return (
    <span className={isHeader ? "block brand-header" : "block"}>
      <span
        className={`block font-display leading-[1.1] font-semibold text-gold-hi ${
          isHeader ? "text-[19.5px] lg:text-[18px] lg:whitespace-nowrap xl:text-[21px]" : "text-[19px] md:text-[23px]"
        }`}
      >
        Chris Choo &amp; Thomas {isHeader ? <br className="lg:hidden" /> : null}Law Chambers
      </span>
      <span className="brand-sub mt-[3px] block whitespace-nowrap text-muted uppercase">
        <span className={isHeader ? "max-lg:hidden" : undefined}>Advocates &amp; Solicitors</span>
        <span aria-hidden="true" className={isHeader ? "mx-1 max-lg:hidden" : "mx-1"}>
          ·
        </span>
        <span lang="zh-Hans" className="brand-zh font-zh normal-case">
          朱与林律师事务所
        </span>
      </span>
    </span>
  );
}
