"use client";

import { type CSSProperties, type ElementType, type ReactNode, useEffect, useRef } from "react";

type RevealSectionProps = {
  children: ReactNode;
  className?: string;
  /** "fade": the block fades up. "draw": .line-icon strokes draw, .draw-text fades up, .draw-rule extends. */
  variant?: "fade" | "draw";
  as?: "div" | "section" | "article" | "li";
  style?: CSSProperties;
};

/** Adds "is-in" once, the first time the element scrolls into view. The CSS in globals.css does the rest. */
export default function RevealSection({
  children,
  className = "",
  variant = "fade",
  as = "div",
  style,
}: RevealSectionProps) {
  // Asserted (not annotated) so TypeScript doesn't narrow to the literal union and demand one ref type per tag.
  const Tag = as as ElementType;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      element.classList.add("is-in");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.disconnect();
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} style={style} className={`reveal-${variant} ${className}`.trim()}>
      {children}
    </Tag>
  );
}
