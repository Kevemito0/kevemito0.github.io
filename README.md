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
│   ├── games/                     # Web builds of games (Godot / Unity)
│   ├── images/                    # Project images
│   └── favicon.svg
├── src/
│   ├── components/                # SiteNav, GameEmbed
│   ├── content/projects/          # One Markdown file per project
│   ├── content.config.ts          # Content collection schema
│   ├── layouts/BaseLayout.astro   # Shared page shell (head, header, nav, footer)
│   ├── pages/                     # File-based routes: /, /about, /projects, /play
│   └── styles/global.css          # Tailwind entry point
├── astro.config.mjs
├── AGENTS.md                      # Rules for AI coding sessions
└── package.json
```

## Adding portfolio content

Projects live in `src/content/projects/` as Markdown files; the schema is in `src/content.config.ts`.

1. Copy `src/content/projects/_template.md` to e.g. `src/content/projects/my-game.md` (files starting with `_` are ignored).
2. Fill in the frontmatter with real details and write the description in Markdown.
3. Put images in `public/images/my-game/` and reference them as `/images/my-game/cover.png`.
4. Set `draft: false` to publish. Run `npm run check` — invalid frontmatter fails the check.

Documents such as a resume go in `public/documents/` and are linked as `/documents/<file>.pdf`.

## Integrating a web game

`/play` uses `src/components/GameEmbed.astro`, which shows a **Play** button and creates the game `<iframe>` only when the visitor clicks it, so game files are never downloaded on page load. Set the source in the `game` object at the top of `src/pages/play.astro`:

```ts
const game = { src: '/games/portfolio/index.html', title: 'My Portfolio' }; // local build
const game = { src: 'https://<external-host>/embed/…', title: 'My Portfolio' }; // external host
```

### Local hosting (in `public/games/`)

- **Godot 4:** *Project → Export → Web*, export to `public/games/portfolio/index.html`. Disable **Thread Support** (single-threaded export, Godot 4.3+), because GitHub Pages cannot send the headers needed for threads (see below).
- **Unity:** *File → Build Settings → WebGL*, build into `public/games/portfolio/`. In *Player Settings → Publishing Settings*, either set **Compression Format: Disabled**, or keep Gzip/Brotli and enable **Decompression Fallback**, because GitHub Pages does not serve the `Content-Encoding` headers Unity's compressed builds expect.

### GitHub Pages limitations

- **No custom HTTP headers.** Builds that need `SharedArrayBuffer` (multi-threaded Godot exports, Unity WebGL with threading) require `Cross-Origin-Opener-Policy` / `Cross-Origin-Embedder-Policy` headers, which Pages cannot set. Use single-threaded builds, or host externally (e.g. itch.io offers a SharedArrayBuffer option) and embed by URL.
- **Size limits.** Git rejects files over 100 MB; GitHub warns above 50 MB. Published sites should stay under 1 GB, and Pages has a soft 100 GB/month bandwidth limit. Keep builds small (compression, stripped assets); Git LFS files are not served by Pages.
- **Large builds bloat the repository** on every update, since Git keeps history. For frequently-updated or large games, external hosting is preferable.
