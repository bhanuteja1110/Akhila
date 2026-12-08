"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { TIMELINE_CONTENT, TIMELINE_ENTRIES } from "@/data/memories";
import { EditorialImage } from "./EditorialImage";
import { SpecialMemory } from "./SpecialMemory";

const CINEMA_EASE = [0.22, 1, 0.36, 1] as const;

interface MemoryTimelineProps {
  availableAssets: Record<string, boolean>;
}

export function MemoryTimeline({ availableAssets }: MemoryTimelineProps) {
  const spineContainerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: spineContainerRef,
    offset: ["start 75%", "end 65%"],
  });

  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="chapter-04"
      data-chapter="04"
      data-theme="dark"
      aria-label="Chapter 04 — Little Moments, Forever Memories"
      className="film-grain relative overflow-hidden bg-midnight py-28 sm:py-40 md:py-48 px-6 sm:px-10"
    >
      {/* Subtle architectural dark gradient depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(20, 17, 22, 1) 0%, rgba(30, 24, 34, 0.72) 50%, rgba(20, 17, 22, 1) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: CINEMA_EASE }}
          className="max-w-2xl"
        >
          <p className="chapter-kicker text-gold-champagne">
            {TIMELINE_CONTENT.chapterLabel}
          </p>
          <h2 className="mt-5 font-serif font-light text-4xl sm:text-5xl md:text-6xl leading-[1.1] tracking-[-0.015em] text-ink-light">
            {TIMELINE_CONTENT.heading}
          </h2>
          <div className="mt-8 h-px w-16 bg-gold-champagne/35" aria-hidden="true" />
        </motion.div>

        {/* Scroll-drawn vertical timeline spine */}
        <div ref={spineContainerRef} className="relative mt-20 sm:mt-24">
          {/* Static subtle background track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 md:left-[12.5rem] w-px bg-ink-light/15"
          />

          {/* Animated scroll-drawn gold spine */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: spineScaleY,
              transformOrigin: "top",
            }}
            className="absolute top-2 bottom-2 left-3 md:left-[12.5rem] w-px bg-gradient-to-b from-gold-champagne via-rose-dusty/80 to-gold-champagne/40"
          />

          <ol className="space-y-16 sm:space-y-20">
            {TIMELINE_ENTRIES.map((entry, index) => (
              <motion.li
                key={entry.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.9,
                  delay: Math.min(index * 0.06, 0.18),
                  ease: CINEMA_EASE,
                }}
                className="relative grid grid-cols-1 md:grid-cols-[12.5rem_1fr] md:gap-12 pl-10 md:pl-0"
              >
                {/* Node marker on spine */}
                <span
                  aria-hidden="true"
                  className={`absolute left-[7px] md:left-[calc(12.5rem-5px)] top-2.5 h-[11px] w-[11px] rounded-full border ${
                    entry.isConfirmed
                      ? "border-gold-champagne bg-gold-champagne shadow-[0_0_16px_rgba(216,197,165,0.45)]"
                      : "border-gold-champagne/45 bg-midnight"
                  }`}
                />

                {/* Date column */}
                <div className="md:pr-8 md:text-right md:pt-1">
                  <span
                    className={`chapter-kicker text-[11px] ${
                      entry.isConfirmed
                        ? "text-gold-champagne"
                        : "text-ink-light/45"
                    }`}
                  >
                    {entry.date}
                  </span>
                </div>

                {/* Content column */}
                <div
                  className={
                    entry.isConfirmed
                      ? "mt-2 md:mt-0 border-l border-transparent"
                      : "mt-2 md:mt-0 border border-dashed border-ink-light/15 bg-charcoal/30 px-5 py-5 sm:px-6 sm:py-6"
                  }
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <h3
                      className={`font-serif font-light text-2xl sm:text-3xl leading-snug ${
                        entry.isConfirmed
                          ? "text-ink-light"
                          : "italic text-ink-light/60"
                      }`}
                    >
                      {entry.title}
                    </h3>
                    {!entry.isConfirmed && (
                      <span className="chapter-kicker text-[9px] text-gold-champagne/65 border border-gold-champagne/25 px-2 py-0.5">
                        Editable Slot
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-3 text-base sm:text-lg leading-relaxed ${
                      entry.isPlaceholderDescription
                        ? "font-serif italic text-ink-light/55"
                        : "font-serif font-light text-ink-muted-light"
                    }`}
                  >
                    {entry.description}
                  </p>

                  {entry.imageSrc && entry.imageTargetPath && (
                    <div className="mt-6 max-w-md aspect-[16/10] overflow-hidden">
                      <EditorialImage
                        src={entry.imageSrc}
                        targetPath={entry.imageTargetPath}
                        alt={entry.imageAlt ?? entry.title}
                        variant="dark-frame"
                        hasAsset={Boolean(availableAssets[entry.imageSrc])}
                        className="h-full w-full"
                      />
                    </div>
                  )}
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* Dedicated Museum Centerpiece — "110" */}
        <SpecialMemory />
      </div>
    </section>
  );
}
