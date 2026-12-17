/**
 * Site-wide information. Only add verified details here.
 * Empty values are never rendered, so nothing broken appears on the site.
 */
export interface SocialLink {
  label: string;
  url: string;
  icon: 'github' | 'linkedin' | 'itch' | 'mail' | 'link';
}

export const site = {
  name: 'Kerem Çakıllı',
  monogram: 'KC',
  role: 'Game Developer & Designer',
  description: 'Personal Game Development & Design Portfolio of Kerem Çakıllı.',

  /**
   * Verified profile links, e.g.
   *   { label: 'GitHub', url: 'https://github.com/Kevemito0', icon: 'github' }
   *   { label: 'Email',  url: 'mailto:you@example.com',      icon: 'mail' }
   */
  socials: [
    { label: 'GitHub', url: 'https://github.com/Kevemito0', icon: 'github' },
  ] as SocialLink[],

  /** Path to a resume in public/documents/, e.g. '/documents/kerem-cakilli-cv.pdf'. */
  resumeUrl: null as string | null,
};

/**
 * The "Play My Portfolio" game. Leave `src` as null until a real build exists.
 *   Local build:   '/games/portfolio/index.html'  (files in public/games/portfolio/)
 *   External host: 'https://...'                  (e.g. an itch.io embed URL)
 */
export const game = {
  src: null as string | null,
  title: 'Play My Portfolio',
  description: 'Discover my work through an interactive world.',
  /** Real screenshot of the game, e.g. '/images/game/thumbnail.png'. Never concept art. */
  thumbnail: null as string | null,
  /** Width / height of the game canvas. */
  aspectRatio: '16 / 9',
  /** Optional control hints, e.g. { keys: ['W', 'A', 'S', 'D'], action: 'Move' }. */
  controls: [] as { keys: string[]; action: string }[],
};
