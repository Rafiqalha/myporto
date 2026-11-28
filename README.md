<h1 align="center">Rafiq Alhariri</h1>

<p align="center"><code>Software engineer</code> &nbsp;·&nbsp; <em>Malang, Indonesia</em></p>

<p align="center">
  <a href="https://rafiqalha.vercel.app"><strong>Visit my portfolio</strong></a> &nbsp;·&nbsp;
  <a href="https://rafiqalha.vercel.app/#projects">Projects</a> &nbsp;·&nbsp;
  <a href="https://rafiqalha.vercel.app/#publications">Publications</a> &nbsp;·&nbsp;
  <a href="https://rafiqalha.vercel.app/vcard">Save my contact</a>
</p>

<a href="https://rafiqalha.vercel.app">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/readme/blueprint-dark.webp">
    <img src="./docs/readme/blueprint-light.webp" width="100%" alt="My portfolio opens with a portrait and a rocket blueprint. Five labeled parts link to sections of the site.">
  </picture>
</a>

I’m building **Canonicare** with a hospital sterilization team. We started by mapping how staff lend and return surgical instruments. Their interim log is now in daily use, and I’m building the mobile loan workflow around what we learned.

The rocket above is the site’s navigation. On the live page, scroll to pull its stages apart. Choose the payload to explore my projects or the nose cone to see what I’m working on now.

## Two projects up close

<table>
  <thead>
    <tr>
      <th width="50%" align="left"><a href="https://rafiqalha.vercel.app/#now">Canonicare</a></th>
      <th width="50%" align="left"><a href="https://rafiqalha.vercel.app/#projects">AgriSense</a></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td valign="top">Follow an instrument from loan to return. The project log shows what the hospital team is piloting and where camera-based identification fits next.</td>
      <td valign="top">Farmers can send a photo through WhatsApp. I worked on the Rust backend and AI integration that bring image analysis into that conversation.</td>
    </tr>
    <tr>
      <td valign="top"><a href="./docs/readme/now-mobile.webp"><img src="./docs/readme/now-mobile.webp" width="100%" alt="Canonicare on mobile in light mode, with the hospital pilot complete, the loan workflow in progress, and vision tracking next."></a></td>
      <td valign="top"><a href="./docs/readme/projects-mobile.webp"><img src="./docs/readme/projects-mobile.webp" width="100%" alt="The mobile project list in dark mode, with AgriSense expanded to show my role, the WhatsApp workflow, and the Rust stack."></a></td>
    </tr>
  </tbody>
</table>

## How the site works

- **The drawing is interactive SVG.** Motion traces the rocket on load and separates its stages as you scroll. Each callout is an anchor, so a chapter can also be shared as a direct link. [Rocket component](./src/features/portfolio/components/blueprint-rocket.tsx)
- **The portfolio has two editions.** Next.js renders the visual site and a Markdown version from the same portfolio data. Try reading the projects as plain text, or use the index to find a particular section. [Projects in Markdown](https://rafiqalha.vercel.app/projects.md) · [Agent index](https://rafiqalha.vercel.app/llms.txt)
- **The interface borrows from a drafting sheet.** Geist Sans carries the prose, Geist Mono labels the dimensions, and handwritten notes sit outside the drawing. Press <kbd>Ctrl</kbd> + <kbd>K</kbd> or <kbd>⌘</kbd> + <kbd>K</kbd> to open the command menu.

## Run it locally

The site uses Next.js 16, React 19, TypeScript, Tailwind CSS v4, and shadcn/ui on Base UI. Vercel serves the production build. Use Node.js 24.16.0 and pnpm 12.4.2 to match the repository.

```sh
pnpm install
cp .env.example .env.local
pnpm dev
```

Open [localhost:3000](http://localhost:3000). To update a project, edit its entry in the portfolio data. The development guide covers the other sections, the optional MDX blog, tests, and production configuration. [Project entries](./src/features/portfolio/data/projects.tsx) · [Development guide](./DEVELOPMENT.md)

## Credits and license

Based on Chánh Đại’s personal site template, released under the MIT License. Technology icons are from Simple Icons (CC0 1.0). [Original template](https://github.com/ncdai/chanhdai.com) · [Simple Icons](https://simpleicons.org)

The code is available under the [MIT License](./LICENSE). Rafiq Alhariri Andriansyah holds the copyright to the portfolio text, photos, and the R mark.
