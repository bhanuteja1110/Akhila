export type GalleryLayoutStyle = "editorial" | "polaroid" | "wide";

export interface ChapterMeta {
  id: string;
  numeral: string;
  label: string;
  theme: "dark" | "ivory";
}

export interface GalleryMemory {
  id: string;
  slotNumber: string;
  src: string;
  targetPath: string;
  alt: string;
  caption: string;
  date?: string;
  note?: string;
  layout: GalleryLayoutStyle;
  aspectRatio: string;
  aspectClass: string;
  objectPositionClass?: string;
}

export interface LoveMoment {
  id: string;
  text: string;
}

export interface LoveLetterContent {
  ctaLabel: string;
  closeLabel: string;
  envelopeLabel: string;
  salutation: string;
  paragraphs: string[];
  signOff: string;
  signature: string;
}
