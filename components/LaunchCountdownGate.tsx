"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FireworksCanvas } from "./FireworksCanvas";

const CINEMA_EASE = [0.22, 1, 0.36, 1] as const;

// Unlocks at 12:00 AM IST (midnight) on December 10, 2026
export const UNLOCK_AT_ISO = "2026-12-10T00:00:00+05:30";
const UNLOCK_TIMESTAMP = new Date(UNLOCK_AT_ISO).getTime();

const GENTLE_MOTES = [
  { left: "14%", top: "76%", size: 2, duration: "14s", delay: "0s" },
  { left: "30%", top: "84%", size: 1.5, duration: "16s", delay: "2.4s" },
  { left: "50%", top: "86%", size: 1.5, duration: "13.5s", delay: "4.6s" },
  { left: "68%", top: "78%", size: 2, duration: "15s", delay: "1.2s" },
  { left: "84%", top: "68%", size: 1.5, duration: "17s", delay: "3.8s" },
] as const;

type GateStage = "loading" | "countdown" | "celebration" | "story";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function splitRemaining(ms: number): TimeLeft {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

function padTwo(value: number): string {
  return String(value).padStart(2, "0");
}

function CountdownUnit({
  value,
  label,
  highlight = false,
}: {
  value: string;
  label: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`flex min-w-[4.5rem] sm:min-w-[6.25rem] flex-col items-center border px-3 py-4 sm:px-5 sm:py-5 backdrop-blur-sm transition-all duration-500 ${
        highlight
          ? "border-gold-champagne/70 bg-burgundy/40 shadow-[0_0_32px_-8px_rgba(216,197,165,0.45)]"
          : "border-gold-champagne/25 bg-charcoal/45 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.75)]"
      }`}
    >
      <span className="font-serif font-light text-4xl sm:text-6xl leading-none tracking-[0.04em] tabular-nums text-ink-light">
        {value}
      </span>
      <span className="mt-2.5 chapter-kicker text-[9px] sm:text-[10px] text-gold-champagne/80">
        {label}
      </span>
    </div>
  );
}

interface LaunchCountdownGateProps {
  children: ReactNode;
}

