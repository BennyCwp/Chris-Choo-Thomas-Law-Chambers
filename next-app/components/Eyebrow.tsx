import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  as?: "p" | "h2" | "h3";
  className?: string;
};

/** Gold uppercase label followed by the short gold rule. */
export default function Eyebrow({ children, as: Tag = "p", className = "" }: EyebrowProps) {
  return (
    <div className={className}>
      <Tag className="eyebrow">{children}</Tag>
      <div aria-hidden="true" className="rule mt-4 mb-6" />
    </div>
  );
}
