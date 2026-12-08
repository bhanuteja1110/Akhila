"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LOVE_LETTER_CONTENT } from "@/data/messages";

const CINEMA_EASE = [0.22, 1, 0.36, 1] as const;

type EnvelopePhase = "sealed" | "opening" | "open";

function prefersReducedMotionNow(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function LoveLetter() {
  const [phase, setPhase] = useState<EnvelopePhase>("sealed");
  const openTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const handleOpenLetter = () => {
    if (phase !== "sealed") return;

    if (prefersReducedMotionNow()) {
      setPhase("open");
      return;
    }

    setPhase("opening");
    openTimerRef.current = window.setTimeout(() => {
      setPhase("open");
    }, 1050);
  };

  const handleCloseLetter = () => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    setPhase("sealed");
  };

  const isOpening = phase === "opening";

  return (
    <div className="mt-28 sm:mt-36">
      <div className="mx-auto max-w-2xl text-center">
        <p className="chapter-kicker text-[11px] text-burgundy/80">
          {LOVE_LETTER_CONTENT.envelopeLabel}
        </p>
      </div>

      <div className="mt-10 sm:mt-12 flex justify-center">
        <AnimatePresence mode="wait">
          {phase !== "open" ? (
            <motion.div
              key="sealed-envelope"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{
                opacity: 0,
                y: -16,
                transition: { duration: 0.45, ease: CINEMA_EASE },
              }}
              transition={{ duration: 0.8, ease: CINEMA_EASE }}
              className="flex w-full max-w-[440px] flex-col items-center"
            >
              {/* Tactile minimalist linen envelope */}
              <div
                role="button"
                tabIndex={0}
                onClick={handleOpenLetter}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleOpenLetter();
                  }
                }}
                aria-label={LOVE_LETTER_CONTENT.ctaLabel}
                className="group relative w-full aspect-[16/10.5] cursor-pointer select-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-burgundy focus-visible:ring-offset-4 focus-visible:ring-offset-ivory"
                style={{ perspective: "1200px" }}
              >
                {/* Rising cream letter slip inside the envelope during opening */}
                <motion.div
                  aria-hidden="true"
                  initial={{ y: 18, opacity: 0 }}
                  animate={
                    isOpening ? { y: -42, opacity: 1 } : { y: 18, opacity: 0 }
                  }
                  transition={{
                    duration: 0.65,
                    delay: 0.42,
                    ease: CINEMA_EASE,
                  }}
                  className="absolute inset-x-6 top-4 bottom-6 z-10 border border-ink-dark/15 bg-[#FBF8F3] px-6 py-5 shadow-sm"
                >
                  <p className="font-script text-xl text-burgundy/80">
                    {LOVE_LETTER_CONTENT.salutation}
                  </p>
                  <div className="mt-2.5 space-y-2">
                    <div className="h-px w-4/5 bg-ink-dark/15" />
                    <div className="h-px w-3/5 bg-ink-dark/10" />
                  </div>
                </motion.div>

                {/* Envelope base body */}
                <div className="relative z-20 h-full w-full overflow-hidden border border-ink-dark/15 bg-[#ECE3D8] shadow-[0_24px_54px_-28px_rgba(28,23,30,0.28)] transition-shadow duration-700 ease-cinema group-hover:shadow-[0_28px_60px_-26px_rgba(50,29,42,0.34)]">
                  <svg
                    viewBox="0 0 440 288"
                    preserveAspectRatio="none"
                    className="h-full w-full"
                    aria-hidden="true"
                  >
                    <rect width="440" height="288" fill="#E8DFD3" />
                    <polygon
                      points="0,0 220,152 0,288"
                      fill="#EFE7DC"
                      stroke="rgba(28,23,30,0.1)"
                      strokeWidth="1"
                    />
                    <polygon
                      points="440,0 220,152 440,288"
                      fill="#EAE1D5"
                      stroke="rgba(28,23,30,0.1)"
                      strokeWidth="1"
                    />
                    <polygon
                      points="0,288 220,136 440,288"
                      fill="#F3ECE2"
                      stroke="rgba(28,23,30,0.12)"
                      strokeWidth="1"
                    />
                  </svg>

                  {/* Subtle destination ink at lower-left */}
                  <div className="pointer-events-none absolute bottom-4 left-5 z-20">
                    <span className="font-script text-lg text-ink-dark/55">
                      For Akhila
                    </span>
                  </div>
                </div>

                {/* Top triangular flap — rotates open in 3D perspective */}
                <motion.div
                  aria-hidden="true"
                  initial={{ rotateX: 0 }}
                  animate={{ rotateX: isOpening ? -168 : 0 }}
                  transition={{
                    duration: 0.72,
                    delay: 0.2,
                    ease: CINEMA_EASE,
                  }}
                  style={{
                    transformOrigin: "top center",
                    transformStyle: "preserve-3d",
                  }}
                  className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[56%] w-full"
                >
                  <svg
                    viewBox="0 0 440 162"
                    preserveAspectRatio="none"
                    className="h-full w-full drop-shadow-[0_4px_10px_rgba(28,23,30,0.08)]"
                  >
                    <polygon
                      points="0,0 440,0 220,156"
                      fill="#F4EDE4"
                      stroke="rgba(28,23,30,0.14)"
                      strokeWidth="1"
                    />
                  </svg>
                </motion.div>

                {/* Wrapper keeps centering translation separate from Framer Motion scale */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-[53%] z-40 -translate-x-1/2 -translate-y-1/2"
                >
                  <motion.div
                    initial={{ opacity: 1, scale: 1 }}
                    animate={
                      isOpening
                        ? { opacity: 0, scale: 0.78 }
                        : { opacity: 1, scale: 1 }
                    }
                    transition={{ duration: 0.42, ease: CINEMA_EASE }}
                    className="flex h-14 w-14 items-center justify-center rounded-full border border-[#6E3446]/60 bg-gradient-to-br from-[#562233] via-[#3D1825] to-[#2B121B] shadow-[0_6px_16px_rgba(28,23,30,0.28)] transition-transform duration-700 ease-cinema group-hover:scale-[1.04]"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-champagne/40 font-serif italic text-lg text-gold-champagne/95">
                      B
                    </span>
                  </motion.div>
                </div>
              </div>

              {/* Refined hairline CTA button */}
              <button
                type="button"
                onClick={handleOpenLetter}
                disabled={isOpening}
                className="mt-10 inline-flex items-center justify-center border border-ink-dark/35 bg-transparent px-8 py-3.5 text-[11px] sm:text-xs font-sans uppercase tracking-[0.24em] text-ink-dark transition-all duration-700 ease-cinema hover:border-burgundy hover:bg-burgundy hover:text-ink-light focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-burgundy disabled:opacity-60"
              >
                {LOVE_LETTER_CONTENT.ctaLabel}
              </button>
            </motion.div>
          ) : (
            <motion.article
              key="unfolded-letter"
              aria-label="A letter from Bhanu to Akhila"
              initial={{ opacity: 0, y: 28, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.985 }}
              transition={{ duration: 0.85, ease: CINEMA_EASE }}
              className="relative w-full max-w-2xl border border-ink-dark/15 bg-[#FBF8F3] px-7 py-12 sm:px-14 sm:py-16 md:px-16 md:py-20 shadow-[0_30px_70px_-34px_rgba(28,23,30,0.24)]"
            >
              {/* Delicate inner stationery border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 sm:inset-4 border border-ink-dark/10"
              />

              <div className="relative z-10">
                {/* Handwritten salutation */}
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.15, ease: CINEMA_EASE }}
                  className="font-script text-3xl sm:text-4xl text-burgundy"
                >
                  {LOVE_LETTER_CONTENT.salutation}
                </motion.p>

                {/* Verbatim paragraphs revealed gracefully */}
                <div className="mt-8 space-y-6 font-serif text-xl sm:text-[1.4rem] font-normal leading-[1.82] text-ink-dark/90">
                  {LOVE_LETTER_CONTENT.paragraphs.map((paragraph, index) => (
                    <motion.p
                      key={index}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.85,
                        delay: 0.32 + index * 0.22,
                        ease: CINEMA_EASE,
                      }}
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>

                {/* Sign-off & handwritten signature */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 1.25, ease: CINEMA_EASE }}
                  className="mt-10 sm:mt-12 flex flex-col items-start"
                >
                  <p className="font-serif italic text-xl text-ink-muted-dark">
                    {LOVE_LETTER_CONTENT.signOff}
                  </p>
                  <p className="mt-1 font-script text-3xl sm:text-4xl text-burgundy">
                    {LOVE_LETTER_CONTENT.signature}
                  </p>
                </motion.div>

                {/* Subtle fold-back control */}
                <div className="mt-12 border-t border-ink-dark/10 pt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={handleCloseLetter}
                    className="chapter-kicker text-[10px] text-ink-muted-dark transition-colors duration-300 hover:text-burgundy focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-burgundy px-2 py-1"
                  >
                    {LOVE_LETTER_CONTENT.closeLabel}
                  </button>
                </div>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
