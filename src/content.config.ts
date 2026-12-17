import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Portfolio projects: one Markdown file per project in src/content/projects/.
 * The file name becomes the page URL: kersurvivors.md -> /projects/kersurvivors/
 * Files whose name starts with "_" are ignored (templates / notes).
 *
 * Only `title` and `summary` are required. Every other field is optional,
 * and the project page hides any section whose field is empty.
 * See CONTENT_GUIDE.md for how to edit projects.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      // --- Essentials ---
      title: z.string(),
      /** One or two sentences, shown on cards and at the top of the project page. */
      summary: z.string(),
      /** "game" projects are the main portfolio; "software" projects get their own section. */
      category: z.enum(['game', 'software']).default('game'),

      // --- Quick facts (shown as a list on the project page) ---
      status: z.string().optional(), // e.g. "Released", "Demo", "In Development"
      projectType: z.string().optional(), // e.g. "Game Jam", "University Project"
      engine: z.string().optional(), // e.g. "Unity", "Roblox"
      platform: z.string().optional(), // e.g. "Roblox", "PC (Web)"
      role: z.string().optional(),
      year: z.number().int().optional(),
      team: z.string().optional(), // e.g. "Team of 4" — only when verified

      // --- Details ---
      contributions: z.array(z.string()).default([]),
      /** Technologies and tools used (shown as "Technology"). */
      tech: z.array(z.string()).default([]),
      /** Honest notes about AI assistance, third-party assets, etc. */
      credits: z.array(z.string()).default([]),
      tags: z.array(z.string()).default([]),

      // --- Media (images live in src/assets/projects/<project>/) ---
      cover: image().optional(),
      coverAlt: z.string().optional(),
      gallery: z.array(z.object({ image: image(), alt: z.string() })).default([]),
      /**
       * Gameplay video: a small file in public/videos/ ("/videos/x.mp4")
       * or a YouTube embed URL ("https://www.youtube-nocookie.com/embed/<id>").
       */
      video: z
        .object({
          src: z.string(),
          title: z.string().default('Gameplay video'),
          poster: image().optional(),
        })
        .optional(),
      links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),

      // --- Display ---
      /** Show on the homepage "Selected Work" section. */
      featured: z.boolean().default(false),
      /** Lower numbers are listed first (homepage and Projects page). */
      order: z.number().default(100),
      /** Drafts are not published. */
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
