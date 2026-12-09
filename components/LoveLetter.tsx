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
    }, 1350);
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
              {/* Tactile 4-flap linen envelope — all four sides unfold outward in 3D */}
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
                className="group relative w-[86%] sm:w-full aspect-[16/10.5] cursor-pointer select-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-burgundy focus-visible:ring-offset-4 focus-visible:ring-offset-ivory"
                style={{ perspective: "1400px" }}
              >
                {/* Stationary linen inner backplane */}
                <div className="absolute inset-0 z-0 border border-ink-dark/15 bg-[#E6DDD1] shadow-[0_24px_54px_-28px_rgba(28,23,30,0.28)] transition-shadow duration-700 ease-cinema group-hover:shadow-[0_28px_60px_-26px_rgba(50,29,42,0.34)]" />

                {/* Folded cream stationery card revealed in the center as all four flaps open */}
                <motion.div
                  aria-hidden="true"
                  initial={{ scale: 0.94, opacity: 0.85 }}
                  animate={
                    isOpening
                      ? { scale: 1.03, opacity: 1 }
                      : { scale: 0.94, opacity: 0.85 }
                  }
                  transition={{
                    duration: 0.72,
                    delay: 0.48,
                    ease: CINEMA_EASE,
                  }}
                  className="absolute inset-3.5 sm:inset-4 z-10 flex flex-col justify-center border border-ink-dark/15 bg-[#FBF8F3] px-5 py-4 sm:px-7 sm:py-5 text-left shadow-sm"
                >
                  <p className="font-script text-xl sm:text-2xl text-burgundy/90">
                    {LOVE_LETTER_CONTENT.salutation}
                  </p>
                  <div className="mt-2.5 space-y-2">
                    <div className="h-px w-4/5 bg-ink-dark/15" />
                    <div className="h-px w-3/4 bg-ink-dark/12" />
                    <div className="h-px w-1/2 bg-ink-dark/10" />
                  </div>
                </motion.div>

                {/* LEFT triangular flap — unfolds outward to the left */}
                <motion.div
                  aria-hidden="true"
                  initial={{ rotateY: 0 }}
                  animate={{ rotateY: isOpening ? -162 : 0 }}
                  transition={{
                    duration: 0.78,
                    delay: 0.3,
                    ease: CINEMA_EASE,
                  }}
                  style={{
                    transformOrigin: "left center",
                    transformStyle: "preserve-3d",
                  }}
                  className="pointer-events-none absolute inset-y-0 left-0 z-20 h-full w-[54%]"
                >
                  <svg
                    viewBox="0 0 238 288"
                    preserveAspectRatio="none"
                    className="h-full w-full drop-shadow-[2px_0_8px_rgba(28,23,30,0.06)]"
                  >
                    <polygon
                      points="0,0 232,144 0,288"
                      fill="#EFE7DC"
                      stroke="rgba(28,23,30,0.12)"
                      strokeWidth="1"
                    />
                  </svg>
                </motion.div>

                {/* RIGHT triangular flap — unfolds outward to the right */}
                <motion.div
                  aria-hidden="true"
                  initial={{ rotateY: 0 }}
                  animate={{ rotateY: isOpening ? 162 : 0 }}
                  transition={{
                    duration: 0.78,
                    delay: 0.3,
                    ease: CINEMA_EASE,
                  }}
                  style={{
                    transformOrigin: "right center",
                    transformStyle: "preserve-3d",
                  }}
                  className="pointer-events-none absolute inset-y-0 right-0 z-20 h-full w-[54%]"
                >
                  <svg
                    viewBox="0 0 238 288"
                    preserveAspectRatio="none"
                    className="h-full w-full drop-shadow-[-2px_0_8px_rgba(28,23,30,0.06)]"
                  >
                    <polygon
                      points="238,0 6,144 238,288"
                      fill="#EAE1D5"
                      stroke="rgba(28,23,30,0.12)"
                      strokeWidth="1"
                    />
                  </svg>
                </motion.div>

                {/* BOTTOM triangular flap — unfolds downward */}
                <motion.div
                  aria-hidden="true"
                  initial={{ rotateX: 0 }}
                  animate={{ rotateX: isOpening ? -162 : 0 }}
                  transition={{
                    duration: 0.76,
                    delay: 0.22,
                    ease: CINEMA_EASE,
                  }}
                  style={{
                    transformOrigin: "bottom center",
                    transformStyle: "preserve-3d",
                  }}
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[55%] w-full"
                >
                  <svg
                    viewBox="0 0 440 158"
                    preserveAspectRatio="none"
                    className="h-full w-full drop-shadow-[0_-3px_10px_rgba(28,23,30,0.07)]"
                  >
                    <polygon
                      points="0,158 220,6 440,158"
                      fill="#F3ECE2"
                      stroke="rgba(28,23,30,0.13)"
                      strokeWidth="1"
                    />
                  </svg>
                  {/* Subtle destination ink at lower-left of bottom flap */}
                  <div className="pointer-events-none absolute bottom-3.5 left-5">
                    <span className="font-script text-lg text-ink-dark/55">
                      For Akhila
                    </span>
                  </div>
                </motion.div>

                {/* TOP triangular flap — unfolds upward */}
                <motion.div
                  aria-hidden="true"
                  initial={{ rotateX: 0 }}
                  animate={{ rotateX: isOpening ? 162 : 0 }}
                  transition={{
                    duration: 0.74,
                    delay: 0.14,
                    ease: CINEMA_EASE,
                  }}
                  style={{
                    transformOrigin: "top center",
                    transformStyle: "preserve-3d",
                  }}
                  className="pointer-events-none absolute inset-x-0 top-0 z-40 h-[56%] w-full"
                >
                  <svg
                    viewBox="0 0 440 162"
                    preserveAspectRatio="none"
                    className="h-full w-full drop-shadow-[0_4px_10px_rgba(28,23,30,0.08)]"
                  >
                    <polygon
                      points="0,0 440,0 220,156"
                      fill="#F5EFE6"
                      stroke="rgba(28,23,30,0.14)"
                      strokeWidth="1"
                    />
                  </svg>
                </motion.div>

                {/* Burgundy wax seal right where all four flaps meet */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2"
                >
                  <motion.div
                    initial={{ opacity: 1, scale: 1 }}
                    animate={
                      isOpening
                        ? { opacity: 0, scale: 0.72 }
                        : { opacity: 1, scale: 1 }
                    }
                    transition={{ duration: 0.36, ease: CINEMA_EASE }}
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
                className={`mt-10 inline-flex items-center justify-center border border-ink-dark/35 bg-transparent px-8 py-3.5 text-[11px] sm:text-xs font-sans uppercase tracking-[0.24em] text-ink-dark transition-all duration-500 ease-cinema hover:border-burgundy hover:bg-burgundy hover:text-ink-light focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-burgundy ${
                  isOpening ? "opacity-0 pointer-events-none" : "opacity-100"
                }`}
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
