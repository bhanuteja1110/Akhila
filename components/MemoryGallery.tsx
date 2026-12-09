"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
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
      return "md:col-span-5 md:col-start-1";
    case 3:
      return "md:col-span-5 md:col-start-7 md:mt-16";
    case 4:
      return "md:col-span-5 md:col-start-4";
    case 5:
      return "md:col-span-5 md:col-start-1";
    case 6:
      return "md:col-span-5 md:col-start-7 md:mt-16";
    case 7:
      return "md:col-span-7 md:col-start-1";
    case 8:
      return "md:col-span-4 md:col-start-9 md:mt-16";
    default:
      return "md:col-span-5 md:col-start-4";
  }
}

interface GalleryCardProps {
  memory: GalleryMemory;
  index: number;
  hasAsset: boolean;
  enableParallax: boolean;
  onOpen: () => void;
}

function GalleryCard({
  memory,
  index,
  hasAsset,
  enableParallax,
  onOpen,
}: GalleryCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  // Ultra-subtle GPU-composited vertical parallax drift on desktop only for zero mobile overlap/jank
  const driftRange = enableParallax
    ? index % 2 === 1
      ? [14, -14]
      : [-8, 8]
    : [0, 0];
  const parallaxY = useTransform(scrollYProgress, [0, 1], driftRange);

  const isPolaroid = memory.layout === "polaroid";
  const tiltClass =
    index % 2 === 1
      ? "md:-rotate-[1.1deg] md:hover:rotate-0"
      : "md:rotate-[0.95deg] md:hover:rotate-0";

  const trimmedCaption = memory.caption.trim();
  const hasCaption = trimmedCaption.length > 0;
  const ariaLabel = hasCaption
    ? `Open ${memory.slotNumber}: ${trimmedCaption}`
    : `Open ${memory.slotNumber}`;

  return (
    <motion.figure
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.95,
        delay: Math.min((index % 2) * 0.1, 0.16),
        ease: CINEMA_EASE,
      }}
      style={enableParallax ? { y: parallaxY } : undefined}
      className={`w-full ${enableParallax ? "will-change-transform" : ""} ${getEditorialGridClasses(index)}`}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={ariaLabel}
        className={`group block w-full text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink-dark/60 focus-visible:ring-offset-4 focus-visible:ring-offset-ivory ${
          isPolaroid
            ? `bg-[#FBF8F3] p-3.5 pb-10 sm:p-4 sm:pb-12 border border-ink-dark/10 shadow-[0_22px_52px_-26px_rgba(28,23,30,0.22)] transition-all duration-700 ease-cinema hover:-translate-y-1.5 hover:shadow-[0_32px_68px_-28px_rgba(50,29,42,0.28)] ${tiltClass}`
            : "transition-transform duration-700 ease-cinema hover:-translate-y-1"
        }`}
      >
        <div
          className={`relative w-full overflow-hidden ${memory.aspectClass} ${
            hasAsset ? "photo-satin-frame" : ""
          }`}
        >
          <EditorialImage
            src={memory.src}
            targetPath={memory.targetPath}
            alt={memory.alt}
            variant={isPolaroid ? "polaroid" : "ivory-mat"}
            slotNumber={memory.slotNumber}
            aspectRatioLabel={memory.aspectRatio}
            hasAsset={hasAsset}
            className="h-full w-full transition-transform duration-1000 ease-cinema group-hover:scale-[1.03]"
            imgClassName={memory.objectPositionClass ?? ""}
          />
        </div>

        <figcaption
          className={
            isPolaroid
              ? "mt-5 flex flex-col gap-1.5 px-1"
              : "mt-4 flex flex-col gap-1.5 border-t border-ink-dark/15 pt-3.5"
          }
        >
          {isPolaroid ? (
            <>
              {hasCaption && (
                <span className="font-script text-xl sm:text-2xl leading-snug text-ink-dark/85">
                  {trimmedCaption}
                </span>
              )}
              <span className="chapter-kicker text-[10px] text-ink-dark/50 flex items-center gap-2">
                <span>
                  {memory.date
                    ? `${memory.slotNumber} · ${memory.date}`
                    : memory.slotNumber}
                </span>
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
              {hasCaption && (
                <span className="font-serif text-xl sm:text-2xl font-normal leading-snug text-ink-dark transition-colors duration-500 group-hover:text-burgundy">
                  {trimmedCaption}
                </span>
              )}
            </>
          )}
        </figcaption>
      </button>
    </motion.figure>
  );
}

export function MemoryGallery({ availableAssets }: MemoryGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [enableParallax, setEnableParallax] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)"
    );
    const update = () => setEnableParallax(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const handleClose = useCallback(() => setActiveIndex(null), []);
  const handleNavigate = useCallback((nextIndex: number) => {
    setActiveIndex(nextIndex);
  }, []);

  return (
    <section
      id="chapter-03"
      data-chapter="03"
      data-theme="ivory"
      aria-label="Chapter 03 — Our Little Universe"
      className="archival-paper theme-ivory relative overflow-hidden pt-32 pb-24 sm:pt-44 sm:pb-32 md:pt-52 md:pb-36 px-6 sm:px-10 lg:px-14"
    >
      {/* Delicate warm-paper top depth shading from dark Chapter 02 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20"
        style={{
          background:
            "linear-gradient(180deg, rgba(28, 23, 30, 0.08) 0%, rgba(244, 238, 232, 0) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Editorial monograph header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.95, ease: CINEMA_EASE }}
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
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.0, delay: 0.18, ease: CINEMA_EASE }}
            style={{ transformOrigin: "left" }}
            className="mt-8 h-px w-16 bg-gradient-to-r from-burgundy/45 to-transparent"
            aria-hidden="true"
          />
        </motion.div>

        {/* Curated asymmetrical editorial gallery */}
        <div className="mt-16 sm:mt-24 grid grid-cols-1 gap-y-16 md:grid-cols-12 md:gap-x-8 lg:gap-x-10 md:gap-y-24 lg:gap-y-28 items-start">
          {GALLERY_MEMORIES.map((memory, index) => (
            <GalleryCard
              key={memory.id}
              memory={memory}
              index={index}
              hasAsset={Boolean(availableAssets[memory.src])}
              enableParallax={enableParallax}
              onOpen={() => setActiveIndex(index)}
            />
          ))}
        </div>

        {/* Seamless editorial chapter ornament leading into Chapter 04 */}
        <div
          aria-hidden="true"
          className="mt-24 sm:mt-32 flex items-center justify-center gap-4"
        >
          <span className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent to-burgundy/25" />
          <span className="h-1.5 w-1.5 rotate-45 border border-burgundy/35" />
          <span className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent to-burgundy/25" />
        </div>
      </div>

      {/* Full-screen cinematic lightbox */}
      <PhotoLightbox
        memories={GALLERY_MEMORIES}
        activeIndex={activeIndex}
        availableAssets={availableAssets}
        onClose={handleClose}
        onNavigate={handleNavigate}
      />
    </section>
  );
}
