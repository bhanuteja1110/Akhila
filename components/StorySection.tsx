"use client";

import { motion } from "framer-motion";
import { CHAPTER_02_BEGINNING } from "@/data/story";

const CINEMA_EASE = [0.22, 1, 0.36, 1] as const;

export function StorySection() {
  const itemReveal = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: 1.0, delay, ease: CINEMA_EASE },
  });

  return (
    <section
      id="chapter-02"
      data-chapter="02"
      data-theme="dark"
      aria-label="Chapter 02 — The Beginning of Us"
      className="film-grain relative overflow-hidden bg-midnight pt-32 pb-36 sm:pt-44 sm:pb-48 md:pt-56 md:pb-60 px-6 sm:px-10"
    >
      {/* Multi-layered burgundy & warm dusk ambient glow */}
      <div
        aria-hidden="true"
        className="ambient-aura pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 50% at 50% 34%, rgba(50, 29, 42, 0.54) 0%, rgba(36, 22, 34, 0.24) 44%, rgba(20, 17, 22, 0) 76%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 46% 32% at 82% 72%, rgba(216, 197, 165, 0.05) 0%, transparent 70%)",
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

        {/* Animated champagne gold rule */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.1, delay: 0.2, ease: CINEMA_EASE }}
          style={{ transformOrigin: "left" }}
          className="my-11 sm:my-14 h-px w-16 bg-gradient-to-r from-gold-champagne/70 via-rose-dusty/45 to-transparent"
          aria-hidden="true"
        />

        {/* Verbatim prose with serene reading cadence */}
        <div className="space-y-7 sm:space-y-8 font-serif text-xl sm:text-[1.45rem] font-light leading-[1.78] text-ink-light/85">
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

      {/* Smooth velvety transition seam into archival ivory Chapter 03 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-32"
        style={{
          background:
            "linear-gradient(180deg, rgba(20, 17, 22, 0) 0%, rgba(36, 26, 35, 0.35) 55%, rgba(246, 241, 235, 0.14) 100%)",
        }}
      />
    </section>
  );
}
