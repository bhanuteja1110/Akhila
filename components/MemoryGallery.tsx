"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GALLERY_CONTENT, GALLERY_MEMORIES } from "@/data/memories";
import type { GalleryMemory } from "@/data/types";
import { EditorialImage } from "./EditorialImage";
import { PhotoLightbox } from "./PhotoLightbox";

const CINEMA_EASE = [0.22, 1, 0.36, 1] as const;

interface MemoryGalleryProps {
  availableAssets: Record<string, boolean>;
}

function getEditorialGridClasses(index: number): string {
  const pattern = index % 10;
  switch (pattern) {
    case 0:
      return "md:col-span-7 md:col-start-1";
    case 1:
      return "md:col-span-4 md:col-start-9 md:mt-20";
    case 2:
      return "md:col-span-5 md:col-start-2";
    case 3:
      return "md:col-span-6 md:col-start-7 md:-mt-8";
    case 4:
      return "md:col-span-5 md:col-start-4";
    case 5:
      return "md:col-span-5 md:col-start-1";
    case 6:
      return "md:col-span-6 md:col-start-7 md:mt-16";
    case 7:
      return "md:col-span-7 md:col-start-2";
    case 8:
      return "md:col-span-4 md:col-start-9 md:-mt-10";
    default:
      return "md:col-span-8 md:col-start-3";
  }
}

export function MemoryGallery({ availableAssets }: MemoryGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const renderCard = (memory: GalleryMemory, index: number) => {
    const isPolaroid = memory.layout === "polaroid";
    const tiltClass =
      index % 2 === 1
        ? "md:-rotate-[1deg] md:hover:rotate-0"
        : "md:rotate-[0.9deg] md:hover:rotate-0";

    return (
      <motion.figure
        key={memory.id}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{
          duration: 0.95,
          delay: Math.min((index % 2) * 0.12, 0.2),
          ease: CINEMA_EASE,
        }}
        className={`w-full ${getEditorialGridClasses(index)}`}
      >
        <button
          type="button"
          onClick={() => setActiveIndex(index)}
          aria-label={`Open ${memory.slotNumber}: ${memory.caption}`}
          className={`group block w-full text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink-dark/60 focus-visible:ring-offset-4 focus-visible:ring-offset-ivory ${
            isPolaroid
              ? `bg-[#FBF8F3] p-3.5 pb-11 sm:p-4 sm:pb-12 border border-ink-dark/10 shadow-[0_20px_48px_-24px_rgba(28,23,30,0.22)] transition-transform duration-700 ease-cinema ${tiltClass}`
              : ""
          }`}
        >
          <div className={`relative w-full overflow-hidden ${memory.aspectClass}`}>
            <EditorialImage
              src={memory.src}
              targetPath={memory.targetPath}
              alt={memory.alt}
              variant={isPolaroid ? "polaroid" : "ivory-mat"}
              slotNumber={memory.slotNumber}
              aspectRatioLabel={memory.aspectRatio}
              hasAsset={Boolean(availableAssets[memory.src])}
              className="h-full w-full transition-transform duration-1000 ease-cinema group-hover:scale-[1.025]"
              imgClassName={memory.objectPositionClass ?? ""}
            />
          </div>

          <figcaption
            className={
              isPolaroid
                ? "mt-5 flex flex-col gap-1 px-1"
                : "mt-4 flex flex-col gap-1.5 border-t border-ink-dark/15 pt-3.5"
            }
          >
            {isPolaroid ? (
              <>
                <span
                  className={`font-script text-xl sm:text-2xl leading-snug ${
                    memory.isPlaceholderCaption
                      ? "text-ink-dark/55"
                      : "text-ink-dark/85"
                  }`}
                >
                  {memory.caption}
                </span>
                <span className="chapter-kicker text-[10px] text-ink-dark/50">
                  {memory.date
                    ? `${memory.slotNumber} · ${memory.date}`
                    : memory.slotNumber}
                </span>
              </>
            ) : (
              <>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="chapter-kicker text-[10px] text-ink-dark/55">
                    {memory.slotNumber}
                  </span>
                  {memory.date && (
                    <span className="chapter-kicker text-[10px] text-ink-dark/55">
                      {memory.date}
                    </span>
                  )}
                </div>
                <span
                  className={`font-serif text-xl sm:text-2xl font-normal leading-snug transition-colors duration-500 group-hover:text-burgundy ${
                    memory.isPlaceholderCaption
                      ? "italic text-ink-dark/55"
                      : "text-ink-dark"
                  }`}
                >
                  {memory.caption}
                </span>
              </>
            )}
          </figcaption>
        </button>
      </motion.figure>
    );
  };

  return (
    <section
      id="chapter-03"
      data-chapter="03"
      data-theme="ivory"
      aria-label="Chapter 03 — Our Little Universe"
      className="archival-paper theme-ivory relative overflow-hidden py-28 sm:py-40 md:py-48 px-6 sm:px-10 lg:px-14"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Editorial monograph header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: CINEMA_EASE }}
          className="max-w-2xl"
        >
          <p className="chapter-kicker text-burgundy/85">
            {GALLERY_CONTENT.chapterLabel}
          </p>
          <h2 className="mt-5 font-serif font-light text-4xl sm:text-5xl md:text-6xl leading-[1.08] tracking-[-0.015em] text-ink-dark">
            {GALLERY_CONTENT.heading}
          </h2>
          <p className="mt-5 font-serif italic text-lg sm:text-xl text-ink-muted-dark leading-relaxed">
            {GALLERY_CONTENT.subheading}
          </p>
          <div className="mt-8 h-px w-16 bg-ink-dark/20" aria-hidden="true" />
        </motion.div>

        {/* Curated asymmetrical editorial gallery */}
        <div className="mt-16 sm:mt-24 grid grid-cols-1 gap-y-16 md:grid-cols-12 md:gap-x-8 lg:gap-x-10 md:gap-y-20 lg:gap-y-24 items-start">
          {GALLERY_MEMORIES.map((memory, index) => renderCard(memory, index))}
        </div>
      </div>

      {/* Full-screen cinematic lightbox */}
      <PhotoLightbox
        memories={GALLERY_MEMORIES}
        activeIndex={activeIndex}
        availableAssets={availableAssets}
        onClose={() => setActiveIndex(null)}
        onNavigate={(nextIndex) => setActiveIndex(nextIndex)}
      />
    </section>
  );
}
