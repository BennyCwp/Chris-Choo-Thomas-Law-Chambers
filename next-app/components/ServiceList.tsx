"use client";

import { type CSSProperties, useState } from "react";
import LineIcon from "./LineIcon";
import RevealSection from "./RevealSection";
import Spotlight from "./Spotlight";
import type { Service } from "@/lib/services";

type ServiceListProps = {
  services: Service[];
};

/**
 * Desktop (md+): every description is visible; the left column is a static heading.
 * Phone: each heading is an accordion button and all descriptions start collapsed.
 */
export default function ServiceList({ services }: ServiceListProps) {
  const [openSlugs, setOpenSlugs] = useState<string[]>([]);

  const toggle = (slug: string) =>
    setOpenSlugs((current) => (current.includes(slug) ? current.filter((s) => s !== slug) : [...current, slug]));

  return (
    <div>
      <p className="mb-3.5 text-[12.5px] text-muted md:hidden">Tap a service to read more.</p>
      <ol className="border-t border-line md:border-t-0">
        {services.map((service, index) => {
          const number = String(index + 1).padStart(2, "0");
          const open = openSlugs.includes(service.slug);
          const panelId = `service-${service.slug}`;

          return (
            <RevealSection
              key={service.slug}
              as="li"
              variant="draw"
              className="draw-rule"
              style={{ "--i": index % 3 } as CSSProperties}
            >
              <Spotlight className="service-row draw-item">
                <div className="service-head hidden md:grid">
                  <span className="service-num spot-num draw-text" style={{ "--t": "50ms" } as CSSProperties}>
                    {number}
                  </span>
                  <LineIcon name={service.icon} className="h-7 w-7" />
                  <h2 className="service-title spot-title draw-text" style={{ "--t": "200ms" } as CSSProperties}>
                    {service.title}
                  </h2>
                </div>

                <h2 className="md:hidden">
                  <button
                    type="button"
                    className="service-toggle"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => toggle(service.slug)}
                  >
                    <span className="service-num draw-text">{number}</span>
                    <LineIcon name={service.icon} className="h-6 w-6" />
                    <span className="service-title draw-text" style={{ "--t": "150ms" } as CSSProperties}>
                      {service.title}
                    </span>
                    <span aria-hidden="true" className="service-pm" />
                  </button>
                </h2>

                <div id={panelId} className="service-panel" data-open={open}>
                  <div className="service-panel-inner">
                    <p className="service-desc draw-text" style={{ "--t": "400ms" } as CSSProperties}>
                      {service.description}
                    </p>
                  </div>
                </div>
              </Spotlight>
            </RevealSection>
          );
        })}
      </ol>
    </div>
  );
}