export function LaunchCountdownGate({ children }: LaunchCountdownGateProps) {
  const [stage, setStage] = useState<GateStage>("loading");
  const [remainingMs, setRemainingMs] = useState<number>(0);

  useEffect(() => {
    let intervalId: number | null = null;

    const evaluate = () => {
      const diff = UNLOCK_TIMESTAMP - Date.now();
      if (diff <= 0) {
        setRemainingMs(0);
        setStage((prev) => (prev === "story" ? "story" : "celebration"));
        if (intervalId !== null) {
          window.clearInterval(intervalId);
          intervalId = null;
        }
      } else {
        setRemainingMs(diff);
        setStage("countdown");
      }
    };

    evaluate();
    if (UNLOCK_TIMESTAMP > Date.now()) {
      intervalId = window.setInterval(evaluate, 250);
    }

    return () => {
      if (intervalId !== null) {
        window.clearInterval(intervalId);
      }
    };
  }, []);

  if (stage === "loading") {
    return (
      <div aria-busy="true" className="min-h-[100svh] w-full bg-midnight" />
    );
  }

  const timeLeft = splitRemaining(remainingMs);
  const isFinalTenSeconds = remainingMs > 0 && remainingMs <= 10_000;

  const units =
    timeLeft.days > 0
      ? [
          { value: padTwo(timeLeft.days), label: "Days" },
          { value: padTwo(timeLeft.hours), label: "Hours" },
          { value: padTwo(timeLeft.minutes), label: "Minutes" },
          { value: padTwo(timeLeft.seconds), label: "Seconds" },
        ]
      : [
          { value: padTwo(timeLeft.hours), label: "Hours" },
          { value: padTwo(timeLeft.minutes), label: "Minutes" },
          { value: padTwo(timeLeft.seconds), label: "Seconds" },
        ];

  return (
    <AnimatePresence mode="wait">
      {stage === "story" && (
        <motion.div
          key="story-unlocked"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.0, ease: CINEMA_EASE }}
        >
          {children}
        </motion.div>
      )}

      {stage === "celebration" && (
        <motion.div
          key="birthday-celebration"
          role="main"
          aria-label="Happy Birthday my love from Bhanu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.85, ease: CINEMA_EASE } }}
          transition={{ duration: 0.9, ease: CINEMA_EASE }}
          className="film-grain relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-midnight px-6 py-16 text-center text-ink-light"
        >
          {/* Deep velvet dusk sky behind fireworks */}
          <div
            aria-hidden="true"
            className="ambient-aura pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                "radial-gradient(ellipse 80% 62% at 50% 44%, rgba(68, 34, 54, 0.52) 0%, rgba(28, 19, 30, 0.6) 46%, rgba(14, 11, 16, 0.97) 100%)",
            }}
          />

          {/* Full-screen live crackers / fireworks celebration */}
          <FireworksCanvas />

          {/* Subtle readability vignette at center without dimming outer sky */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[4]"
            style={{
              background:
                "radial-gradient(ellipse 60% 42% at 50% 50%, rgba(20, 17, 22, 0.52) 0%, rgba(20, 17, 22, 0) 75%)",
            }}
          />

          {/* Subtle architectural corner frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 sm:inset-8 z-[5] border border-gold-champagne/18"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-4 sm:top-8 sm:left-8 z-[5] h-4 w-4 border-t border-l border-gold-champagne/55"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-4 sm:top-8 sm:right-8 z-[5] h-4 w-4 border-t border-r border-gold-champagne/55"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-4 sm:bottom-8 sm:left-8 z-[5] h-4 w-4 border-b border-l border-gold-champagne/55"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 right-4 sm:bottom-8 sm:right-8 z-[5] h-4 w-4 border-b border-r border-gold-champagne/55"
          />

          {/* Choreographed Birthday Reveal */}
          <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.25, ease: CINEMA_EASE }}
              className="chapter-kicker text-[10px] sm:text-xs text-gold-champagne drop-shadow-[0_2px_12px_rgba(20,17,22,0.85)]"
            >
              10 DECEMBER 2026 · IT&apos;S TIME
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.25, delay: 0.65, ease: CINEMA_EASE }}
              className="mt-6 font-serif font-light text-5xl sm:text-7xl md:text-8xl leading-[1.06] tracking-[0.03em] text-ink-light drop-shadow-[0_4px_34px_rgba(20,17,22,0.85)]"
            >
              Happy Birthday,
              <span className="mt-1 block italic text-gold-champagne">
                my love.
              </span>
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1.0, delay: 1.2, ease: CINEMA_EASE }}
              aria-hidden="true"
              className="my-7 sm:my-9 h-px w-20 bg-gradient-to-r from-transparent via-gold-champagne/75 to-transparent"
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 1.45, ease: CINEMA_EASE }}
              className="font-script text-3xl sm:text-4xl md:text-5xl text-ink-light/95 drop-shadow-[0_2px_20px_rgba(20,17,22,0.85)]"
            >
              <span>from Bhanu </span>
              <span
                aria-hidden="true"
                className="heart-breathing inline-block font-serif not-italic text-rose-dusty"
              >
                ♡
              </span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 2.15, ease: CINEMA_EASE }}
              className="mt-12 sm:mt-14"
            >
              <button
                type="button"
                onClick={() => setStage("story")}
                className="group inline-flex items-center gap-3.5 border border-gold-champagne/65 bg-midnight/65 px-8 py-3.5 text-[11px] sm:text-xs font-sans uppercase tracking-[0.26em] text-ink-light backdrop-blur-md transition-all duration-700 ease-cinema hover:border-gold-champagne hover:bg-gold-champagne/18 hover:shadow-[0_14px_36px_-10px_rgba(216,197,165,0.4)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-champagne"
              >
                <span>OPEN YOUR WORLD</span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-gold-champagne transition-transform duration-700 ease-cinema group-hover:translate-x-1"
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
              </button>
            </motion.div>
          </div>
        </motion.div>
      )}

      {stage === "countdown" && (
        <motion.div
          key="launch-countdown"
          role="main"
          aria-label="Countdown to opening"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02, transition: { duration: 0.7, ease: CINEMA_EASE } }}
          transition={{ duration: 0.9, ease: CINEMA_EASE }}
          className="film-grain relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-midnight px-5 py-14 sm:px-8 text-center text-ink-light"
        >
          {/* Velvet burgundy & champagne ambient dusk glow */}
          <div
            aria-hidden="true"
            className="ambient-aura pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 75% 58% at 50% 42%, rgba(64, 34, 52, 0.56) 0%, rgba(30, 20, 30, 0.54) 48%, rgba(14, 11, 16, 0.96) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 48% 30% at 50% 68%, rgba(216, 197, 165, 0.08) 0%, transparent 72%)",
            }}
          />

          {/* Subtle architectural corner frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 sm:inset-8 border border-gold-champagne/15"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-4 sm:top-8 sm:left-8 h-4 w-4 border-t border-l border-gold-champagne/45"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-4 sm:top-8 sm:right-8 h-4 w-4 border-t border-r border-gold-champagne/45"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-4 sm:bottom-8 sm:left-8 h-4 w-4 border-b border-l border-gold-champagne/45"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 right-4 sm:bottom-8 sm:right-8 h-4 w-4 border-b border-r border-gold-champagne/45"
          />

          {/* Floating champagne dust motes */}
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

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: CINEMA_EASE }}
            className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center"
          >
            <p className="chapter-kicker text-[10px] sm:text-[11px] text-gold-champagne/85">
              A LITTLE WORLD IS ABOUT TO OPEN
            </p>

            <h1 className="mt-5 font-serif font-light text-5xl sm:text-7xl leading-none tracking-[0.14em] pl-[0.14em] text-ink-light">
              AKHILA
            </h1>

            <p className="mt-4 font-serif italic text-lg sm:text-2xl font-light text-ink-light/80">
              Unlocks on 10 December 2026 · 12:00 AM
            </p>

            {/* Live countdown tiles */}
            <div
              role="timer"
              aria-live="off"
              aria-label={`${timeLeft.hours} hours, ${timeLeft.minutes} minutes, ${timeLeft.seconds} seconds remaining`}
              className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-3 sm:gap-5"
            >
              {units.map((unit) => (
                <CountdownUnit
                  key={unit.label}
                  value={unit.value}
                  label={unit.label}
                  highlight={isFinalTenSeconds && unit.label === "Seconds"}
                />
              ))}
            </div>

            {/* Subtle champagne divider */}
            <div
              aria-hidden="true"
              className="my-9 sm:my-11 flex items-center justify-center gap-3"
            >
              <span className="h-px w-10 sm:w-14 bg-gradient-to-r from-transparent to-gold-champagne/50" />
              <span className="h-1.5 w-1.5 rotate-45 border border-gold-champagne/60" />
              <span className="h-px w-10 sm:w-14 bg-gradient-to-l from-transparent to-gold-champagne/50" />
            </div>

            <p className="font-serif font-light text-2xl sm:text-3xl tracking-[0.02em] text-ink-light/95">
              Something special is waiting for you.
            </p>

            <p className="mt-2.5 font-script text-2xl sm:text-3xl text-gold-champagne/95">
              <span>from Bhanu </span>
              <span
                aria-hidden="true"
                className="heart-breathing inline-block font-serif not-italic text-rose-dusty"
              >
                ♡
              </span>
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
