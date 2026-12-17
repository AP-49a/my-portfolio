# Ankan Paul — Personal Portfolio

Personal portfolio website for **Ankan Paul** — Information Technology undergraduate, software developer, graphic designer, and creative technology enthusiast based in Kolkata, India.

**Core identity:** Developer. Designer. Builder.

---

## Tech Stack

- **React 19** + **TypeScript**
- **Vite**
- **Tailwind CSS**
- **Framer Motion**
- **Lucide React**
- **Lenis** smooth scrolling
- **pnpm**

---

## Development

```bash
pnpm install
pnpm dev
```

### Build & Validation

```bash
pnpm build
pnpm lint
pnpm preview
```

---

## Centralized Content Configuration

All portfolio data lives in structured TypeScript files under `src/data/`:

- `src/data/personal.ts` — Name, tagline, bio paragraphs, portrait toggle, availability indicator (`enabled: false` by default), GitHub/LinkedIn/Email/Résumé URLs.
- `src/data/projects.ts` — Centralized `projectLinksConfig` and project definitions for **Eduvia**, **Tavernum**, **MIMIR**, and **ORCA**, plus marquee tiles.
- `src/data/skills.ts` — Technical capabilities (`WHAT I DO.`) and currently exploring topics (`ALWAYS BUILDING.`).
- `src/data/designs.ts` — Design showcase entries and category filters (`BEYOND CODE.`).
- `src/data/experience.ts` — Experience and leadership entries (`BEYOND THE CLASSROOM.`).
- `src/data/achievements.ts` — Education details and achievements (`THE JOURNEY.`).

---

## Placeholder Assets & Required File Paths

Replace the generated WebP placeholders (or add missing assets) at the following exact paths under `public/`:

### 1. Hero Portrait
- `public/images/profile/hero-portrait.webp`
  - Transparent-background WebP portrait.
  - After placing the file, set `portrait.available: true` in `src/data/personal.ts`.

### 2. Project Screenshots

**Eduvia**
- `public/images/projects/eduvia/dashboard.webp`
- `public/images/projects/eduvia/courses.webp`
- `public/images/projects/eduvia/landing.webp`

**Tavernum**
- `public/images/projects/tavernum/dashboard.webp`
- `public/images/projects/tavernum/team.webp`
- `public/images/projects/tavernum/overview.webp`

**MIMIR**
- `public/images/projects/mimir/vault.webp`
- `public/images/projects/mimir/generator.webp`
- `public/images/projects/mimir/overview.webp`

**ORCA**
- `public/images/projects/orca/browser.webp`
- `public/images/projects/orca/bookmarks.webp`
- `public/images/projects/orca/overview.webp`

### 3. Design Showcase Assets
- `public/images/designs/ignitex-creative.webp`
- `public/images/designs/ignitex-banner.webp`
- `public/images/designs/ignitex-certificate.webp`
- `public/images/designs/iei-poster.webp`
- `public/images/designs/iei-timeline.webp`
- `public/images/designs/iei-spotlight.webp`
- `public/images/designs/personal-portfolio-posters.webp`
- `public/images/designs/personal-poster-legacy.webp`
- `public/images/designs/personal-poster-dhoni.webp`
- `public/images/designs/alphabeta-academy-posters.webp`
- `public/images/designs/alphabeta-invigilator.webp`

### 4. Optional Assets & Metadata
- `public/images/og-preview.webp` — Social sharing preview image (1200×630).
- `public/images/certificates/` — Optional certificate images linked from `src/data/achievements.ts`.
- `public/resume/ankan-paul-resume.pdf` — Optional résumé PDF (set `links.resume` in `src/data/personal.ts`).

---

## Deployment

Compatible out of the box with **Vercel** (`vercel.json` SPA rewrites) and **Cloudflare Pages** (`public/_redirects` SPA fallback):

- Build command: `pnpm build`
- Output directory: `dist`
