"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryMemory } from "@/data/types";
import { EditorialImage } from "./EditorialImage";

const CINEMA_EASE = [0.22, 1, 0.36, 1] as const;

interface PhotoLightboxProps {
  memories: GalleryMemory[];
  activeIndex: number | null;
  availableAssets: Record<string, boolean>;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function PhotoLightbox({
  memories,
  activeIndex,
  availableAssets,
  onClose,
  onNavigate,
}: PhotoLightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isOpen = activeIndex !== null && memories[activeIndex] !== undefined;
  const activeMemory = isOpen ? memories[activeIndex] : null;
  const total = memories.length;

  // Lock body scroll and manage focus cleanly on open/close transitions only
  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen]);

  // Keyboard navigation while lightbox is open
  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        onNavigate((activeIndex + 1) % total);
      } else if (event.key === "ArrowLeft") {
        onNavigate((activeIndex - 1 + total) % total);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, total, onClose, onNavigate]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || activeIndex === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(delta) > 45) {
      if (delta < 0) {
        onNavigate((activeIndex + 1) % total);
      } else {
        onNavigate((activeIndex - 1 + total) % total);
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && activeMemory && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={
            activeMemory.caption.trim().length > 0
              ? `Viewing ${activeMemory.slotNumber}: ${activeMemory.caption}`
              : `Viewing ${activeMemory.slotNumber}`
          }
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: CINEMA_EASE }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0E0B10]/95 px-4 py-5 sm:px-8 sm:py-8 text-ink-light backdrop-blur-md"
        >
          {/* Top bar */}
          <div
            className="mx-auto flex w-full max-w-5xl items-center justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-gold-champagne">
              <span>{activeMemory.slotNumber}</span>
              <span className="text-ink-light/35">/</span>
              <span className="text-ink-light/65">
                {String(activeIndex + 1).padStart(2, "0")} OF{" "}
                {String(total).padStart(2, "0")}
              </span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close photograph viewer"
              className="inline-flex h-10 w-10 items-center justify-center border border-ink-light/25 text-ink-light/85 transition-colors duration-300 hover:border-gold-champagne hover:text-gold-champagne focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-champagne"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          {/* Center photograph stage */}
          <div
            className="relative mx-auto my-auto flex w-full max-w-5xl items-center justify-center py-4 sm:py-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Previous button (desktop) */}
            <button
              type="button"
              onClick={() => onNavigate((activeIndex - 1 + total) % total)}
              aria-label="Previous photograph"
              className="hidden sm:inline-flex mr-6 h-11 w-11 shrink-0 items-center justify-center border border-ink-light/20 text-ink-light/80 transition-colors duration-300 hover:border-gold-champagne hover:text-gold-champagne focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-champagne"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.3} />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeMemory.id}
                initial={{ opacity: 0, scale: 0.975, y: 6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.975, y: -6 }}
                transition={{ duration: 0.42, ease: CINEMA_EASE }}
                className="flex w-full max-w-3xl flex-col items-center"
              >
                <div
                  className={`w-full overflow-hidden ${
                    activeMemory.layout === "wide"
                      ? "max-w-3xl aspect-[16/10]"
                      : "max-w-md aspect-[4/5] max-h-[62svh]"
                  }`}
                >
                  <EditorialImage
                    src={activeMemory.src}
                    targetPath={activeMemory.targetPath}
                    alt={activeMemory.alt}
                    variant="dark-frame"
                    slotNumber={activeMemory.slotNumber}
                    aspectRatioLabel={activeMemory.aspectRatio}
                    hasAsset={Boolean(availableAssets[activeMemory.src])}
                    className="h-full w-full"
                    imgClassName="object-contain bg-[#0E0B10]"
                  />
                </div>

                {/* Caption, optional date, and optional personal note cleanly below */}
                {(activeMemory.caption.trim().length > 0 ||
                  activeMemory.date ||
                  activeMemory.note) && (
                  <div className="mt-6 max-w-xl text-center">
                    {activeMemory.caption.trim().length > 0 && (
                      <p className="font-serif text-xl sm:text-2xl font-light text-ink-light">
                        {activeMemory.caption}
                      </p>
                    )}

                    {activeMemory.date && (
                      <p className="mt-2 chapter-kicker text-[10px] text-gold-champagne">
                        {activeMemory.date}
                      </p>
                    )}

                    {activeMemory.note && (
                      <p className="mt-3 text-sm leading-relaxed text-ink-muted-light">
                        {activeMemory.note}
                      </p>
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Next button (desktop) */}
            <button
              type="button"
              onClick={() => onNavigate((activeIndex + 1) % total)}
              aria-label="Next photograph"
              className="hidden sm:inline-flex ml-6 h-11 w-11 shrink-0 items-center justify-center border border-ink-light/20 text-ink-light/80 transition-colors duration-300 hover:border-gold-champagne hover:text-gold-champagne focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-champagne"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.3} />
            </button>
          </div>

          {/* Mobile navigation controls + subtle hint */}
          <div
            className="mx-auto flex w-full max-w-5xl items-center justify-between sm:justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onNavigate((activeIndex - 1 + total) % total)}
              aria-label="Previous photograph"
              className="sm:hidden inline-flex items-center gap-1.5 border border-ink-light/20 px-3.5 py-2 text-[11px] uppercase tracking-[0.2em] text-ink-light/85"
            >
              <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.4} />
              Prev
            </button>

            <p className="hidden sm:block text-[11px] tracking-[0.2em] uppercase text-ink-light/45">
              Use arrow keys or Esc to navigate
            </p>
            <p className="sm:hidden text-[10px] tracking-[0.2em] uppercase text-ink-light/50">
              Swipe to explore
            </p>

            <button
              type="button"
              onClick={() => onNavigate((activeIndex + 1) % total)}
              aria-label="Next photograph"
              className="sm:hidden inline-flex items-center gap-1.5 border border-ink-light/20 px-3.5 py-2 text-[11px] uppercase tracking-[0.2em] text-ink-light/85"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.4} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
