"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { CHAPTER_01_OPENING, CHAPTER_06_FINALE } from "@/data/story";
import { OpeningScene } from "./OpeningScene";
import { StorySection } from "./StorySection";
import { MemoryGallery } from "./MemoryGallery";
import { MemoryTimeline } from "./MemoryTimeline";
import { LoveMessages } from "./LoveMessages";
import { FinalScene } from "./FinalScene";
import { StoryNavigation } from "./StoryNavigation";
import { MusicPlayer } from "./MusicPlayer";

interface StoryExperienceProps {
  availableAssets: Record<string, boolean>;
  audioAvailable: boolean;
}

function prefersReducedMotionNow(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function StoryExperience({
  availableAssets,
  audioAvailable,
}: StoryExperienceProps) {
  const [replayKey, setReplayKey] = useState(0);

  const handleEnterWorld = () => {
    const chapterTwo = document.getElementById("chapter-02");
    chapterTwo?.scrollIntoView({
      behavior: prefersReducedMotionNow() ? "auto" : "smooth",
      block: "start",
    });
  };

  const handleReplay = () => {
    const reduced = prefersReducedMotionNow();
    window.scrollTo({
      top: 0,
      behavior: reduced ? "auto" : "smooth",
    });
    window.setTimeout(
      () => {
        setReplayKey((prev) => prev + 1);
      },
      reduced ? 0 : 450
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-screen w-full bg-midnight text-ink-light">
        <StoryNavigation />

        <OpeningScene
          hasHeroImage={Boolean(availableAssets[CHAPTER_01_OPENING.heroImage.src])}
          replayKey={replayKey}
          onEnterWorld={handleEnterWorld}
        />

        <StorySection />

        <MemoryGallery availableAssets={availableAssets} />

        <MemoryTimeline availableAssets={availableAssets} />

        <LoveMessages />

        <FinalScene
          hasFinalImage={Boolean(availableAssets[CHAPTER_06_FINALE.finalImage.src])}
          onReplay={handleReplay}
        />

        <MusicPlayer audioAvailable={audioAvailable} />
      </main>
    </MotionConfig>
  );
}
