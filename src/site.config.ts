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

  /** Verified profile links (footer + About page). Icons: github, linkedin, itch, mail, link. */
  socials: [
    { label: 'GitHub', url: 'https://github.com/Kevemito0', icon: 'github' },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/kerem-%C3%A7ak%C4%B1ll%C4%B1-88599a201/',
      icon: 'linkedin',
    },
    { label: 'itch.io', url: 'https://kevemito.itch.io/', icon: 'itch' },
  ] as SocialLink[],

  /**
   * Public contact email. Leave null to hide it.
   * (Kept empty on purpose — publish only after approval.)
   */
  email: null as string | null,

  /**
   * Downloadable CV, e.g. '/documents/kerem-cakilli-cv.pdf' (file in public/documents/).
   * Leave null to hide the download button. Remove the phone number and other
   * private details from the PDF before publishing it.
   */
  resumeUrl: null as string | null,
};

/**
 * About page content. Only verified information.
 * Any list left empty is hidden on the website.
 */
export const about = {
  bio: [
    "I'm a Computer Engineering graduate from Bahçeşehir University with hands-on experience in software development and a strong passion for game development. I work mainly in C# and Unity, and also build with Godot and Roblox — I'm most interested in the space where programming and design meet.",
    'My projects range from a released multiplayer game on Roblox to game jam entries and team demos, where I have worked on gameplay programming, game design, technical art, visual effects, and optimization. Internships in backend and application development have given me a solid software engineering foundation.',
  ],

  interests: [
    'Gameplay programming',
    'Game design',
    'Technical art',
    'Visual effects',
    'Optimization',
    'Interactive storytelling',
    'Multiplayer experiences',
    'Software engineering',
  ],

  /** e.g. { degree: 'B.Sc. Computer Engineering', school: 'Bahçeşehir University', period: '2019 – 2024' } */
  education: [
    { degree: 'Computer Engineering', school: 'Bahçeşehir University', period: '' },
  ] as { degree: string; school: string; period: string; details?: string }[],

  /** e.g. { title: 'Software Engineering Intern', organization: 'Company', period: 'Summer 2023', details: '…' } */
  internships: [
    {
      title: 'Intern — Transformation Office',
      organization: 'Migros',
      period: 'August 2024 – September 2024',
      details:
        'Designed and developed a microservice-based product and barcode management system, implementing RESTful APIs with Spring Boot integrated with a PostgreSQL database.',
    },
    {
      title: 'Intern — Application Support Department',
      organization: 'Tedi',
      period: 'October 2024 – December 2024',
      details:
        'Worked in C# with object-oriented design, built and optimized data-driven systems with SQL and Entity Framework, improved interactive UI (DataGrid views, dynamic filtering, double buffering, PDF export), and practiced debugging, optimization, and refactoring.',
    },
  ] as { title: string; organization: string; period: string; details?: string }[],

  /** Courses, events, certificates, e.g. { title: 'Course name', organization: 'Provider', period: '2023' } */
  training: [
    {
      title: 'Unity U/Day Istanbul',
      organization: 'Unity',
      period: 'November 2024',
      details:
        "Attended Unity's first official U/Day Istanbul, focusing on Unity 6 features, game performance optimization, and industry insights.",
    },
    { title: 'Future AI Summit Istanbul', organization: '', period: 'April 2024' },
    {
      title: 'Requirements Gathering for Secure Software Development',
      organization: 'University of Colorado System',
      period: 'November 2023',
    },
    {
      title: 'Introduction to Structured Query Language (SQL)',
      organization: 'University of Michigan',
      period: 'November 2023',
    },
    { title: 'Analysis of Algorithms', organization: 'Princeton University', period: 'November 2023' },
  ] as { title: string; organization: string; period: string; details?: string }[],

  /** Grouped skills, e.g. { group: 'Programming', items: ['C#', 'C++'] } */
  skills: [
    { group: 'Programming languages', items: ['C#', 'Java', 'C++', 'Python'] },
    {
      group: 'Game development',
      items: [
        'Unity (2D/3D)',
        'URP',
        'Shader Graph',
        'HLSL (basics)',
        'Godot',
        'Roblox',
        'Gameplay programming',
        'Optimization',
        'UI systems',
        'Cross-disciplinary collaboration',
      ],
    },
    {
      group: 'Software development',
      items: [
        'Object-oriented programming',
        'Design patterns',
        'Clean code',
        'Debugging',
        'Algorithms & data structures',
      ],
    },
    { group: 'Databases', items: ['SQL Server', 'PostgreSQL', 'Firebase Realtime Database'] },
    { group: 'Frameworks', items: ['Spring Boot', 'Entity Framework'] },
    { group: 'Tools & version control', items: ['Git', 'GitHub', 'Postman', 'Plastic SCM'] },
  ] as { group: string; items: string[] }[],

  /** e.g. { language: 'Turkish', level: 'Native' } */
  languages: [
    { language: 'Turkish', level: 'Native' },
    { language: 'English', level: 'Proficient (Advanced)' },
    { language: 'Italian', level: 'Intermediate' },
  ] as { language: string; level: string }[],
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
