"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

const AUDIO_SRC = "/audio/background-music.mp3";

interface MusicPlayerProps {
  audioAvailable: boolean;
}

export function MusicPlayer({ audioAvailable }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const tooltipTimerRef = useRef<number | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const [isMuted, setIsMuted] = useState(false);
  const [showVolume, setShowVolume] = useState(false);
  const [hasError, setHasError] = useState(!audioAvailable);
  const [showMissingHint, setShowMissingHint] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    return () => {
      if (tooltipTimerRef.current !== null) {
        window.clearTimeout(tooltipTimerRef.current);
      }
    };
  }, []);

  const revealMissingHint = () => {
    setShowMissingHint(true);
    if (tooltipTimerRef.current !== null) {
      window.clearTimeout(tooltipTimerRef.current);
    }
    tooltipTimerRef.current = window.setTimeout(() => {
      setShowMissingHint(false);
    }, 4200);
  };

  const togglePlay = async () => {
    if (hasError || !audioRef.current) {
      revealMissingHint();
      return;
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audioRef.current.play();
      setIsPlaying(true);
      setShowMissingHint(false);
    } catch {
      setHasError(true);
      setIsPlaying(false);
      revealMissingHint();
    }
  };

  const handleVolumeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextVolume = Number(event.target.value);
    setVolume(nextVolume);
    if (nextVolume > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 flex flex-col items-end gap-2.5 pb-[env(safe-area-inset-bottom)]">
      {/* Only render audio element when file exists so missing audio never triggers 404 errors */}
      {audioAvailable && !hasError && (
        <audio
          ref={audioRef}
          src={AUDIO_SRC}
          loop
          preload="none"
          onError={() => {
            setHasError(true);
            setIsPlaying(false);
          }}
        />
      )}

      {/* Gentle non-intrusive tooltip when audio file isn't added yet */}
      <AnimatePresence>
        {showMissingHint && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.3 }}
            className="border border-gold-champagne/35 bg-midnight/95 px-3.5 py-2 text-[11px] text-ink-light backdrop-blur-md shadow-lg"
          >
            Add{" "}
            <span className="font-mono text-gold-champagne">
              public/audio/background-music.mp3
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact ambient pill — crisp dark surface guarantees contrast over both midnight & ivory */}
      <div className="flex items-center gap-2 border border-gold-champagne/35 bg-midnight/90 px-3.5 py-2 text-ink-light backdrop-blur-md shadow-[0_12px_32px_-10px_rgba(20,17,22,0.5)]">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause ambient music" : "Play ambient music"}
          aria-pressed={isPlaying}
          className="inline-flex items-center gap-2.5 px-1 py-0.5 text-[10px] uppercase tracking-[0.22em] text-ink-light/90 transition-colors duration-300 hover:text-gold-champagne focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-champagne"
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5 text-gold-champagne" strokeWidth={1.6} />
          ) : (
            <Play className="h-3.5 w-3.5 text-gold-champagne" strokeWidth={1.6} />
          )}

          {/* Subtle equalizer bars when active */}
          <span
            aria-hidden="true"
            className="inline-flex h-3 items-end gap-[2px]"
          >
            {[0, 1, 2].map((bar) => (
              <span
                key={bar}
                className={`w-[1.5px] bg-gold-champagne transition-all duration-300 ${
                  isPlaying ? "eq-bar h-full" : "h-[4px] opacity-55"
                }`}
                style={
                  isPlaying
                    ? {
                        animationDelay: `${bar * 0.22}s`,
                        animationDuration: `${0.95 + bar * 0.18}s`,
                      }
                    : undefined
                }
              />
            ))}
          </span>

          <span className="hidden sm:inline">
            {isPlaying ? "Playing" : "Sound"}
          </span>
        </button>

        {/* Expandable volume control */}
        {!hasError && (
          <div className="flex items-center border-l border-ink-light/15 pl-2">
            <AnimatePresence initial={false}>
              {showVolume && (
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 68, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden pr-2 flex items-center"
                >
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    aria-label="Music volume"
                    className="h-1 w-16 cursor-pointer accent-[#D8C5A5]"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setShowVolume((prev) => !prev)}
              onDoubleClick={() => setIsMuted((prev) => !prev)}
              aria-label={showVolume ? "Hide volume slider" : "Adjust music volume"}
              className="inline-flex h-6 w-6 items-center justify-center text-ink-light/75 transition-colors hover:text-gold-champagne focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-champagne"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="h-3.5 w-3.5" strokeWidth={1.5} />
              ) : (
                <Volume2 className="h-3.5 w-3.5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
