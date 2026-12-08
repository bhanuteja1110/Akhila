"use client";

import { motion } from "framer-motion";
import { LOVE_MESSAGES_CONTENT, LOVE_MOMENTS } from "@/data/messages";
import { LoveLetter } from "./LoveLetter";

const CINEMA_EASE = [0.22, 1, 0.36, 1] as const;

export function LoveMessages() {
  const visibleMoments = LOVE_MOMENTS.filter(
    (moment) => moment.text.trim().length > 0
  );

  return (
    <section
      id="chapter-05"
      data-chapter="05"
      data-theme="ivory"
      aria-label="Chapter 05 — Things I May Not Say Enough"
      className="archival-paper theme-ivory relative overflow-hidden py-28 sm:py-40 md:py-48 px-6 sm:px-10"
    >
      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Part A — Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: CINEMA_EASE }}
          className="max-w-2xl"
        >
          <p className="chapter-kicker text-burgundy/85">
            {LOVE_MESSAGES_CONTENT.chapterLabel}
          </p>
          <h2 className="mt-5 font-serif font-light text-4xl sm:text-5xl md:text-6xl leading-[1.1] tracking-[-0.015em] text-ink-dark">
            {LOVE_MESSAGES_CONTENT.heading}
          </h2>
        </motion.div>

        {/* Spacious numbered editorial moments */}
        <ol className="mt-16 sm:mt-24 border-b border-ink-dark/15">
          {visibleMoments.map((moment, index) => (
            <motion.li
              key={moment.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.9, delay: 0.06, ease: CINEMA_EASE }}
              className="grid grid-cols-1 sm:grid-cols-[5.5rem_1fr] items-baseline gap-3 sm:gap-8 border-t border-ink-dark/15 py-10 sm:py-14"
            >
              <span className="chapter-kicker text-xs text-burgundy/70">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="font-serif font-light text-2xl sm:text-3xl md:text-[2.2rem] leading-[1.35] text-ink-dark">
                {moment.text}
              </p>
            </motion.li>
          ))}
        </ol>

        {/* Part B — Interactive Sealed Letter */}
        <LoveLetter />
      </div>
    </section>
  );
}
