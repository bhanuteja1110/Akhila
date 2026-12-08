import type { LoveLetterContent, LoveMoment } from "./types";

/**
 * CHAPTER 05 — THINGS I MAY NOT SAY ENOUGH
 *
 * Slots 06 and 07 are optional editable slots: leave `text: ""` to keep them hidden,
 * or fill in your own words to reveal them automatically in the editorial sequence.
 */
export const LOVE_MESSAGES_CONTENT = {
  chapterLabel: "CHAPTER 05 · THINGS I MAY NOT SAY ENOUGH",
  heading: "Things I may not say enough.",
} as const;

export const LOVE_MOMENTS: LoveMoment[] = [
  {
    id: "moment-01",
    text: "Thank you for being a part of my life.",
  },
  {
    id: "moment-02",
    text: "You deserve to feel loved, respected, understood, and appreciated.",
  },
  {
    id: "moment-03",
    text: "I hope we never stop learning how to understand each other.",
  },
  {
    id: "moment-04",
    text: "I want us to keep growing, not just individually, but together.",
  },
  {
    id: "moment-05",
    text: "Even ordinary moments become meaningful when shared with someone special.",
  },
  // Optional editable slots — populate `text` to display them cleanly as 06 & 07
  {
    id: "moment-06",
    text: "",
    isOptionalSlot: true,
  },
  {
    id: "moment-07",
    text: "",
    isOptionalSlot: true,
  },
];

export const LOVE_LETTER_CONTENT: LoveLetterContent = {
  ctaLabel: "OPEN A LETTER FROM BHANU",
  closeLabel: "Close letter",
  envelopeLabel: "A Sealed Note · For Akhila",
  salutation: "Dear Akhila,",
  paragraphs: [
    "There are so many things I wish I could express perfectly, but sometimes even the right words feel too small.",
    "I want you to know that you matter to me. I appreciate the place you hold in my life, the memories we have created, and the possibility of all the beautiful moments still ahead of us.",
    "I don't expect every day to be perfect. I believe what matters is how we understand each other, respect each other, and continue to grow.",
    "Thank you for being Akhila.",
  ],
  signOff: "With love,",
  signature: "Bhanu.",
};
