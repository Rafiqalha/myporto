<a href="https://rafiqalha.vercel.app">
  <img src="./docs/readme/cover.webp" width="100%" alt="Rafiq Alhariri — Software engineer in Malang, Indonesia. Open portfolio.">
</a>

<p align="center">
  <strong><a href="https://rafiqalha.vercel.app">Live site</a></strong> &nbsp;&middot;&nbsp;
  <a href="https://rafiqalha.vercel.app/#now">Now building</a> &nbsp;&middot;&nbsp;
  <a href="https://rafiqalha.vercel.app/#projects">Projects</a> &nbsp;&middot;&nbsp;
  <a href="https://rafiqalha.vercel.app/#experience">Experience</a> &nbsp;&middot;&nbsp;
  <a href="https://rafiqalha.vercel.app/#publications">Publications</a> &nbsp;&middot;&nbsp;
  <a href="https://rafiqalha.vercel.app/vcard">vCard</a> &nbsp;&middot;&nbsp;
  <a href="https://rafiqalha.vercel.app/llms.txt">llms.txt</a>
</p>

> **Rafiq Alhariri** is a software engineer in Malang, Indonesia building [Canonicare](https://canonicare.com) — physical-AI traceability for hospital operations — alongside backend, mobile, and AI systems across Rust, Go, TypeScript, and Python.

Informatics Engineering student at UIN Maulana Malik Ibrahim Malang (class of 2024), Chair of Data Science Enthusiast UIN Malang, Lab Assistant for Algorithms & Programming, Microsoft & Google Student Ambassador, 1st place at the WrecK-IT 7.0 National Hackathon (2026), and author of three papers in the _Maliki Interdisciplinary Journal_.

---

## Blueprint navigation

<a href="https://rafiqalha.vercel.app">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/readme/blueprint-dark.webp">
    <img src="./docs/readme/blueprint-light.webp" width="100%" alt="Portfolio hero showing a grayscale portrait and an interactive rocket blueprint (DWG RAA-001) with five section callouts in light and dark mode.">
  </picture>
</a>

The header drawing (`DWG RAA-001` · `PART R-01`) is an interactive SVG launch vehicle drawn on a `640×300` sheet with `vector-effect: non-scaling-stroke`. On load, [Motion](https://motion.dev) plots its centerlines like a technical pen; on scroll, the five stages separate into an exploded view along the axis ([`blueprint-rocket.tsx`](./src/features/portfolio/components/blueprint-rocket.tsx)).

| Stage | Part      | Destination  | Target                                                     |
| :---- | :-------- | :----------- | :--------------------------------------------------------- |
| `01`  | Engine    | Origin story | [`/#hello`](https://rafiqalha.vercel.app/#hello)           |
| `02`  | Fuel tank | Stack        | [`/#stack`](https://rafiqalha.vercel.app/#stack)           |
| `03`  | Avionics  | Experience   | [`/#experience`](https://rafiqalha.vercel.app/#experience) |
| `04`  | Payload   | Projects     | [`/#projects`](https://rafiqalha.vercel.app/#projects)     |
| `05`  | Nose cone | Now building | [`/#now`](https://rafiqalha.vercel.app/#now)               |

---

## Selected work

<p align="center">
  <a href="https://rafiqalha.vercel.app/#now"><img src="./docs/readme/canonicare.webp" width="49%" alt="Canonicare — physical-AI traceability for hospital surgical instrument sterilization (CSSD)."></a>
  <a href="https://rafiqalha.vercel.app/#projects"><img src="./docs/readme/agrisense.webp" width="49%" alt="AgriSense — digital farming assistant on WhatsApp powered by Rust, Axum, and NATS."></a>
</p>

<p align="center">
  <sub>
    Left: <strong>Canonicare</strong> live build pipeline (<a href="./docs/readme/now-mobile.webp">mobile view</a>) &nbsp;&middot;&nbsp;
    Right: <strong>AgriSense</strong> deploy log card (<a href="./docs/readme/projects-mobile.webp">mobile view</a>)
  </sub>
</p>

### Now building — [Canonicare](https://canonicare.com)

Tracking surgical instruments through the hospital sterilization loop (CSSD) with a phone camera, computer vision, and an AI agent built as an action harness rather than a summary wrapper.

| `01` Customer discovery                                    | `02` Pilot running                                 | `03` Loan flow                                              | `04` Vision tracking                                 |
| :--------------------------------------------------------- | :------------------------------------------------- | :---------------------------------------------------------- | :--------------------------------------------------- |
| **Done**                                                   | **Done**                                           | **In progress**                                             | **Next**                                             |
| Interviews with a hospital CSSD team to map the loan loop. | Interim loan and return log in daily use by staff. | Mobile app paired with a semi-autonomous agentic dashboard. | Instrument set identification from the phone camera. |

### Deploy log

| Project                                  | Status      | Summary                                                                           | Core stack                                                |
| :--------------------------------------- | :---------- | :-------------------------------------------------------------------------------- | :-------------------------------------------------------- |
| [**Canonicare**](https://canonicare.com) | `Building`  | Physical-AI traceability for hospital CSSD operations                             | `Computer Vision` `Agentic AI` `LLM` `Mobile` `Dashboard` |
| [**Tuturloka**](https://tuturloka.com)   | `Building`  | Digital innovation entry for BUDAYA GO! 2026 (Jakarta Showcase)                   | `Digital Innovation` `Culture` `Pitch`                    |
| **AgriSense**                            | `Prototype` | Event-driven WhatsApp farming assistant with conversational AI and image analysis | `Rust` `Axum` `PostgreSQL` `Redis` `NATS`                 |
| [**ATSAR**](https://atsarai.com)         | `Prototype` | Reference search with source tracking and content validation over MCP             | `Next.js` `TypeScript` `PostgreSQL` `MCP`                 |
| **Scout OS**                             | `Prototype` | Auth, learning services, and gamified progression for Scout members               | `Go` `Gin` `Flutter` `PostgreSQL`                         |
| **MBGBrain**                             | `Prototype` | Criteria-based supplier matching and exploratory nutrition RAG assistant          | `Laravel` `Vue` `FastAPI` `RAG`                           |
| **Nexus**                                | `Prototype` | Native C++ SDK and Android camera quality checks for identity verification        | `C++20` `Kotlin` `JNI` `CameraX`                          |
| **Central Melon**                        | `Prototype` | Leaf-image plant health classifier served to a mobile client                      | `Python` `FastAPI` `Flutter` `TensorFlow` `MobileNetV2`   |

---

## Architecture & craft

This site treats the browser viewport like an engineering drawing sheet while keeping a single typed source of truth for both human visitors and AI agents.

- **Drafting-sheet design system** — A `768px` frame with hairline borders (`--line`), diagonal striped dividers, and live-measured CAD dimension callouts ([`dimension.tsx`](./src/components/dimension.tsx)). `Geist Sans`, `Geist Mono` (`ss01`, `zero`), `Geist Serif`, and `Caveat` margin notes sit on a zinc monochrome palette where color appears strictly for status (`Ready`, `Building`, `Prototype`).
- **Kinetic identity & plotter signature** — A 5×8 pixel-grid mark and diagonal-hatched interactive logotype ([`site-mark.tsx`](./src/components/site-mark.tsx), [`site-footer-brand.tsx`](./src/components/site-footer-brand.tsx)), closed by a hand-traced 19-stroke signature timed by pen speed and nib flight ([`site-signature.tsx`](./src/components/site-signature.tsx)) inside a CAD title-block footer ([`site-footer-cad.tsx`](./src/components/site-footer-cad.tsx)).
- **Dual human + agent edition** — The data modules in `src/features/portfolio/data/` render both the App Router UI and static plain-Markdown routes. Requests sending `Accept: text/markdown` or `.md` paths rewrite via [`next.config.ts`](./next.config.ts) without duplicating content.
- **Command menu, vCard & dynamic OG** — Built-in <kbd>⌘</kbd> <kbd>K</kbd> / <kbd>Ctrl</kbd> <kbd>K</kbd> / <kbd>/</kbd> command palette ([`command-menu.tsx`](./src/components/command-menu.tsx)), static vCard endpoint with Sharp-encoded portrait ([`vcard/route.ts`](./src/app/vcard/route.ts)), dynamic Geist Open Graph cards ([`og/simple/route.tsx`](./src/app/og/simple/route.tsx)), JSON-LD entity graph, and optional MDX blog with RSS.

<details>
<summary>Machine-readable routes &amp; repository map</summary>

### Agent & metadata endpoints

| Endpoint                                                                                                                                                                                                                                                              | Output                                               | Source                                                                     |
| :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------- | :------------------------------------------------------------------------- |
| [`/llms.txt`](https://rafiqalha.vercel.app/llms.txt) · `/index.md`                                                                                                                                                                                                    | Agent index of all portfolio sections and posts      | [`src/app/(llms)/llms.txt/route.ts`](<./src/app/(llms)/llms.txt/route.ts>) |
| [`/about.md`](https://rafiqalha.vercel.app/about.md) · [`/now.md`](https://rafiqalha.vercel.app/now.md) · [`/projects.md`](https://rafiqalha.vercel.app/projects.md)                                                                                                  | Bio, stack, live Canonicare pipeline, and deploy log | [`src/app/(llms)/`](<./src/app/(llms)/>)                                   |
| [`/experience.md`](https://rafiqalha.vercel.app/experience.md) · [`/education.md`](https://rafiqalha.vercel.app/education.md) · [`/recognition.md`](https://rafiqalha.vercel.app/recognition.md) · [`/publications.md`](https://rafiqalha.vercel.app/publications.md) | Roles, degrees, awards, and journal papers           | [`src/app/(llms)/`](<./src/app/(llms)/>)                                   |
| [`/vcard`](https://rafiqalha.vercel.app/vcard)                                                                                                                                                                                                                        | Downloadable `.vcf` contact card                     | [`src/app/vcard/route.ts`](./src/app/vcard/route.ts)                       |
| `/og/simple`                                                                                                                                                                                                                                                          | Dynamic `1200×630` Open Graph image                  | [`src/app/og/simple/route.tsx`](./src/app/og/simple/route.tsx)             |

### Directory layout

```text
src/
├── app/                   # App Router pages, (llms) Markdown routes, RSS, vCard, OG, sitemap
├── components/            # Shared UI, CAD header/footer, command menu, mark, signature, dimensions
├── features/
│   ├── portfolio/         # Home page sections (components/), typed data (data/), and types/
│   ├── doc/               # MDX loader and blog posts (src/features/doc/content/blog/)
│   └── blog/              # Blog index and article views
├── registry/              # Reusable primitives kept from the original template
└── config/                # Site URL, navigation, JSON-LD identity, and template credit
```

</details>

---

## Stack & local setup

| Layer                    | Technologies                                                                                                                                                                              |
| :----------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Framework & language** | [Next.js 16](https://nextjs.org) (App Router, typed routes), [React 19](https://react.dev), [TypeScript 6](https://www.typescriptlang.org)                                                |
| **Styling & motion**     | [Tailwind CSS v4](https://tailwindcss.com), [shadcn/ui](https://ui.shadcn.com) on [Base UI](https://base-ui.com), [Motion](https://motion.dev), [Geist](https://vercel.com/font) + Caveat |
| **Content & media**      | `next-mdx-remote`, `fumadocs-core`, `shiki`, `sharp`, `vcard-creator`, `cmdk`                                                                                                             |
| **Quality & hosting**    | [Vitest](https://vitest.dev), ESLint 9, Prettier 3, pnpm 12, Node.js 24, [Vercel](https://vercel.com)                                                                                     |

Requires Node.js `24.16.0` (see [`.nvmrc`](./.nvmrc)) and `pnpm >= 9` (`pnpm@12.4.2`).

```bash
git clone https://github.com/Rafiqalha/myporto.git
cd myporto
pnpm install
cp .env.example .env.local   # PowerShell: copy .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). See [DEVELOPMENT.md](./DEVELOPMENT.md) for environment variables, content editing (`src/features/portfolio/data/`), MDX blog authoring, test scripts, and Vercel deployment.

---

## Attribution & license

Built on [chanhdai.com](https://github.com/ncdai/chanhdai.com) by [Chánh Đại](https://github.com/ncdai), used under the MIT License (the original author's name, logo, and likeness are not part of this site). Technology icons are from [Simple Icons](https://simpleicons.org) (CC0 1.0).

Source code is [MIT licensed](./LICENSE). Portfolio prose, photography, and the `R` mark belong to Rafiq Alhariri Andriansyah.

<p align="center">
  <a href="https://rafiqalha.vercel.app">Portfolio</a> &nbsp;&middot;&nbsp;
  <a href="https://github.com/Rafiqalha">GitHub</a> &nbsp;&middot;&nbsp;
  <a href="https://www.linkedin.com/in/rafiq-alhariri-andriansyah-7b40a0317/">LinkedIn</a> &nbsp;&middot;&nbsp;
  <a href="https://rafiqalha.vercel.app/vcard">vCard</a>
</p>
