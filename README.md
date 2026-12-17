# Eric Eisaman

A modern, bento-style personal portfolio for Eric Eisaman, built with **[Astro](https://astro.build)**. Eric teaches Engineering, Honors Physics, STEM Electronics and Robotics, and Computer Game Development, and works as a consulting software engineer.

**Live:** [ericeisaman.github.io/sirfizx-graphics](https://ericeisaman.github.io/sirfizx-graphics/)

---

## Features

- **Bento-grid layout**: sleek, minimal, single-page-first design
- **Graphics Works**: games, sprites, simulations, robotics, physics, and procedural audio tiles
- **Switchable UI themes**: glass, sharp, neon, and paper styles with color variants
- **Fully responsive**
- **Blog** with Markdown content, reading-time estimates, and an RSS feed
- **Guestbook** backed by GitHub Issues, with no database or server runtime
- **Earth** page with an interactive globe and highlighted country map
- **Playground** with Canvas, SVG, GSAP, Motion, avatar spritesheet, and dither experiments
- Subtle **UI sound effects** with a toggle
- **Performance and SEO** with sitemap, robots.txt, and Open Graph tags
- **Static deploy** on GitHub Pages

## Tech Stack

| Area       | Tools                                                                                                                             |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Framework  | [Astro](https://astro.build) (static output) |
| Styling    | [UnoCSS](https://unocss.dev/)                                                                                                     |
| UI islands | [SolidJS](https://www.solidjs.com/), [Svelte](https://svelte.dev/)                                                                |
| Animation  | [Motion](https://motion.dev/), [GSAP](https://gsap.com/), [Lenis](https://lenis.darkroom.engineering/) |
| Dataviz    | [D3](https://d3js.org/) (globe)                                                                                                   |
| Hosting    | [GitHub Pages](https://pages.github.com/) |

## Prerequisites

- **Node.js** `24.13.0` (see [`.nvmrc`](.nvmrc), then run `nvm use`)
- **[pnpm](https://pnpm.io/)** (this repo uses `pnpm@10`)

## Getting Started

```bash
# 1. Clone
git clone https://github.com/EricEisaman/sirfizx-graphics
cd sirfizx-graphics

# 2. Install dependencies
pnpm install

# 3. Start the dev server (http://localhost:4321)
pnpm dev
```

## Make It Yours

Run the interactive setup to personalize the site:

```bash
pnpm site-setup
```

This walks you through your name, links, email, location/timezone and more, updating `src/site-config.ts` and writing `SITE_URL` to `.env`. Restart the dev server afterwards.

A few things the script **doesn't** cover:

- Swap the avatar sprite sheets in `public` and the graphics tiles in `src/assets/graphics` with your own.

## Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `pnpm dev`        | Start the dev server                 |
| `pnpm build`      | Production build                     |
| `pnpm preview`    | Preview the production build locally |
| `pnpm serve:dist` | Serve `dist` on port 4322            |
| `pnpm check`      | Type-check with `astro check`        |
| `pnpm eslint`     | Lint `src`                           |
| `pnpm format`     | Format with Prettier                 |
| `pnpm site-setup` | Interactive personalization          |

## Guestbook

The guestbook is static. Its buttons open GitHub Issues for this repo, so signing and reading messages need no database, API route, or environment variables.

## Deploy on GitHub Pages

Pushing to `master` runs the GitHub Actions workflow, builds the static site with pnpm, and publishes `dist` to GitHub Pages.

The default site URL is `https://ericeisaman.github.io/sirfizx-graphics/`. To build for another URL, set `SITE_URL` to the full site URL including any project path. The config calculates the origin and base path from that value.

## License

Released under the [MIT License](LICENSE).

## Author

**Eric Eisaman**: [github.com/EricEisaman](https://github.com/EricEisaman) · [linkedin.com/in/eisaman](https://www.linkedin.com/in/eisaman/)
