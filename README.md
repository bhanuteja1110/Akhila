# AKHILA — A World Made of Us

A private, cinema-paced digital storytelling monograph created by **Bhanu** for **Akhila** — built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

---

## 1. Story Structure

- **Chapter 01 — The Opening**: Full-bleed hero portrait with slow Ken Burns motion and choreographed typography.
- **Chapter 02 — The Beginning of Us**: Quiet opening dedication letter.
- **Chapter 03 — Our Little Universe**: Curated asymmetrical archival photo gallery with full-screen lightbox (keyboard & swipe support).
- **Chapter 04 — Things I May Not Say Enough**: Numbered editorial notes and an interactive wax-sealed love letter.
- **Chapter 05 — My Favourite Part**: Atmospheric closing scene with replay option.

---

## 2. Running Locally

### Prerequisites
- Node.js `v20+`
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

## 3. Deploying to Vercel

This project has **zero backend dependencies** (no database, auth, or external APIs) and is ready to deploy directly to Vercel:

1. Push the repository to GitHub, GitLab, or Bitbucket (or run `npx vercel --prod` directly from this folder).
2. In [vercel.com](https://vercel.com), click **Add New → Project** and import the repository.
3. Vercel automatically detects **Next.js** (`npm run build`). Click **Deploy**.
