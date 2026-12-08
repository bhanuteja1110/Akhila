"use client";

import { useState } from "react";

export type EditorialImageVariant =
  | "backdrop"
  | "ivory-mat"
  | "polaroid"
  | "dark-frame";

interface EditorialImageProps {
  src: string;
  targetPath: string;
  alt: string;
  variant?: EditorialImageVariant;
  slotNumber?: string;
  aspectRatioLabel?: string;
  className?: string;
  imgClassName?: string;
  hasAsset?: boolean;
  priority?: boolean;
}

export function EditorialImage({
  src,
  targetPath,
  alt,
  variant = "ivory-mat",
  slotNumber,
  aspectRatioLabel,
  className = "",
  imgClassName = "",
  hasAsset = true,
  priority = false,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);
  const showPlaceholder = !hasAsset || failed;

  if (!showPlaceholder) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </div>
    );
  }

  if (variant === "backdrop") {
    return (
      <div
        aria-label={alt}
        role="img"
        className={`relative overflow-hidden bg-midnight ${className}`}
      >
        {/* Subtle studio lighting gradient mimicking dark 35mm cinema backdrop */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 65% at 50% 42%, rgba(50, 29, 42, 0.72) 0%, rgba(28, 20, 28, 0.5) 48%, rgba(20, 17, 22, 0.96) 100%)",
          }}
        />
        {/* Quiet architectural framing lines */}
        <div className="pointer-events-none absolute inset-6 sm:inset-10 border border-gold-champagne/10" />
        <div className="pointer-events-none absolute top-6 left-6 sm:top-10 sm:left-10 h-4 w-4 border-t border-l border-gold-champagne/30" />
        <div className="pointer-events-none absolute top-6 right-6 sm:top-10 sm:right-10 h-4 w-4 border-t border-r border-gold-champagne/30" />
        <div className="pointer-events-none absolute bottom-6 left-6 sm:bottom-10 sm:left-10 h-4 w-4 border-b border-l border-gold-champagne/30" />
        <div className="pointer-events-none absolute bottom-6 right-6 sm:bottom-10 sm:right-10 h-4 w-4 border-b border-r border-gold-champagne/30" />

        {/* Unobtrusive slate label placed safely in the upper-left margin */}
        <div className="pointer-events-none absolute top-7 left-7 sm:top-12 sm:left-12 z-10 flex items-center gap-2.5 text-[10px] tracking-[0.22em] uppercase text-gold-champagne/45">
          <span className="inline-block h-px w-5 bg-gold-champagne/30" />
          <span className="font-mono lowercase tracking-normal text-[11px] text-ink-light/45">
            {targetPath}
          </span>
        </div>
      </div>
    );
  }

  if (variant === "dark-frame") {
    return (
      <div
        aria-label={alt}
        role="img"
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-[#1B161E] border border-gold-champagne/25 p-6 sm:p-10 text-center text-ink-light ${className}`}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 40%, rgba(50, 29, 42, 0.45) 0%, transparent 70%)",
          }}
        />
        <div className="pointer-events-none absolute inset-3 sm:inset-4 border border-ink-light/15" />
        <div className="relative z-10 flex flex-col items-center gap-3">
          {slotNumber && (
            <span className="chapter-kicker text-[10px] text-gold-champagne/85">
              {slotNumber}
              {aspectRatioLabel ? ` · ${aspectRatioLabel}` : ""}
            </span>
          )}
          <div className="h-px w-8 bg-gold-champagne/40" />
          <p className="font-serif italic text-lg sm:text-xl text-ink-light/85">
            Photograph Frame
          </p>
          <p className="font-mono text-[11px] text-ink-light/70 bg-midnight/75 px-3 py-1 border border-ink-light/15">
            {targetPath}
          </p>
        </div>
      </div>
    );
  }

  // Archival gallery mat board (for ivory-mat and polaroid frames)
  const isPolaroid = variant === "polaroid";

  return (
    <div
      aria-label={alt}
      role="img"
      className={`relative flex flex-col items-center justify-center overflow-hidden text-center ${
        isPolaroid
          ? "bg-[#E9E0D5] border border-ink-dark/10"
          : "bg-[#EAE2D7] border border-ink-dark/15"
      } ${className}`}
    >
      {/* Subtle warm archival mat lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(255, 252, 247, 0.55) 0%, rgba(226, 215, 202, 0.35) 100%)",
        }}
      />

      {/* Recessed museum mat hairline */}
      <div className="pointer-events-none absolute inset-3 sm:inset-4 border border-ink-dark/15" />

      {/* Corner registration ticks */}
      <div className="pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-4 h-3 w-3 border-t border-l border-ink-dark/30" />
      <div className="pointer-events-none absolute top-3 right-3 sm:top-4 sm:right-4 h-3 w-3 border-t border-r border-ink-dark/30" />
      <div className="pointer-events-none absolute bottom-3 left-3 sm:bottom-4 sm:left-4 h-3 w-3 border-b border-l border-ink-dark/30" />
      <div className="pointer-events-none absolute bottom-3 right-3 sm:bottom-4 sm:right-4 h-3 w-3 border-b border-r border-ink-dark/30" />

      <div className="relative z-10 flex flex-col items-center gap-2.5 px-5">
        {slotNumber && (
          <span className="chapter-kicker text-[10px] text-ink-dark/55">
            {slotNumber}
            {aspectRatioLabel ? ` · ${aspectRatioLabel}` : ""}
          </span>
        )}
        <div className="h-px w-7 bg-ink-dark/25 my-0.5" />
        <span className="font-serif italic text-base sm:text-lg text-ink-dark/70">
          Archival Plate
        </span>
        <span className="font-mono text-[10px] sm:text-[11px] text-ink-dark/60 bg-ivory/75 px-2.5 py-1 border border-ink-dark/10 break-all">
          {targetPath}
        </span>
      </div>
    </div>
  );
}
