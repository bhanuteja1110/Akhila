"use client";

import { motion } from "framer-motion";
import { CHAPTER_02_BEGINNING } from "@/data/story";

const CINEMA_EASE = [0.22, 1, 0.36, 1] as const;

export function StorySection() {
  const itemReveal = (delay = 0) => ({
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: 0.95, delay, ease: CINEMA_EASE },
  });

  return (
    <section
      id="chapter-02"
      data-chapter="02"
      data-theme="dark"
      aria-label="Chapter 02 — The Beginning of Us"
      className="film-grain relative overflow-hidden bg-midnight py-32 sm:py-44 md:py-56 px-6 sm:px-10"
    >
      {/* Subtle burgundy emotional warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 35%, rgba(50, 29, 42, 0.42) 0%, rgba(20, 17, 22, 0) 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-2xl">
        {/* Chapter Kicker */}
        <motion.p
          {...itemReveal(0)}
          className="chapter-kicker text-gold-champagne"
        >
          {CHAPTER_02_BEGINNING.chapterLabel}
        </motion.p>

        {/* Editorial Heading */}
        <motion.h2
          {...itemReveal(0.1)}
          className="mt-6 font-serif font-light text-3xl sm:text-4xl md:text-[2.85rem] leading-[1.2] tracking-[-0.01em] text-ink-light"
        >
          {CHAPTER_02_BEGINNING.heading}
        </motion.h2>

        {/* Fine gold rule */}
        <motion.div
          {...itemReveal(0.18)}
          className="my-11 sm:my-14 h-px w-14 bg-gold-champagne/40"
          aria-hidden="true"
        />

        {/* Verbatim prose with serene reading cadence */}
        <div className="space-y-7 sm:space-y-8 font-serif text-xl sm:text-[1.45rem] font-light leading-[1.75] text-ink-light/85">
          <motion.p
            {...itemReveal(0.22)}
            className="italic text-2xl sm:text-[1.65rem] text-rose-dusty"
          >
            {CHAPTER_02_BEGINNING.salutation}
          </motion.p>

          {CHAPTER_02_BEGINNING.paragraphs.map((paragraph, index) => (
            <motion.p key={index} {...itemReveal(0.12 * (index + 1))}>
              {paragraph}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}
