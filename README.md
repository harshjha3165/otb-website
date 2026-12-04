# Out of the Box (OTB)

Marketing website for **Out of the Box** — a strategic brand-experience and
cultural-marketing company. Frontend only: no backend, no CMS, no database.

## Getting started

```bash
npm install
npm run fonts   # downloads General Sans from Fontshare
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Does |
|---|---|
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Production build (also type-checks and lints) |
| `npm run start` | Serve the production build (`npm run build` first) |
| `npm run typecheck` | `tsc --noEmit`, no build |
| `npm run lint` | ESLint via `next lint` |
| `npm run deploy:preview` | Build a static copy and publish it to GitHub Pages |

## Stack

Next.js 14 (App Router) · TypeScript (`strict`) · Tailwind CSS 3 · Framer
Motion · Lenis (smooth scroll) · self-hosted fonts via `next/font/local`.

## Structure

```
app/            Routes — one folder per page, plus layout.tsx, sitemap.ts, robots.ts
components/
  layout/       Nav, MobileMenu, Footer, Container, Section
  motion/       Reveal, TextReveal, ImageReveal, Parallax, Magnetic, Counter,
                SmoothScroll, MotionProvider — the only place framer-motion is imported
  ui/           Button, Card, Divider, Eyebrow, PageHeader, Marquee
  sections/     Page sections (Hero, ServicesOverview, ProcessTimeline, ...)
  icons/        Hand-drawn line-style SVG icons, no icon library
content/        Typed content (services.ts, approach.ts, brands.ts, experiences.ts, site.ts)
lib/            fonts.ts, motion.ts (animation tokens), utils.ts (cn), metadata.ts
public/
  fonts/        Self-hosted General Sans + Bodoni Moda (woff2), with license files
  images/photos/  Photography from the company deck
```

Content is separated from markup on purpose: sections take typed props from
`content/`, so copy changes rarely touch component code.

## Review preview

`npm run deploy:preview` pushes the built site to the `gh-pages` branch. The
preview asks search engines not to index it. To publish it on a custom domain,
set the DNS record first, then run
`PAGES_DOMAIN=preview.otbhouse.in npm run deploy:preview`.

## Before launch

- Confirm permission to use the people shown in the three service photos.
- Connect the contact form; it does not send anything yet.

## Notes for future work

- Motion timing/easing constants live in `lib/motion.ts` — change once,
  applies everywhere.
- Tailwind's custom font-size tokens (`text-display-xl`, `text-body-l`, etc.)
  are registered with `tailwind-merge` in `lib/utils.ts`. If you add a new
  custom `text-*` size token to `tailwind.config.ts`, add it to that list too
  or `cn()` will silently drop it whenever a color class sits next to it.
- `ImageReveal` and `TextReveal` measure visibility on an unclipped wrapper
  and drive the animation via `animate`, not `whileInView`, directly on the
  clipped/transformed element — that combination doesn't reliably fire.
- Don't nest anything relying on `position: fixed` inside an element with
  `backdrop-blur`/`filter` — it changes the fixed element's containing block.
  (This is why `MobileMenu` renders as a sibling of `<header>`, not a child.)
