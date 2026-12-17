# kevemito0.github.io

Personal Game Development & Design Portfolio of **Kerem Çakıllı** — Computer Engineering graduate (Bahçeşehir University) focused on game design and development with Unity, Godot, and Roblox.

**Live site:** https://kevemito0.github.io

The site will offer two experiences:

- **Explore Portfolio** — a traditional website: projects, education, skills, resume, and contact.
- **Play My Portfolio** — an interactive browser game (Godot or Unity), developed separately and embedded on `/play`.

## Tech stack

| Tool | Purpose |
| --- | --- |
| [Astro](https://astro.build) 7 | Static site generator (`output: 'static'`) |
| TypeScript 6 (strict) | Type safety; checked with `@astrojs/check` |
| Tailwind CSS 4 | Styling via the `@tailwindcss/vite` plugin |
| Astro Content Collections | Project entries written in Markdown |
| Space Grotesk + Inter (Fontsource, OFL-1.1) | Self-hosted fonts — no third-party font requests |
| GitHub Actions + GitHub Pages | Free build and hosting |

No backend, database, CMS, or paid service. No UI framework (React etc.) is installed.

## Local development

Requires Node.js **22.23.4 or newer** (Astro 7's minimum; CI uses Node 24).

```bash
npm install        # install dependencies (uses package-lock.json)
npm run dev        # dev server at http://localhost:4321
npm run check      # Astro + TypeScript diagnostics
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

## Deployment

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which:

1. Installs dependencies, runs `npm run check`, then `npm run build` (via the official [`withastro/action`](https://github.com/withastro/action)).
2. Uploads `dist/` and publishes it with `actions/deploy-pages`.

It can also be started manually from the repository's **Actions** tab (`workflow_dispatch`).

**One-time setup:** in the repository, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.

The production URL is set in `astro.config.mjs` (`site`). Because this is a user site (`<username>.github.io`), no `base` path is needed.

## Project structure

```
.
├── .github/workflows/deploy.yml   # GitHub Pages deployment
├── public/                        # Copied to the site as-is
│   ├── documents/                 # e.g. resume PDF
│   ├── videos/                    # Small, compressed gameplay videos (optional)
│   ├── games/                     # Web builds of games (Godot / Unity)
│   ├── images/                    # Project images
│   └── favicon.svg
├── src/
│   ├── components/                # Reusable UI (see "Design system")
│   ├── assets/projects/           # Original project screenshots (optimized at build)
│   ├── content/projects/          # One Markdown file per project
│   ├── content.config.ts          # Content collection schema
│   ├── layouts/BaseLayout.astro   # Shared page shell (head, header, nav, footer)
│   ├── pages/                     # Routes: /, /about, /projects, /projects/<slug>, /play
│   ├── site.config.ts             # Name, links, CV, About content, game settings
│   ├── utils/projects.ts          # Load + sort projects
│   └── styles/global.css          # Design tokens + Tailwind entry point
├── astro.config.mjs
├── AGENTS.md                      # Rules for AI coding sessions
├── CONTENT_GUIDE.md               # How to edit content
└── package.json
```

## Design system

- **Tokens** — all colors, fonts, and the page width are CSS variables in the `@theme` block of `src/styles/global.css`. Change them there; every component follows. Helpers defined there: `container-page`, `section-space`, `eyebrow`, `dot-grid`.
- **Components** (`src/components/`):
  - `Button` — primary / secondary / ghost; renders a link or a button.
  - `SectionHeading` — eyebrow label, heading, optional "view all" link.
  - `ProjectCard` — cover image (or placeholder), meta, and tags; links to the case-study page. `ProjectVideo` — click-to-load gameplay video (local file or YouTube embed).
  - `EmptyState` — shown when a list has no entries yet.
  - `SiteNav` (collapsible on mobile) and `SiteFooter`.
  - `PlayFeature` (home page section), `GameViewport` (framed game screen), `GameStatus` (under-development / thumbnail), `GameEmbed` (click-to-load iframe + fullscreen).
  - `Icon` — small inline SVG set (Lucide paths).
- **Motion** — only short hover/press transitions and CSS cross-page fades; all disabled under `prefers-reduced-motion`.

## Site information

`src/site.config.ts` holds the name, role, verified profile links (`socials`), the resume path (`resumeUrl`), and the game settings. Empty values are not rendered, so no broken buttons appear.

## Adding portfolio content

See **[CONTENT_GUIDE.md](CONTENT_GUIDE.md)** — step-by-step instructions for adding a game, editing project text, adding screenshots and videos, updating the CV and social links, and featuring projects on the homepage.

In short: projects are Markdown files in `src/content/projects/` (schema in `src/content.config.ts`), each with a generated case-study page at `/projects/<file-name>/`; screenshots go in `src/assets/projects/<project>/` and are converted to WebP at build time; personal information lives in `src/site.config.ts`.

## Integrating a web game

`/play` uses `src/components/GameEmbed.astro`, which shows a **Play** button and creates the game `<iframe>` only when the visitor clicks it, so game files are never downloaded on page load. Configure it in the `game` object in `src/site.config.ts`:

```ts
src: '/games/portfolio/index.html',      // local build, or
src: 'https://<external-host>/embed/…',  // external host
thumbnail: '/images/game/thumbnail.png', // optional real screenshot
controls: [{ keys: ['W', 'A', 'S', 'D'], action: 'Move' }],
```

While `src` is `null`, the home page and `/play` show an "Under development" state.

### Local hosting (in `public/games/`)

- **Godot 4:** *Project → Export → Web*, export to `public/games/portfolio/index.html`. Disable **Thread Support** (single-threaded export, Godot 4.3+), because GitHub Pages cannot send the headers needed for threads (see below).
- **Unity:** *File → Build Settings → WebGL*, build into `public/games/portfolio/`. In *Player Settings → Publishing Settings*, either set **Compression Format: Disabled**, or keep Gzip/Brotli and enable **Decompression Fallback**, because GitHub Pages does not serve the `Content-Encoding` headers Unity's compressed builds expect.

### GitHub Pages limitations

- **No custom HTTP headers.** Builds that need `SharedArrayBuffer` (multi-threaded Godot exports, Unity WebGL with threading) require `Cross-Origin-Opener-Policy` / `Cross-Origin-Embedder-Policy` headers, which Pages cannot set. Use single-threaded builds, or host externally (e.g. itch.io offers a SharedArrayBuffer option) and embed by URL.
- **Size limits.** Git rejects files over 100 MB; GitHub warns above 50 MB. Published sites should stay under 1 GB, and Pages has a soft 100 GB/month bandwidth limit. Keep builds small (compression, stripped assets); Git LFS files are not served by Pages.
- **Large builds bloat the repository** on every update, since Git keeps history. For frequently-updated or large games, external hosting is preferable.
