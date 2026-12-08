import type { ChapterMeta } from "./types";

export const STORY_IDENTITY = {
  projectTitle: "AKHILA — A WORLD MADE OF US",
  dedicatedTo: "Akhila",
  createdBy: "Bhanu",
  startDateDisplay: "12 OCTOBER 2025",
  startDateLong: "October 12, 2025",
  specialReference: "110",
  centralTheme:
    "A world that became more beautiful because you became a part of it.",
} as const;

export const STORY_CHAPTERS: ChapterMeta[] = [
  { id: "chapter-01", numeral: "01", label: "The Opening", theme: "dark" },
  { id: "chapter-02", numeral: "02", label: "The Beginning of Us", theme: "dark" },
  { id: "chapter-03", numeral: "03", label: "Our Little Universe", theme: "ivory" },
  { id: "chapter-04", numeral: "04", label: "Little Moments", theme: "dark" },
  { id: "chapter-05", numeral: "05", label: "Things I May Not Say Enough", theme: "ivory" },
  { id: "chapter-06", numeral: "06", label: "My Favourite Part", theme: "dark" },
];

export const CHAPTER_01_OPENING = {
  eyebrow: "For the girl who made ordinary moments feel special.",
  title: "AKHILA",
  subtitle: "A little world, created just for you.",
  metadata: "OUR STORY BEGAN · 12 OCTOBER 2025",
  ctaLabel: "ENTER OUR WORLD",
  heroImage: {
    src: "/images/couple-hero.jpg",
    targetPath: "public/images/couple-hero.jpg",
    alt: "Bhanu and Akhila — Opening portrait",
  },
} as const;

export const CHAPTER_02_BEGINNING = {
  chapterLabel: "CHAPTER 02 · THE BEGINNING OF US",
  heading:
    "Some stories begin quietly. Ours became something I will always hold close.",
  salutation: "Dear Akhila,",
  paragraphs: [
    "I never wanted this to be just another website. I wanted to create something that could hold a little piece of what words sometimes struggle to express.",
    "You are important to me, and I wanted to give you something that feels personal, thoughtful, and completely ours.",
    "So, this is my little way of saying that I am grateful our paths crossed.",
  ],
} as const;

export const CHAPTER_06_FINALE = {
  chapterLabel: "CHAPTER 06 · MY FAVOURITE PART OF THIS STORY",
  lines: [
    "Out of all the possibilities in this world...",
    "I am grateful that our paths crossed.",
    "And if there are more beautiful chapters waiting ahead...",
    "I hope we get to create many of them together.",
  ],
  climaxTitle: "YOU, AKHILA.",
  signOffPrefix: "With love, Bhanu.",
  replayLabel: "REPLAY OUR STORY",
  finalImage: {
    src: "/images/final-photo.jpg",
    targetPath: "public/images/final-photo.jpg",
    alt: "Bhanu and Akhila — Closing photograph",
  },
} as const;
