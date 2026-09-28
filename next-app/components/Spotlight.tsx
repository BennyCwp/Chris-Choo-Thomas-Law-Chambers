"use client";

import { type CSSProperties, type PointerEvent, type ReactNode, useRef } from "react";

type SpotlightProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

/** "Candlelight" hover: a soft gold glow follows the mouse. The CSS limits it to fine pointers. */
export default function Spotlight({ children, className = "", style }: SpotlightProps) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const element = ref.current;
    if (!element) return;
    const { clientX, clientY } = event;

    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const box = element.getBoundingClientRect();
      element.style.setProperty("--x", `${clientX - box.left}px`);
      element.style.setProperty("--y", `${clientY - box.top}px`);
    });
  }

  return (
    <div ref={ref} onPointerMove={onPointerMove} style={style} className={`spotlight ${className}`.trim()}>
      <span aria-hidden="true" className="spotlight-glow" />
      {children}
    </div>
  );
}
