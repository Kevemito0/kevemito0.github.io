import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

/** Sort by `order` (lowest first), then newest `year` first. */
const byOrder = (a: Project, b: Project) =>
  a.data.order - b.data.order || (b.data.year ?? 0) - (a.data.year ?? 0);

/** All published projects of one category, sorted. */
export async function getProjects(category: 'game' | 'software'): Promise<Project[]> {
  const entries = await getCollection(
    'projects',
    ({ data }) => !data.draft && data.category === category,
  );
  return entries.sort(byOrder);
}

/** Featured game projects for the homepage. */
export async function getFeaturedProjects(limit = 4): Promise<Project[]> {
  return (await getProjects('game')).filter((p) => p.data.featured).slice(0, limit);
}

/** URL of a project's case-study page. */
export const projectUrl = (project: Project) => `/projects/${project.id}/`;
