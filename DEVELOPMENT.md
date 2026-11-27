# Development

## Prerequisites

- Node.js 22 or newer (see `.nvmrc`)
- pnpm 9 or newer (`npm install -g pnpm`)
- Git

## Setup

```bash
pnpm install
cp .env.example .env.local   # on Windows PowerShell: copy .env.example .env.local
pnpm dev
```

Open http://localhost:3000.

## Scripts

| Command             | What it does                                                       |
| ------------------- | ------------------------------------------------------------------ |
| `pnpm dev`          | Start the dev server                                               |
| `pnpm build`        | Build for production                                               |
| `pnpm start`        | Serve the production build                                         |
| `pnpm lint`         | Lint with ESLint                                                   |
| `pnpm format:write` | Format with Prettier (also sorts imports and Tailwind classes)     |
| `pnpm check-types`  | Type-check (run `pnpm build` once first, it generates route types) |
| `pnpm test:run`     | Run the unit tests                                                 |

## Where the content lives

Everything on the home page comes from typed data files in `src/features/portfolio/data/`:

| File                | Section                                                        |
| ------------------- | -------------------------------------------------------------- |
| `user.ts`           | Name, taglines, bio, about, email, avatar, location            |
| `social-links.ts`   | GitHub, LinkedIn, and any other profiles                       |
| `now.ts`            | The "Now building" panel and its pipeline steps                |
| `projects.tsx`      | The deploy log. Set `status`, `link`, and `period` per project |
| `awards.tsx`        | Recognition. Add `referenceLink` to link a certificate         |
| `certifications.ts` | Certificates with a verification URL (merged into Recognition) |
| `experiences.tsx`   | Experience, grouped by organization                            |
| `education.ts`      | Education                                                      |
| `tech-stack.tsx`    | Stack badges (icons from Simple Icons)                         |
| `publications.ts`   | Publications. Add `link` once a paper has a DOI or page        |
| `numbers.ts`        | "By the numbers". Derived from the files above                 |

Images live in `public/images/`. The avatar has a color version (`avatar.webp`) and a grayscale version (`avatar-mono.webp`); the page shows grayscale and reveals color on hover.

## Blog

Add an `.mdx` file to `src/features/doc/content/blog/`:

```mdx
---
title: My first post
description: One sentence about it.
createdAt: 2026-12-01
updatedAt: 2026-12-01
---

Write here.
```

The Blog link appears in the nav, the command menu, and the home page as soon as the first post exists.

## Design system

- Layout: a 768px frame with hairline borders (`border-line`), striped separators (`stripe-divider`), and CAD-style dimension lines (`src/components/dimension.tsx`).
- Type: Geist Sans and Geist Mono. Margin notes use Caveat.
- Color: zinc monochrome. Status colors only: green Ready, amber Building, blue Prototype.
- Mark and logotype: `src/components/site-mark.tsx`, drawn on a 32-unit pixel grid.
- Signature: `src/components/site-signature.tsx`, hand-traced strokes in drawing order. A technical pen signs it when the footer scrolls into view, and again on click.
- Hero drawing: `src/features/portfolio/components/blueprint-rocket.tsx`. Stages, callouts, and links are defined at the top of the file.

## Deploy on Vercel

1. Push this folder to a GitHub repository (for example `Rafiqalha/myporto`).
2. Import it on https://vercel.com/new. The defaults work.
3. Add the environment variables from `.env.example`. `NEXT_PUBLIC_GITHUB_CONTRIBUTIONS_API_URL` is required at build time.
4. After the first deploy, set `NEXT_PUBLIC_APP_URL` to the final URL and redeploy.

If you rename the repository, update `SOURCE_CODE_GITHUB_REPO` in `src/config/site.ts`.
