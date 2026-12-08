"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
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
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const backdropY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.18]);

  const reveal = (delay: number, yOffset = 18) => ({
    initial: { opacity: 0, y: yOffset },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.2, delay, ease: CINEMA_EASE },
  });

  return (
    <section
      ref={sectionRef}
      id="chapter-01"
      data-chapter="01"
      data-theme="dark"
      aria-label="Chapter 01 — The Opening"
      className="film-grain relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-midnight px-6 py-24 text-center"
    >
      {/* Background photograph with smooth parallax + Ken Burns motion & studio vignette */}
      <motion.div
        key={`hero-bg-${replayKey}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.8, ease: CINEMA_EASE }}
        style={{ y: backdropY }}
        className="absolute inset-0 z-0 overflow-hidden will-change-transform"
      >
        {/* Mobile (< md): Cinema-poster upper 4:3 frame melting seamlessly into midnight so both faces stay 100% uncropped */}
        {hasHeroImage && (
          <div className="relative md:hidden w-full aspect-[4/3] mt-4 overflow-hidden">
            <div className="h-full w-full animate-ken-burns">
              <EditorialImage
                src={CHAPTER_01_OPENING.heroImage.src}
                targetPath={CHAPTER_01_OPENING.heroImage.targetPath}
                alt={CHAPTER_01_OPENING.heroImage.alt}
                variant="backdrop"
                hasAsset={hasHeroImage}
                priority
                className="h-full w-full"
                imgClassName="object-[50%_22%] brightness-[0.86] contrast-[1.04] saturate-[0.94]"
              />
            </div>
            {/* Soft cinema feather into midnight along top, sides, and bottom */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(20, 17, 22, 0.78) 0%, rgba(20, 17, 22, 0.08) 22%, rgba(20, 17, 22, 0.14) 58%, rgba(20, 17, 22, 0.85) 86%, rgba(20, 17, 22, 1) 100%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 92% 84% at 50% 42%, rgba(50, 29, 42, 0.08) 0%, rgba(20, 17, 22, 0.58) 100%)",
              }}
            />
          </div>
        )}

        {/* Desktop (md+) & Placeholder fallback: Full-bleed cinema canvas */}
        <div
          className={`h-full w-full animate-ken-burns ${
            hasHeroImage ? "hidden md:block" : "block"
          }`}
        >
          <EditorialImage
            src={CHAPTER_01_OPENING.heroImage.src}
            targetPath={CHAPTER_01_OPENING.heroImage.targetPath}
            alt={CHAPTER_01_OPENING.heroImage.alt}
            variant="backdrop"
            hasAsset={hasHeroImage}
            priority
            className="h-full w-full"
            imgClassName="object-[50%_26%] brightness-[0.74] contrast-[1.04] saturate-[0.92]"
          />
        </div>

        {/* Multi-layer velvet dusk gradient for balanced portrait visibility & crisp title contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 78% 68% at 50% 42%, rgba(50, 29, 42, 0.24) 0%, rgba(20, 17, 22, 0.56) 62%, rgba(20, 17, 22, 0.9) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(20, 17, 22, 0.52) 0%, rgba(20, 17, 22, 0.26) 36%, rgba(20, 17, 22, 0.58) 74%, rgba(20, 17, 22, 1) 100%)",
          }}
        />
      </motion.div>

      {/* Centerpiece choreographed editorial typography */}
      <motion.div
        key={`hero-content-${replayKey}`}
        style={{ y: contentY, opacity: contentOpacity }}
        className={`relative z-10 mx-auto flex max-w-3xl flex-col items-center will-change-transform ${
          hasHeroImage ? "pt-48 sm:pt-56 md:pt-0" : ""
        }`}
      >
        {/* 1. Opening quiet dedication line */}
        <motion.p
          {...reveal(0.45, 14)}
          className="font-serif italic text-lg sm:text-xl md:text-2xl font-light text-ink-light/90 tracking-[0.02em] drop-shadow-[0_2px_16px_rgba(20,17,22,0.75)]"
        >
          {CHAPTER_01_OPENING.eyebrow}
        </motion.p>

        {/* 2. Monumental serif title */}
        <motion.h1
          {...reveal(0.95, 22)}
          className="mt-6 sm:mt-8 font-serif font-light text-[3.75rem] leading-[0.95] sm:text-7xl md:text-8xl lg:text-[7.5rem] tracking-[0.14em] text-ink-light pl-[0.14em] drop-shadow-[0_4px_32px_rgba(20,17,22,0.72)]"
        >
          {CHAPTER_01_OPENING.title}
        </motion.h1>

        {/* 3. Subtitle */}
        <motion.p
          {...reveal(1.4, 14)}
          className="mt-5 sm:mt-7 font-serif text-lg sm:text-xl md:text-2xl font-light text-ink-light/85 tracking-[0.03em] drop-shadow-[0_2px_16px_rgba(20,17,22,0.7)]"
        >
          {CHAPTER_01_OPENING.subtitle}
        </motion.p>

        {/* 4. Hairline divider + champagne gold editorial metadata */}
        <motion.div
          {...reveal(1.8, 12)}
          className="mt-9 sm:mt-11 flex flex-col items-center gap-4"
        >
          <span
            className="h-px w-14 bg-gradient-to-r from-transparent via-gold-champagne/75 to-transparent"
            aria-hidden="true"
          />
          <p className="chapter-kicker text-[11px] sm:text-xs text-gold-champagne drop-shadow-[0_2px_12px_rgba(20,17,22,0.85)]">
            {CHAPTER_01_OPENING.metadata}
          </p>
        </motion.div>

        {/* 5. Refined hairline CTA button */}
        <motion.div {...reveal(2.15, 14)} className="mt-12 sm:mt-14">
          <button
            type="button"
            onClick={onEnterWorld}
            className="group relative inline-flex items-center gap-3.5 border border-gold-champagne/55 bg-midnight/45 px-8 py-3.5 text-[11px] sm:text-xs font-sans font-normal uppercase tracking-[0.26em] text-ink-light backdrop-blur-sm transition-all duration-700 ease-cinema hover:border-gold-champagne hover:bg-gold-champagne/15 hover:shadow-[0_12px_32px_-12px_rgba(216,197,165,0.3)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-champagne"
          >
            <span>{CHAPTER_01_OPENING.ctaLabel}</span>
            <ArrowDown
              className="h-3.5 w-3.5 text-gold-champagne transition-transform duration-700 ease-cinema group-hover:translate-y-0.5"
              strokeWidth={1.35}
              aria-hidden="true"
            />
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
