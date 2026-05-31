import { ReactNode } from "react";

type GoldTextProps = {
  children: ReactNode;
  className?: string;
  as?: "span" | "p" | "h1" | "h2" | "h3" | "div";
  variant?: "gold" | "formal";
};

export default function GoldText({
  children,
  className = "",
  as = "span",
  variant = "gold",
}: GoldTextProps) {
  const Component = as;
  const gradientClass = variant === "formal" ? "gold-gradient formal-heading" : "gold-gradient";

  return <Component className={`${gradientClass} ${className}`.trim()}>{children}</Component>;
}
