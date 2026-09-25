import type { IconName } from "@/components/LineIcon";

export type Service = {
  slug: string;
  title: string;
  icon: IconName;
  /** One-line summary for the home page card (spec §9). */
  summary: string;
  /** Full description on Our Services. */
  description: string;
};

export const SERVICES: Service[] = [
  {
    slug: "conveyancing",
    title: "Conveyancing",
    icon: "conveyancing",
    summary: "Buying, selling or transferring property, handled with professionalism and efficiency.",
    description:
      "Whether you're buying, selling, or transferring property, our expert team is here to facilitate your transaction with professionalism and efficiency.",
  },
  {
    slug: "corporate",
    title: "Corporate",
    icon: "corporate",
    summary: "Legal advisor to local enterprises and international corporations.",
    description:
      "We have vast experience in corporate law. Our clientele comprises both prominent local enterprises and esteemed international corporations. We currently serve as legal advisors to a minimum of twenty companies, encompassing both local and international sectors, with additional partnerships on the horizon.",
  },
  {
    slug: "dispute-resolution",
    title: "Corporate & Commercial Dispute Resolution",
    icon: "dispute",
    summary: "From pre-litigation and mediation through to trial.",
    description:
      "Our approach to dispute resolution is tailored to meet our clients' business needs, whether it involves safeguarding their interests, pre-litigation, negotiating settlements through mediation, or litigating the matter to trial. We prioritize collaborative strategy planning with our clients and international instructing solicitors. Our philosophy emphasizes crafting effective interlocutory strategies, meticulous trial preparation, and a commitment to alternative dispute resolution.",
  },
  {
    slug: "criminal-defence",
    title: "Criminal Defence",
    icon: "criminal",
    summary: "Extensive experience across serious charges under the Penal Code, DDA and AMLA.",
    description:
      "We bring extensive expertise in handling cases encompassing various legal statutes, including but not limited to s.302 of the Penal Code (Murder), s.39b Dangerous Drugs Act 1952 (Drug trafficking), s.376 of the Penal Code (Rape), and AMLA.",
  },
  {
    slug: "employment",
    title: "Employment & Industrial Relations",
    icon: "employment",
    summary: "Representing both employees and employers.",
    description:
      "We specialize in representing both employee and employers, offering comprehensive legal services across both contentious and non-contentious employment law matters.",
  },
  {
    slug: "family-law",
    title: "Family Law",
    icon: "family",
    summary: "Divorce, maintenance, custody, adoption and annulment.",
    description:
      "We take pride in our attentive approach, actively listening to our clients' needs. Whether it's navigating joint or single petitions for divorce, addressing matters of maintenance, custody, adoption, or even marriage annulment, our commitment remains unwavering: to tailor the best possible solution to your unique circumstances.",
  },
  {
    slug: "franchising",
    title: "Franchising",
    icon: "franchise",
    summary: "Registration and approvals under Malaysian franchise regulations.",
    description:
      "We support international franchisors in navigating Malaysian franchise regulations, aiding in the registration and approval processes for granting franchises within Malaysia. Additionally, we offer guidance to prospective franchisees, ensuring they understand their rights and responsibilities when negotiating franchise agreements.",
  },
  {
    slug: "wills-probate",
    title: "Wills & Probate",
    icon: "wills",
    summary: "Guidance for families, executors, trustees and beneficiaries.",
    description:
      "With significant expertise in wills and probate, we offer comprehensive guidance and representation to families, executors, administrators, trustees, and beneficiaries. Whether it's navigating contentious or non-contentious probate, trust, or estate matters, we're here to support you every step of the way.",
  },
];
