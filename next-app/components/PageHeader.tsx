import Link from "next/link";

type PageHeaderProps = {
  crumb: string;
  title: string;
  lede?: string;
};

export default function PageHeader({ crumb, title, lede }: PageHeaderProps) {
  return (
    <div className="page-header">
      <div className="wrap py-9 md:pt-14 md:pb-11">
        <nav aria-label="Breadcrumb" className="text-[11.5px] tracking-[0.14em] text-muted uppercase">
          <Link href="/" className="hover:text-gold-hi">
            Home
          </Link>
          <span aria-hidden="true" className="mx-1.5 text-gold">
            /
          </span>
          <span aria-current="page">{crumb}</span>
        </nav>
        <h1 className="mt-3.5 font-display text-[40px] leading-[1.05] font-medium text-heading md:text-[54px]">{title}</h1>
        <div aria-hidden="true" className="rule rule-draw mt-4" />
        {lede ? <p className="mt-5 max-w-[620px] text-body">{lede}</p> : null}
      </div>
    </div>
  );
}
