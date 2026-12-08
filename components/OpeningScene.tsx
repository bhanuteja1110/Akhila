"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { CHAPTER_01_OPENING } from "@/data/story";
import { EditorialImage } from "./EditorialImage";

const CINEMA_EASE = [0.22, 1, 0.36, 1] as const;

interface OpeningSceneProps {
  hasHeroImage: boolean;
  replayKey: number;
  onEnterWorld: () => void;
}

export function OpeningScene({
  hasHeroImage,
  replayKey,
  onEnterWorld,
}: OpeningSceneProps) {
  const reveal = (delay: number, yOffset = 18) => ({
    initial: { opacity: 0, y: yOffset },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.15, delay, ease: CINEMA_EASE },
  });

  return (
    <section
      id="chapter-01"
      data-chapter="01"
      data-theme="dark"
      aria-label="Chapter 01 — The Opening"
      className="film-grain relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-midnight px-6 py-24 text-center"
    >
      {/* Background photograph with slow Ken Burns motion & controlled vignette */}
      <motion.div
        key={`hero-bg-${replayKey}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.8, ease: CINEMA_EASE }}
        className="absolute inset-0 z-0 overflow-hidden"
      >
        <div className="h-full w-full animate-ken-burns">
          <EditorialImage
            src={CHAPTER_01_OPENING.heroImage.src}
            targetPath={CHAPTER_01_OPENING.heroImage.targetPath}
            alt={CHAPTER_01_OPENING.heroImage.alt}
            variant="backdrop"
            hasAsset={hasHeroImage}
            priority
            className="h-full w-full"
            imgClassName="object-[50%_30%]"
          />
        </div>

        {/* Soft ambient radial light & controlled cinema darkening overlay */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 46%, rgba(50, 29, 42, 0.22) 0%, rgba(20, 17, 22, 0.58) 62%, rgba(20, 17, 22, 0.88) 100%)",
          }}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-midnight via-midnight/70 to-transparent" />
      </motion.div>

      {/* Centerpiece choreographed editorial typography */}
      <div
        key={`hero-content-${replayKey}`}
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center"
      >
        {/* 1. Opening quiet dedication line */}
        <motion.p
          {...reveal(0.45, 14)}
          className="font-serif italic text-lg sm:text-xl md:text-2xl font-light text-ink-light/80 tracking-[0.02em]"
        >
          {CHAPTER_01_OPENING.eyebrow}
        </motion.p>

        {/* 2. Monumental serif title */}
        <motion.h1
          {...reveal(0.95, 22)}
          className="mt-6 sm:mt-8 font-serif font-light text-[3.75rem] leading-[0.95] sm:text-7xl md:text-8xl lg:text-[7.5rem] tracking-[0.14em] text-ink-light pl-[0.14em]"
        >
          {CHAPTER_01_OPENING.title}
        </motion.h1>

        {/* 3. Subtitle */}
        <motion.p
          {...reveal(1.4, 14)}
          className="mt-5 sm:mt-7 font-serif text-lg sm:text-xl md:text-2xl font-light text-ink-muted-light tracking-[0.03em]"
        >
          {CHAPTER_01_OPENING.subtitle}
        </motion.p>

        {/* 4. Hairline divider + champagne gold editorial metadata */}
        <motion.div
          {...reveal(1.8, 12)}
          className="mt-9 sm:mt-11 flex flex-col items-center gap-4"
        >
          <span className="h-px w-12 bg-gold-champagne/45" aria-hidden="true" />
          <p className="chapter-kicker text-[11px] sm:text-xs text-gold-champagne">
            {CHAPTER_01_OPENING.metadata}
          </p>
        </motion.div>

        {/* 5. Refined hairline CTA button */}
        <motion.div {...reveal(2.15, 14)} className="mt-12 sm:mt-14">
          <button
            type="button"
            onClick={onEnterWorld}
            className="group relative inline-flex items-center gap-3.5 border border-gold-champagne/45 bg-midnight/35 px-8 py-3.5 text-[11px] sm:text-xs font-sans font-normal uppercase tracking-[0.26em] text-ink-light transition-all duration-700 ease-cinema hover:border-gold-champagne hover:bg-gold-champagne/15 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-champagne"
          >
            <span>{CHAPTER_01_OPENING.ctaLabel}</span>
            <ArrowDown
              className="h-3.5 w-3.5 text-gold-champagne transition-transform duration-700 ease-cinema group-hover:translate-y-0.5"
              strokeWidth={1.35}
              aria-hidden="true"
            />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
