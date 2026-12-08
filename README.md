# AKHILA — A World Made of Us

A private, cinema-paced digital storytelling monograph created by **Bhanu** for **Akhila** — built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

---

## 1. Running Locally

### Prerequisites
- Node.js `v20+` (tested on `v22.12.0`)
- npm `v10+`

### Start the Development Server
```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quality Checks & Production Build
```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

---

## 2. Adding Your Real Photographs & Ambient Music

Every photographic frame displays an intentional, art-directed archival placeholder with its target file path until you place your real photograph in `public/images/`. Once added, the image renders automatically with zero code changes.

### Photographs (`public/images/`)
Drop your images into `public/images/` using these exact filenames:

| File Path | Used In | Recommended Aspect |
| :--- | :--- | :--- |
| `public/images/couple-hero.jpg` | Chapter 01 — The Opening (full-bleed Ken Burns backdrop) | Landscape (`16:9` or `3:2`) |
| `public/images/memory-01.jpg` | Chapter 03 — Plate 01 (Wide editorial frame) | `16:10` |
| `public/images/memory-02.jpg` | Chapter 03 — Plate 02 (Polaroid print) | `4:5` |
| `public/images/memory-03.jpg` | Chapter 03 — Plate 03 (Editorial portrait) | `4:5` |
| `public/images/memory-04.jpg` | Chapter 03 — Plate 04 (Wide editorial frame) | `16:10` |
| `public/images/memory-05.jpg` | Chapter 03 — Plate 05 (Polaroid print) | `4:5` |
| `public/images/memory-06.jpg` | Chapter 03 — Plate 06 (Editorial portrait) | `4:5` |
| `public/images/memory-07.jpg` | Chapter 03 — Plate 07 (Wide editorial frame) | `16:10` |
| `public/images/memory-08.jpg` | Chapter 03 — Plate 08 (Wide editorial frame) | `16:10` |
| `public/images/memory-09.jpg` | Chapter 03 — Plate 09 (Polaroid print) | `4:5` |
| `public/images/memory-10.jpg` | Chapter 03 — Plate 10 (Wide closing plate) | `16:10` |
| `public/images/final-photo.jpg` | Chapter 06 — Closing Climax backdrop | Landscape (`16:9` or `3:2`) |

> **Tip:** Refresh the page after placing files while running `npm run dev`. To add even more gallery plates beyond `memory-10.jpg`, add new image files to `public/images/` and append entries to `GALLERY_MEMORIES` in `data/memories.ts`.

### Optional Background Music (`public/audio/`)
Drop a local MP3 file at:

```text
public/audio/background-music.mp3
```

- Music **never auto-plays**; it starts only when the visitor clicks the bottom-right sound pill.
- If the file is not present yet, the player handles it gracefully with a subtle reminder pill and zero console errors.

---

## 3. Customizing Copy, Captions, Milestones & "110"

All story content is centralized in the `data/` folder so you never have to touch layout code to update words or memories:

| File | What You Can Edit |
| :--- | :--- |
| `data/story.ts` | Opening dedication lines, relationship date (`12 OCTOBER 2025`), Chapter 02 letter prose, and Chapter 06 closing lines. |
| `data/memories.ts` | **Gallery (`GALLERY_MEMORIES`)**: captions, optional `date`, optional `note` (shown in the lightbox), and layout style (`"wide"` \| `"editorial"` \| `"polaroid"`).<br>**Timeline (`TIMELINE_ENTRIES`)**: add a personal note for `OCTOBER 12, 2025`, fill in the `[Add Date]` / `[Add Memory Title]` placeholder milestones (set `isConfirmed: true` and `isPlaceholderDescription: false` once filled), or attach an optional `imageSrc` / `imageTargetPath`.<br>**"110" Artifact (`SPECIAL_MEMORY_110`)**: replace `note` with the real personal meaning of `110` and set `isPlaceholderNote: false`. |
| `data/messages.ts` | **Chapter 05 Moments (`LOVE_MOMENTS`)**: edit the 5 numbered statements or populate optional slots `moment-06` and `moment-07` (they appear automatically once `text` is non-empty).<br>**Sealed Love Letter (`LOVE_LETTER_CONTENT`)**: edit salutation, paragraphs, sign-off, and signature. |

---

## 4. Deploying to Vercel

This project has **zero backend dependencies** (no database, auth, or paid APIs) and deploys directly to Vercel in minutes:

1. Add your chosen photographs to `public/images/`, optional audio to `public/audio/background-music.mp3`, and finish any personal edits in `data/`.
2. Initialize a private Git repository and push to GitHub, GitLab, or Bitbucket:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Akhila — A World Made of Us"
   ```
3. Go to [vercel.com](https://vercel.com) and click **Add New → Project**.
4. Import your repository. Vercel automatically detects **Next.js** (build command: `npm run build`, output: default).
5. Click **Deploy**. Your private site will be live with HTTPS and automatic updates whenever you push changes.
