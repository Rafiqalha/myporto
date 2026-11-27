# AI agent guidelines for this portfolio

Next.js 16 (App Router) personal site for Rafiq Alhariri: portfolio, an optional blog, and Markdown routes for agents.

**Stack**: TypeScript, React 19, Tailwind CSS v4, shadcn/ui (Base UI), Motion, MDX, Vitest, pnpm, Vercel

## Project structure

| Directory                                 | Purpose                                                                                                |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `src/app/`                                | App Router pages, layouts, OG image, vCard, sitemap, and `(llms)` Markdown routes                      |
| `src/components/`                         | Shared UI: header, footer, ⌘K command menu, mark and logotype                                          |
| `src/features/portfolio/`                 | Home page sections (`components/`) and their typed data (`data/`, `types/`)                            |
| `src/features/doc/`, `src/features/blog/` | MDX loading and blog UI. Posts live in `src/features/doc/content/blog/`                                |
| `src/registry/`                           | A few reusable primitives kept from the original template (copy button, text swap, contribution graph) |
| `src/config/site.ts`                      | Site URL, nav, source repo, UTM params, template credit                                                |

## Content

All home page content is data in `src/features/portfolio/data/`. Edit data, not components, to change what the page says. `numbers.ts` is derived from the other data files.

The hero drawing lives in `src/features/portfolio/components/blueprint-rocket.tsx`; each stage's callout links to a section id (`#hello`, `#stack`, `#experience`, `#projects`, `#now`). Keep those ids in sync with the panels.

## Coding guidelines

- TypeScript strict mode; explicit types when necessary
- kebab-case file naming
- Descriptive names; comments only for "why", not "what"
- No emojis in code, comments, or commit messages
- Tailwind CSS v4 syntax; support dark and light modes
- Headings in sentence case
- Never state a fact about the owner that is not in the data files or confirmed by him

## Commands

```bash
pnpm dev            # Dev server at http://localhost:3000
pnpm build          # Production build
pnpm test:run       # Vitest (single run)
pnpm lint           # ESLint
pnpm format:write   # Prettier (sorts imports and Tailwind classes)
pnpm check-types    # Type checking (after one build, for generated route types)
```

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
