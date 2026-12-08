import type { GalleryMemory, SpecialArtifact, TimelineEntry } from "./types";

/**
 * CHAPTER 03 — OUR LITTLE UNIVERSE
 *
 * Replace the image files inside `public/images/` using the exact filenames below.
 * You can edit captions, dates, and optional personal notes directly here,
 * or append additional memory objects to expand the monograph.
 */
export const GALLERY_CONTENT = {
  chapterLabel: "CHAPTER 03 · OUR LITTLE UNIVERSE",
  heading: "Our little universe.",
  subheading: "A world that became more beautiful because you became a part of it.",
} as const;

export const GALLERY_MEMORIES: GalleryMemory[] = [
  {
    id: "memory-01",
    slotNumber: "PLATE 01",
    src: "/images/memory-01.jpg",
    targetPath: "public/images/memory-01.jpg",
    alt: "Memory 01 — A moment I wish I could pause",
    caption: "A moment I wish I could pause.",
    date: "", // Optional: e.g. "October 2025"
    note: "", // Optional: add a personal note displayed inside the lightbox
    layout: "wide",
    aspectRatio: "16 : 10",
    aspectClass: "aspect-[16/10]",
    objectPositionClass: "object-[50%_25%]",
  },
  {
    id: "memory-02",
    slotNumber: "PLATE 02",
    src: "/images/memory-02.jpg",
    targetPath: "public/images/memory-02.jpg",
    alt: "Memory 02 — One of my favourite memories",
    caption: "One of my favourite memories.",
    date: "",
    note: "",
    layout: "polaroid",
    aspectRatio: "4 : 5",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "memory-03",
    slotNumber: "PLATE 03",
    src: "/images/memory-03.jpg",
    targetPath: "public/images/memory-03.jpg",
    alt: "Memory 03 — Just us, and a moment worth keeping",
    caption: "Just us, and a moment worth keeping.",
    date: "",
    note: "",
    layout: "polaroid",
    aspectRatio: "4 : 5",
    aspectClass: "aspect-[4/5]",
    objectPositionClass: "object-[50%_18%]",
  },
  {
    id: "memory-04",
    slotNumber: "PLATE 04",
    src: "/images/memory-04.jpg",
    targetPath: "public/images/memory-04.jpg",
    alt: "Memory 04 — Some photographs hold more than memories",
    caption: "Some photographs hold more than memories.",
    date: "",
    note: "",
    layout: "polaroid",
    aspectRatio: "4 : 5",
    aspectClass: "aspect-[4/5]",
    objectPositionClass: "object-[50%_18%]",
  },
  {
    id: "memory-05",
    slotNumber: "PLATE 05",
    src: "/images/memory-05.jpg",
    targetPath: "public/images/memory-05.jpg",
    alt: "Memory 05 — Editable photograph slot",
    caption: "[Add a caption in data/memories.ts]",
    isPlaceholderCaption: true,
    date: "",
    note: "",
    layout: "polaroid",
    aspectRatio: "4 : 5",
    aspectClass: "aspect-[4/5]",
    objectPositionClass: "object-center",
  },
  {
    id: "memory-06",
    slotNumber: "PLATE 06",
    src: "/images/memory-06.jpg",
    targetPath: "public/images/memory-06.jpg",
    alt: "Memory 06 — Editable photograph slot",
    caption: "[Add a caption in data/memories.ts]",
    isPlaceholderCaption: true,
    date: "",
    note: "",
    layout: "polaroid",
    aspectRatio: "4 : 5",
    aspectClass: "aspect-[4/5]",
    objectPositionClass: "object-center",
  },
  {
    id: "memory-07",
    slotNumber: "PLATE 07",
    src: "/images/memory-07.jpg",
    targetPath: "public/images/memory-07.jpg",
    alt: "Memory 07 — Editable photograph slot",
    caption: "[Add a caption in data/memories.ts]",
    isPlaceholderCaption: true,
    date: "",
    note: "",
    layout: "polaroid",
    aspectRatio: "4 : 5",
    aspectClass: "aspect-[4/5]",
    objectPositionClass: "object-[50%_25%]",
  },
  {
    id: "memory-08",
    slotNumber: "PLATE 08",
    src: "/images/memory-08.jpg",
    targetPath: "public/images/memory-08.jpg",
    alt: "Memory 08 — Editable photograph slot",
    caption: "[Add a caption in data/memories.ts]",
    isPlaceholderCaption: true,
    date: "",
    note: "",
    layout: "wide",
    aspectRatio: "16 : 10",
    aspectClass: "aspect-[16/10]",
    objectPositionClass: "object-[50%_30%]",
  },
  {
    id: "memory-09",
    slotNumber: "PLATE 09",
    src: "/images/memory-09.jpg",
    targetPath: "public/images/memory-09.jpg",
    alt: "Memory 09 — Editable photograph slot",
    caption: "[Add a caption in data/memories.ts]",
    isPlaceholderCaption: true,
    date: "",
    note: "",
    layout: "polaroid",
    aspectRatio: "4 : 5",
    aspectClass: "aspect-[4/5]",
    objectPositionClass: "object-[50%_25%]",
  },
  {
    id: "memory-10",
    slotNumber: "PLATE 10",
    src: "/images/memory-10.jpg",
    targetPath: "public/images/memory-10.jpg",
    alt: "Memory 10 — Editable photograph slot",
    caption: "[Add a caption in data/memories.ts]",
    isPlaceholderCaption: true,
    date: "",
    note: "",
    layout: "polaroid",
    aspectRatio: "4 : 5",
    aspectClass: "aspect-[4/5]",
    objectPositionClass: "object-[50%_22%]",
  },
];

