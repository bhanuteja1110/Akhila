"use client";

import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { CHAPTER_05_FINALE } from "@/data/story";
import { EditorialImage } from "./EditorialImage";

const CINEMA_EASE = [0.22, 1, 0.36, 1] as const;

const AMBIENT_DUST_MOTES = [
  { left: "14%", top: "78%", size: 2, duration: "13s", delay: "0s" },
  { left: "26%", top: "64%", size: 1.5, duration: "16s", delay: "2.2s" },
  { left: "38%", top: "82%", size: 2, duration: "14.5s", delay: "4.1s" },
  { left: "54%", top: "74%", size: 1.5, duration: "17s", delay: "1.4s" },
  { left: "67%", top: "86%", size: 2, duration: "15s", delay: "3.6s" },
  { left: "78%", top: "68%", size: 1.5, duration: "12.5s", delay: "5.2s" },
  { left: "86%", top: "80%", size: 2, duration: "18s", delay: "0.8s" },
  { left: "44%", top: "58%", size: 1.5, duration: "15.5s", delay: "6.4s" },
] as const;

interface FinalSceneProps {
  hasFinalImage: boolean;
  onReplay: () => void;
}

export function FinalScene({ hasFinalImage, onReplay }: FinalSceneProps) {
  const stepReveal = (delay: number, yOffset = 16) => ({
    initial: { opacity: 0, y: yOffset },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: 1.15, delay, ease: CINEMA_EASE },
  });

  return (
    <section
      id="chapter-05"
      data-chapter="05"
      data-theme="dark"
      aria-label="Chapter 05 — My Favourite Part of This Story"
      className="film-grain relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-midnight px-6 py-28 sm:py-36 text-center"
    >
      {/* Full-bleed closing backdrop (uses real photograph when present, otherwise pure velvet dusk) */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-midnight">
        {hasFinalImage && (
          <EditorialImage
            src={CHAPTER_05_FINALE.finalImage.src}
            targetPath={CHAPTER_05_FINALE.finalImage.targetPath}
            alt={CHAPTER_05_FINALE.finalImage.alt}
            variant="backdrop"
            hasAsset={hasFinalImage}
            className="h-full w-full"
            imgClassName="brightness-[0.6] contrast-[1.04] saturate-[0.9]"
          />
        )}

        {/* Progressively darkening velvet dusk cinema vignette */}
        <div
          aria-hidden="true"
          className="ambient-aura pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 58% at 50% 46%, rgba(64, 34, 52, 0.5) 0%, rgba(30, 20, 30, 0.6) 44%, rgba(14, 11, 16, 0.96) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 42% 30% at 50% 62%, rgba(216, 197, 165, 0.09) 0%, transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-midnight via-midnight/75 to-transparent"
        />
      </div>

      {/* Ultra-subtle floating ambient dust motes (hidden automatically under reduced motion) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] overflow-hidden motion-reduce:hidden"
      >
        {AMBIENT_DUST_MOTES.map((mote, index) => (
          <span
            key={index}
            className="dust-mote absolute rounded-full bg-gold-champagne/70"
            style={{
              left: mote.left,
              top: mote.top,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              animationDuration: mote.duration,
              animationDelay: mote.delay,
            }}
          />
        ))}
      </div>

      {/* Sequential end-titles choreography */}
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
        <motion.p
          {...stepReveal(0.05, 12)}
          className="chapter-kicker text-gold-champagne/85"
        >
          {CHAPTER_05_FINALE.chapterLabel}
        </motion.p>

        <div className="mt-10 sm:mt-14 space-y-5 sm:space-y-6">
          {CHAPTER_05_FINALE.lines.map((line, index) => (
            <motion.p
              key={index}
              {...stepReveal(0.25 + index * 0.45, 14)}
              className={`font-serif font-light text-xl sm:text-2xl md:text-[1.75rem] leading-[1.55] ${
                index % 2 === 0
                  ? "italic text-ink-light/70"
                  : "text-ink-light/95"
              }`}
            >
              {line}
            </motion.p>
          ))}
        </div>

        {/* Fine vertical transition rule */}
        <motion.div
          {...stepReveal(2.05, 10)}
          aria-hidden="true"
          className="my-10 sm:my-14 h-12 w-px bg-gradient-to-b from-transparent via-gold-champagne/45 to-transparent"
        />

        {/* Climax reveal */}
        <motion.h2
          {...stepReveal(2.3, 20)}
          className="font-serif font-light text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[1.02] tracking-[0.09em] pl-[0.09em] text-ink-light"
        >
          {CHAPTER_05_FINALE.climaxTitle}
        </motion.h2>

        <motion.p
          {...stepReveal(2.7, 14)}
          className="mt-6 sm:mt-8 font-serif italic text-xl sm:text-2xl text-gold-champagne/90 tracking-[0.02em]"
        >
          <span>{CHAPTER_05_FINALE.signOffPrefix} </span>
          <span
            aria-hidden="true"
            className="heart-breathing inline-block text-rose-dusty not-italic"
          >
            ♡
          </span>
        </motion.p>

        {/* Minimalist hairline replay button */}
        <motion.div {...stepReveal(3.05, 12)} className="mt-14 sm:mt-16">
          <button
            type="button"
            onClick={onReplay}
            className="group inline-flex items-center gap-3 border border-gold-champagne/35 bg-midnight/35 px-7 py-3 text-[11px] font-sans uppercase tracking-[0.26em] text-ink-light/90 transition-all duration-700 ease-cinema hover:border-gold-champagne hover:bg-gold-champagne/10 hover:text-ink-light focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-champagne"
          >
            <RotateCcw
              className="h-3.5 w-3.5 text-gold-champagne/85 transition-transform duration-700 ease-cinema group-hover:-rotate-45"
              strokeWidth={1.35}
              aria-hidden="true"
            />
            <span>{CHAPTER_05_FINALE.replayLabel}</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
