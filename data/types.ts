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
  isPlaceholderCaption?: boolean;
  date?: string;
  note?: string;
  layout: GalleryLayoutStyle;
  aspectRatio: string;
  aspectClass: string;
  objectPositionClass?: string;
}

export interface TimelineEntry {
  id: string;
  date: string;
  title: string;
  description: string;
  isConfirmed: boolean;
  isPlaceholderDescription?: boolean;
  imageSrc?: string;
  imageTargetPath?: string;
  imageAlt?: string;
}

export interface SpecialArtifact {
  reference: string;
  kicker: string;
  note: string;
  isPlaceholderNote: boolean;
  editHint: string;
}

export interface LoveMoment {
  id: string;
  text: string;
  isOptionalSlot?: boolean;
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
