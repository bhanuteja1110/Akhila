import fs from "fs";
import path from "path";
import { CHAPTER_01_OPENING, CHAPTER_06_FINALE } from "@/data/story";
import { GALLERY_MEMORIES, TIMELINE_ENTRIES } from "@/data/memories";
import { StoryExperience } from "@/components/StoryExperience";

function checkPublicAsset(publicRelativePath: string): boolean {
  const normalized = publicRelativePath.replace(/^\/+/, "");
  const fullPath = path.join(process.cwd(), "public", normalized);
  return fs.existsSync(fullPath);
}

export default function HomePage() {
  const assetPaths = new Set<string>([
    CHAPTER_01_OPENING.heroImage.src,
    CHAPTER_06_FINALE.finalImage.src,
    ...GALLERY_MEMORIES.map((item) => item.src),
    ...TIMELINE_ENTRIES.map((item) => item.imageSrc).filter(
      (src): src is string => Boolean(src)
    ),
  ]);

  const availableAssets: Record<string, boolean> = {};
  for (const assetPath of assetPaths) {
    availableAssets[assetPath] = checkPublicAsset(assetPath);
  }

  const audioAvailable = checkPublicAsset("/audio/background-music.mp3");

  return (
    <StoryExperience
      availableAssets={availableAssets}
      audioAvailable={audioAvailable}
    />
  );
}
