"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { CHAPTER_01_OPENING, CHAPTER_05_FINALE } from "@/data/story";
import { OpeningScene } from "./OpeningScene";
import { StorySection } from "./StorySection";
import { MemoryGallery } from "./MemoryGallery";
import { LoveMessages } from "./LoveMessages";
import { FinalScene } from "./FinalScene";
import { StoryNavigation } from "./StoryNavigation";
import { LaunchCountdownGate } from "./LaunchCountdownGate";

interface StoryExperienceProps {
  availableAssets: Record<string, boolean>;
}

function prefersReducedMotionNow(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function StoryExperience({ availableAssets }: StoryExperienceProps) {
  const [replayKey, setReplayKey] = useState(0);
  const replayRafRef = useRef<number | null>(null);
  const replayTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (replayRafRef.current !== null) {
        window.cancelAnimationFrame(replayRafRef.current);
      }
      if (replayTimerRef.current !== null) {
        window.clearTimeout(replayTimerRef.current);
      }
    };
  }, []);

  const handleEnterWorld = () => {
    const chapterTwo = document.getElementById("chapter-02");
    chapterTwo?.scrollIntoView({
      behavior: prefersReducedMotionNow() ? "auto" : "smooth",
      block: "start",
    });
  };

  const handleReplay = () => {
    if (replayRafRef.current !== null) {
      window.cancelAnimationFrame(replayRafRef.current);
      replayRafRef.current = null;
    }
    if (replayTimerRef.current !== null) {
      window.clearTimeout(replayTimerRef.current);
      replayTimerRef.current = null;
    }

    const reduced = prefersReducedMotionNow();
    window.scrollTo({
      top: 0,
      behavior: reduced ? "auto" : "smooth",
    });

    if (reduced) {
      setReplayKey((prev) => prev + 1);
      return;
    }

    let triggered = false;
    const triggerReplay = () => {
      if (triggered) return;
      triggered = true;
      if (replayRafRef.current !== null) {
        window.cancelAnimationFrame(replayRafRef.current);
        replayRafRef.current = null;
      }
      if (replayTimerRef.current !== null) {
        window.clearTimeout(replayTimerRef.current);
        replayTimerRef.current = null;
      }
      setReplayKey((prev) => prev + 1);
    };

    const waitForTop = () => {
      if (window.scrollY <= 16) {
        triggerReplay();
      } else {
        replayRafRef.current = window.requestAnimationFrame(waitForTop);
      }
    };

    replayRafRef.current = window.requestAnimationFrame(waitForTop);
    replayTimerRef.current = window.setTimeout(triggerReplay, 1100);
  };

  return (
    <MotionConfig reducedMotion="user">
      <LaunchCountdownGate>
        <main className="relative min-h-screen w-full bg-midnight text-ink-light">
          <StoryNavigation />

          <OpeningScene
            hasHeroImage={Boolean(availableAssets[CHAPTER_01_OPENING.heroImage.src])}
            replayKey={replayKey}
            onEnterWorld={handleEnterWorld}
          />

          <StorySection />

          <MemoryGallery availableAssets={availableAssets} />

          <LoveMessages />

          <FinalScene
            hasFinalImage={Boolean(availableAssets[CHAPTER_05_FINALE.finalImage.src])}
            onReplay={handleReplay}
          />
        </main>
      </LaunchCountdownGate>
    </MotionConfig>
  );
}
