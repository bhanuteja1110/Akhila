"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { STORY_CHAPTERS } from "@/data/story";

function prefersReducedMotionNow(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function StoryNavigation() {
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const updateActiveChapter = () => {
      const markerY = window.innerHeight * 0.4;
      let current = 0;

      for (let i = 0; i < STORY_CHAPTERS.length; i++) {
        const el = document.getElementById(STORY_CHAPTERS[i].id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= markerY) {
          current = i;
        }
      }

      setActiveIndex(current);
    };

    updateActiveChapter();
    window.addEventListener("scroll", updateActiveChapter, { passive: true });
    window.addEventListener("resize", updateActiveChapter, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateActiveChapter);
      window.removeEventListener("resize", updateActiveChapter);
    };
  }, []);

  const activeChapter = STORY_CHAPTERS[activeIndex] ?? STORY_CHAPTERS[0];
  const isIvory = activeChapter.theme === "ivory";

  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({
      behavior: prefersReducedMotionNow() ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <>
      {/* Mobile subtle top progress hairline */}
      <div
        aria-hidden="true"
        className={`fixed inset-x-0 top-0 z-40 h-[3px] md:hidden pointer-events-none transition-colors duration-500 ${
          isIvory ? "bg-ink-dark/10" : "bg-ink-light/10"
        }`}
      >
        <motion.div
          style={{
            scaleX: smoothProgress,
            transformOrigin: "left",
          }}
          className={`h-full w-full transition-colors duration-500 ${
            isIvory ? "bg-burgundy" : "bg-gold-champagne"
          }`}
        />
      </div>

      {/* Desktop minimal vertical edge progress rail */}
      <nav
        aria-label="Story chapters"
        className="fixed right-5 lg:right-8 top-1/2 z-40 hidden -translate-y-1/2 md:flex flex-col items-end gap-4"
      >
        {STORY_CHAPTERS.map((chapter, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => scrollToChapter(chapter.id)}
              aria-label={`Jump to Chapter ${chapter.numeral}: ${chapter.label}`}
              aria-current={isActive ? "step" : undefined}
              className="group flex items-center gap-3 py-1 focus-visible:outline-none"
            >
              {/* Chapter numeral shown cleanly on active or hover */}
              <span
                className={`font-sans text-[10px] font-medium tracking-[0.24em] transition-all duration-500 ${
                  isActive
                    ? isIvory
                      ? "opacity-100 text-burgundy"
                      : "opacity-100 text-gold-champagne"
                    : isIvory
                    ? "opacity-0 group-hover:opacity-80 text-ink-dark"
                    : "opacity-0 group-hover:opacity-80 text-ink-light"
                }`}
              >
                {chapter.numeral}
              </span>

              {/* Thin hairline indicator */}
              <span
                className={`block transition-all duration-500 ease-cinema ${
                  isActive
                    ? isIvory
                      ? "h-[1.5px] w-7 bg-burgundy"
                      : "h-[1.5px] w-7 bg-gold-champagne"
                    : isIvory
                    ? "h-1.5 w-1.5 rounded-full bg-ink-dark/40 group-hover:bg-burgundy"
                    : "h-1.5 w-1.5 rounded-full bg-ink-light/35 group-hover:bg-gold-champagne"
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
}
