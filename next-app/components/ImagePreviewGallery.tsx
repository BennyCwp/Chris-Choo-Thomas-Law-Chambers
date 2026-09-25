"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";

export type GalleryItem = {
  image: string;
  caption: string;
};

const PREVIEW_MAX_WIDTH_PX = 1152; // 72rem

function getPreviewBounds() {
  if (typeof window === "undefined") {
    return { maxW: PREVIEW_MAX_WIDTH_PX, maxH: 600 };
  }
  return {
    maxW: Math.min(window.innerWidth * 0.85, PREVIEW_MAX_WIDTH_PX),
    maxH: window.innerHeight * 0.75,
  };
}

function fitPreviewSize(naturalW: number, naturalH: number, maxW: number, maxH: number) {
  const scale = Math.min(maxW / naturalW, maxH / naturalH);
  return {
    width: Math.round(naturalW * scale),
    height: Math.round(naturalH * scale),
  };
}

type ImagePreviewGalleryProps = {
  items: GalleryItem[];
  className?: string;
};

export default function ImagePreviewGallery({
  items,
  className = "grid grid-cols-2 gap-3.5 md:gap-[22px] lg:grid-cols-4",
}: ImagePreviewGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [previewBounds, setPreviewBounds] = useState(getPreviewBounds);
  // Natural size of the loaded preview, tagged with the index it belongs to.
  const [natural, setNatural] = useState<{ index: number; w: number; h: number } | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;

    const updateBounds = () => setPreviewBounds(getPreviewBounds());
    updateBounds();
    window.addEventListener("resize", updateBounds);
    return () => window.removeEventListener("resize", updateBounds);
  }, [selectedIndex]);

  const selected = selectedIndex !== null ? items[selectedIndex] : null;
  const hasPrev = selectedIndex !== null && selectedIndex > 0;
  const hasNext = selectedIndex !== null && selectedIndex < items.length - 1;
  const naturalSize = natural && natural.index === selectedIndex ? natural : null;
  const previewSize = naturalSize
    ? fitPreviewSize(naturalSize.w, naturalSize.h, previewBounds.maxW, previewBounds.maxH)
    : { width: previewBounds.maxW, height: previewBounds.maxH };

  const close = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((index) => (index !== null && index > 0 ? index - 1 : index));
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((index) => (index !== null && index < items.length - 1 ? index + 1 : index));
  }, [items.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, close, showPrev, showNext]);

  const navButton =
    "absolute top-1/2 z-20 -translate-y-1/2 border border-line bg-ink/60 px-3 py-2 text-ivory transition-colors hover:border-gold hover:text-gold-hi";

  return (
    <>
      <div className={className}>
        {items.map((item, index) => (
          <figure key={item.image}>
            <button
              type="button"
              onClick={() => setSelectedIndex(index)}
              className="gallery-thumb group"
              aria-label={`Preview ${item.caption}`}
            >
              <Image
                src={item.image}
                alt={item.caption}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />
              <span aria-hidden="true" className="gallery-view">
                View
              </span>
            </button>
            <figcaption className="mt-3 text-[12.5px] leading-[1.5] text-muted md:text-[13.5px]">{item.caption}</figcaption>
          </figure>
        ))}
      </div>

      {selected &&
        selectedIndex !== null &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Image preview"
          >
            <button type="button" onClick={close} className="absolute inset-0 bg-black/90" aria-label="Close preview" />

            <button
              type="button"
              onClick={close}
              className="absolute top-4 right-4 z-20 border border-line px-3 py-1 text-sm text-ivory transition-colors hover:border-gold hover:text-gold-hi"
            >
              Close
            </button>

            {hasPrev && (
              <button type="button" onClick={showPrev} className={`${navButton} left-2 sm:left-4`} aria-label="Previous image">
                ‹
              </button>
            )}

            {hasNext && (
              <button type="button" onClick={showNext} className={`${navButton} right-2 sm:right-4`} aria-label="Next image">
                ›
              </button>
            )}

            <div className="pointer-events-none relative z-10 flex flex-col items-center px-12 sm:px-16">
              <figure className="pointer-events-auto flex flex-col items-center">
                <div
                  className="relative overflow-hidden border border-gold"
                  style={{ width: previewSize.width, height: previewSize.height }}
                >
                  <Image
                    src={selected.image}
                    alt={selected.caption}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1280px) 1152px, 85vw"
                    priority
                    onLoad={(event) => {
                      const img = event.currentTarget;
                      setNatural({ index: selectedIndex, w: img.naturalWidth, h: img.naturalHeight });
                    }}
                  />
                </div>
                <figcaption className="mt-4 max-w-full text-center text-sm text-muted md:text-base">
                  {selected.caption}
                </figcaption>
              </figure>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
