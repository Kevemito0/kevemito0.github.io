# AGENTS.md — rules for AI coding sessions

Project: static personal portfolio for Kerem Çakıllı (game design & development), built with Astro, TypeScript, and Tailwind CSS, deployed to GitHub Pages at https://kevemito0.github.io. See README.md for structure and commands.

## Rules

1. **Preserve existing working functionality.** Don't break or remove working pages, routes, or the deployment workflow.
2. **Avoid unnecessary dependencies.** Prefer plain Astro, TypeScript, and Tailwind. Don't add UI frameworks (React, Vue, …) or libraries unless a requirement truly needs one, and explain why.
3. **Never fabricate portfolio content.** No invented projects, screenshots, achievements, dates, employers, grades, testimonials, or contact details. Use only information the owner has provided; otherwise leave a clearly-marked placeholder.
4. **Maintain zero-cost hosting.** Static output on GitHub Pages only. No backend, database, authentication, CMS, paid services, or other hosting platforms.
5. **Maintain responsive and accessible design.** Semantic HTML, keyboard-accessible controls with visible focus, alt text for meaningful images, sufficient contrast, layouts that work from ~320 px mobile to desktop.
6. **Keep website and game logic independent.** Games are separate builds in `public/games/` (or hosted externally) and are embedded only through `GameEmbed` on `/play`. Games must load only after the visitor chooses to play.
7. **Test changes before committing.** Run `npm run check` and `npm run build` with no errors; check affected pages in the browser (`npm run dev` / `npm run preview`).
8. **Do not proceed to the next project phase without approval.** Work only on the phase currently requested.

## Conventions

- English is the site language.
- Project content: Markdown in `src/content/projects/`, schema in `src/content.config.ts`, screenshots in `src/assets/projects/<slug>/`. Keep CONTENT_GUIDE.md accurate when changing the schema.
- Be transparent about AI assistance and third-party assets (`credits` field). Never publish the owner's phone number or other private CV details; email and CV stay `null` until the owner approves.
- Static files: `public/images/`, `public/documents/`, `public/games/`; reference with root-relative paths (`/images/...`).
- Shared page shell: `src/layouts/BaseLayout.astro`; navigation: `src/components/SiteNav.astro`.
- Design tokens live in `src/styles/global.css` (`@theme`); site info and game settings in `src/site.config.ts`. Reuse existing components before adding new ones.
