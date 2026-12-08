"use client";

import { motion } from "framer-motion";
import { SPECIAL_MEMORY_110 } from "@/data/memories";

const CINEMA_EASE = [0.22, 1, 0.36, 1] as const;

export function SpecialMemory() {
  return (
    <motion.aside
      aria-label="Personal Memory Artifact 110"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.28 }}
      transition={{ duration: 1.05, ease: CINEMA_EASE }}
      className="relative mx-auto mt-28 sm:mt-36 max-w-3xl"
    >
      {/* Subtle burgundy museum halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 sm:-inset-14"
        style={{
          background:
            "radial-gradient(ellipse 65% 60% at 50% 50%, rgba(50, 29, 42, 0.62) 0%, rgba(20, 17, 22, 0) 72%)",
        }}
      />

      {/* Hairline museum frame */}
      <div className="relative overflow-hidden border border-gold-champagne/25 bg-charcoal/55 px-7 py-14 sm:px-14 sm:py-20 text-center">
        {/* Fine corner marks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3.5 left-3.5 h-3.5 w-3.5 border-t border-l border-gold-champagne/45"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3.5 right-3.5 h-3.5 w-3.5 border-t border-r border-gold-champagne/45"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3.5 left-3.5 h-3.5 w-3.5 border-b border-l border-gold-champagne/45"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3.5 right-3.5 h-3.5 w-3.5 border-b border-r border-gold-champagne/45"
        />

        <p className="chapter-kicker text-[10px] sm:text-[11px] text-gold-champagne/85">
          {SPECIAL_MEMORY_110.kicker}
        </p>

        {/* Monumental champagne gold numeral */}
        <div className="mt-6 sm:mt-8 flex items-center justify-center">
          <span className="font-serif font-light text-7xl sm:text-8xl md:text-[7.25rem] leading-none tracking-[0.12em] pl-[0.12em] text-gold-champagne">
            {SPECIAL_MEMORY_110.reference}
          </span>
        </div>

        <div
          aria-hidden="true"
          className="mx-auto my-8 sm:my-10 h-px w-14 bg-gold-champagne/35"
        />

        {/* Editable personal meaning block — strictly never fabricated */}
        <div className="mx-auto max-w-lg">
          <p
            className={
              SPECIAL_MEMORY_110.isPlaceholderNote
                ? "font-serif italic text-lg sm:text-xl leading-relaxed text-ink-light/70"
                : "font-serif text-xl sm:text-2xl font-light leading-relaxed text-ink-light/90"
            }
          >
            {SPECIAL_MEMORY_110.note}
          </p>

          {SPECIAL_MEMORY_110.isPlaceholderNote && (
            <p className="mt-4 inline-block border border-gold-champagne/25 bg-midnight/60 px-3.5 py-1.5 font-mono text-[11px] text-gold-champagne/75">
              {SPECIAL_MEMORY_110.editHint}
            </p>
          )}
        </div>
      </div>
    </motion.aside>
  );
}