/**
 * CHAPTER 04 — LITTLE MOMENTS, FOREVER MEMORIES
 *
 * Confirmed entry #1 uses October 12, 2025.
 * Additional entries are intentionally marked as editable placeholders
 * so only your real memories ever appear here.
 */
export const TIMELINE_CONTENT = {
  chapterLabel: "CHAPTER 04 · LITTLE MOMENTS, FOREVER MEMORIES",
  heading: "Little moments, forever memories.",
} as const;

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: "milestone-01",
    date: "OCTOBER 12, 2025",
    title: "Our story began.",
    description: "[Add your personal note for this day in data/memories.ts]",
    isConfirmed: true,
    isPlaceholderDescription: true,
    // Optional: uncomment once you add a photo for this date
    // imageSrc: "/images/timeline-01.jpg",
    // imageTargetPath: "public/images/timeline-01.jpg",
    // imageAlt: "October 12, 2025",
  },
  {
    id: "milestone-02",
    date: "[Add Date]",
    title: "[Add Memory Title]",
    description: "[Add your note in data/memories.ts]",
    isConfirmed: false,
    isPlaceholderDescription: true,
  },
  {
    id: "milestone-03",
    date: "[Add Date]",
    title: "[Add Memory Title]",
    description: "[Add your note in data/memories.ts]",
    isConfirmed: false,
    isPlaceholderDescription: true,
  },
  {
    id: "milestone-04",
    date: "[Add Date]",
    title: "[Add Memory Title]",
    description: "[Add your note in data/memories.ts]",
    isConfirmed: false,
    isPlaceholderDescription: true,
  },
];

/**
 * FEATURED ARTIFACT — "110"
 *
 * Replace `note` with the true meaning of 110 and set `isPlaceholderNote` to `false`.
 */
export const SPECIAL_MEMORY_110: SpecialArtifact = {
  reference: "110",
  kicker: "MEMORY ARTIFACT · PERSONAL REFERENCE",
  note: "[Reserved for Bhanu — add the real meaning of 110 in data/memories.ts]",
  isPlaceholderNote: true,
  editHint: "Edit SPECIAL_MEMORY_110 in data/memories.ts",
};
