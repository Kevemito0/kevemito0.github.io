import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Portfolio projects: one Markdown file per project in src/content/projects/.
// Files whose name starts with "_" are ignored (useful for drafts/templates).
const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    engine: z.enum(['Unity', 'Godot', 'Roblox', 'Other']).optional(),
    role: z.string().optional(),
    status: z.string().optional(), // e.g. "Released", "Prototype", "In development"
    year: z.number().int().optional(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(), // path under /public, e.g. /images/my-game/cover.png
    links: z
      .array(z.object({ label: z.string(), url: z.url() }))
      .default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
