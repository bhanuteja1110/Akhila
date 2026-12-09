"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Laptop } from "lucide-react";

const CINEMA_EASE = [0.22, 1, 0.36, 1] as const;
const MIN_DESKTOP_WIDTH = 1024;

const GENTLE_MOTES = [
  { left: "16%", top: "76%", size: 2, duration: "14s", delay: "0s" },
  { left: "34%", top: "84%", size: 1.5, duration: "16s", delay: "2.4s" },
  { left: "66%", top: "78%", size: 2, duration: "15s", delay: "1.2s" },
  { left: "82%", top: "68%", size: 1.5, duration: "17s", delay: "3.8s" },
  { left: "50%", top: "86%", size: 1.5, duration: "13.5s", delay: "4.6s" },
] as const;

function detectDesktopLaptop(): boolean {
  if (typeof window === "undefined") return true;

  if (window.innerWidth < MIN_DESKTOP_WIDTH) {
    return false;
  }

  const ua = navigator.userAgent || "";
  const isMobileOrTabletUA =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Kindle|Silk|PlayBook|Tablet/i.test(
      ua
    );
  const isIPadDesktopMode =
    navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;

  if (isMobileOrTabletUA || isIPadDesktopMode) {
    return false;
  }

  const hasCoarseOnlyPointer =
    window.matchMedia?.("(hover: none) and (pointer: coarse)").matches &&
    !window.matchMedia?.("(any-pointer: fine)").matches;

  if (hasCoarseOnlyPointer) {
    return false;
  }

  return true;
}

function DesktopOnlyNotice() {
  return (
    <div
      role="main"
      aria-label="Best experienced on a laptop or desktop"
      className="film-grain relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-midnight px-6 py-12 text-center text-ink-light"
    >
      {/* Velvet burgundy & champagne ambient dusk glow */}
      <div
        aria-hidden="true"
        className="ambient-aura pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 78% 58% at 50% 42%, rgba(64, 34, 52, 0.56) 0%, rgba(30, 20, 30, 0.52) 48%, rgba(14, 11, 16, 0.96) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 52% 32% at 50% 68%, rgba(216, 197, 165, 0.08) 0%, transparent 72%)",
        }}
      />

      {/* Subtle architectural corner frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-7 border border-gold-champagne/15"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-4 left-4 sm:top-7 sm:left-7 h-4 w-4 border-t border-l border-gold-champagne/45"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-4 right-4 sm:top-7 sm:right-7 h-4 w-4 border-t border-r border-gold-champagne/45"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-4 sm:bottom-7 sm:left-7 h-4 w-4 border-b border-l border-gold-champagne/45"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 right-4 sm:bottom-7 sm:right-7 h-4 w-4 border-b border-r border-gold-champagne/45"
      />

      {/* Gentle floating champagne dust motes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] overflow-hidden motion-reduce:hidden"
      >
        {GENTLE_MOTES.map((mote, index) => (
          <span
            key={index}
            className="dust-mote absolute rounded-full bg-gold-champagne/65"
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

      {/* Centerpiece editorial card */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0, ease: CINEMA_EASE }}
        className="relative z-10 mx-auto flex max-w-md flex-col items-center"
      >
        {/* Minimal laptop emblem */}
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-champagne/35 bg-charcoal/55 shadow-[0_12px_32px_-12px_rgba(216,197,165,0.25)]">
          <Laptop
            className="h-5 w-5 text-gold-champagne"
            strokeWidth={1.35}
            aria-hidden="true"
          />
        </div>

        <p className="mt-6 chapter-kicker text-[10px] text-gold-champagne/85">
          MADE FOR A LAPTOP SCREEN
        </p>

        <h1 className="mt-4 font-serif font-light text-3xl sm:text-4xl leading-[1.2] tracking-[0.01em] text-ink-light">
          Please open this on a laptop.
        </h1>

        <p className="mt-4 max-w-sm font-serif text-lg sm:text-xl font-light leading-[1.65] text-ink-light/75">
          This little world was crafted for a wider screen so every photograph,
          word, and moment unfolds the way it was meant to be experienced.
        </p>

        {/* Champagne hairline ornament */}
        <div
          aria-hidden="true"
          className="my-8 sm:my-9 flex items-center justify-center gap-3"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold-champagne/50" />
          <span className="h-1.5 w-1.5 rotate-45 border border-gold-champagne/60" />
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold-champagne/50" />
        </div>

        {/* Heartfelt birthday note */}
        <p className="chapter-kicker text-[10px] text-rose-dusty">
          BY THE WAY
        </p>

        <p className="mt-3 font-serif font-light text-4xl sm:text-[2.75rem] leading-[1.12] tracking-[0.03em] text-ink-light">
          Happy Birthday, Akhila.
        </p>

        <p className="mt-4 font-script text-2xl sm:text-3xl text-gold-champagne/95">
          <span>With love, from Bhanu </span>
          <span
            aria-hidden="true"
            className="heart-breathing inline-block font-serif not-italic text-rose-dusty"
          >
            ♡
          </span>
        </p>
      </motion.div>
    </div>
  );
}

interface DesktopOnlyGateProps {
  children: ReactNode;
}

export function DesktopOnlyGate({ children }: DesktopOnlyGateProps) {
  // null before client check so CSS handles instant first paint without flicker
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  useEffect(() => {
    const evaluate = () => {
      setIsDesktop(detectDesktopLaptop());
    };

    evaluate();
    window.addEventListener("resize", evaluate, { passive: true });
    window.addEventListener("orientationchange", evaluate, { passive: true });

    return () => {
      window.removeEventListener("resize", evaluate);
      window.removeEventListener("orientationchange", evaluate);
    };
  }, []);

  return (
    <>
      {isDesktop !== true && (
        <div
          key="desktop-only-notice"
          className={isDesktop === false ? "block" : "lg:hidden"}
        >
          <DesktopOnlyNotice />
        </div>
      )}
      {isDesktop !== false && (
        <div
          key="desktop-story-content"
          className={isDesktop === true ? "block" : "hidden lg:block"}
        >
          {children}
        </div>
      )}
    </>
  );
}
