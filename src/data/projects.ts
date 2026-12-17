import type { MarqueeTile, Project } from '../types';

export const projectLinksConfig = {
  githubProfile: 'https://github.com/AP-49a',
  eduvia: {
    live: 'https://eduvialearn.vercel.app/',
    repository: 'https://github.com/AP-49a/SkillSwap',
  },
  tavernum: {
    // Add repository URL when public
    repository: null as string | null,
  },
  mimir: {
    live: 'https://mimirvault.vercel.app/',
    // Add repository and release URLs when configured
    repository: null as string | null,
    download: null as string | null,
  },
  orca: {
    live: 'https://orcabrowse.vercel.app/',
    // Add repository and release URLs when configured
    repository: null as string | null,
    download: null as string | null,
  },
};

export const projects: Project[] = [
  {
    id: 'eduvia',
    slug: 'eduvia',
    number: '01',
    name: 'EDUVIA',
    category: 'EdTech',
    tagline: 'Learn. Share. Grow.',
    description:
      'A learning platform where members earn credits by teaching and spend them on courses.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    emphasis: 'primary',
    images: {
      secondaryTop: {
        src: '/images/projects/eduvia/dashboard.webp',
        alt: 'Eduvia learner dashboard interface showing skill balance, enrolled courses, and wallet activity',
        label: 'Learner Dashboard',
        width: 1024,
        height: 513,
      },
      secondaryBottom: {
        src: '/images/projects/eduvia/courses.webp',
        alt: 'Eduvia Explore Courses discovery interface with search and category filtering',
        label: 'Course Discovery',
        width: 1024,
        height: 512,
      },
      primary: {
        src: '/images/projects/eduvia/landing.webp',
        alt: 'Eduvia platform overview showing peer skill-sharing hero and subject categories',
        label: 'Platform Overview',
        width: 1024,
        height: 515,
      },
    },
    links: {
      live: projectLinksConfig.eduvia.live,
      repository: projectLinksConfig.eduvia.repository,
      download: null,
      caseStudy: '/projects/eduvia',
    },
    caseStudy: {
      overview:
        'Eduvia (SkillSwap) explores how peer-driven knowledge exchange can work without purely monetary barriers by structuring learning around earned and spent credits.',
      problemStatement:
        'The goal was to give learners a way to teach and take courses within the same community.',
      approach: [
        'Built course search and a dashboard for sessions and credit balances.',
        'Used an Express API and MongoDB to manage accounts, courses, and credit exchanges.',
      ],
      architectureHighlights: [
        'Component-driven React frontend deployed for fast web access',
        'Express.js API layer handling course discovery and credit exchange logic',
        'MongoDB persistence for user profiles, courses, and participation records',
      ],
      currentFocus:
        'Refining course discovery ergonomics, credit-exchange clarity, and responsive usability across desktop and mobile viewports.',
    },
  },
  {
    id: 'tavernum',
    slug: 'tavernum',
    number: '02',
    name: 'TAVERNUM',
    category: 'Workforce management',
    tagline: 'A better way to manage teams.',
    description:
      'One workspace for team directories, attendance, and shifts.',
    technologies: [],
    status: 'In Development',
    emphasis: 'primary',
    images: {
      secondaryTop: {
        src: '/images/projects/tavernum/dashboard.webp',
        alt: 'Tavernum Operations Hub showing workforce overview, attendance trend, and today shifts',
        label: 'Operations Hub',
        width: 1024,
        height: 517,
      },
      secondaryBottom: {
        src: '/images/projects/tavernum/team.webp',
        alt: 'Tavernum Employee Directory showing searchable records, departments, and status',
        label: 'Team Directory',
        width: 1024,
        height: 518,
      },
      primary: {
        src: '/images/projects/tavernum/overview.webp',
        alt: 'Tavernum workspace overview landing interface and embedded demo workspace',
        label: 'Workspace Overview',
        width: 1024,
        height: 516,
      },
    },
    links: {
      live: null,
      repository: projectLinksConfig.tavernum.repository,
      download: null,
      caseStudy: '/projects/tavernum',
    },
    caseStudy: {
      overview:
        'Tavernum is currently in active development as a centralized platform built to bring clarity to team operations, employee management, and day-to-day organizational workflows.',
      problemStatement:
        'Growing teams often track employees, attendance, and shifts in separate spreadsheets.',
      approach: [
        'Combined a searchable employee directory with an operations dashboard.',
        'Testing core workflows before rollout.',
      ],
      architectureHighlights: [
        'Modular workspace design focused on team operations and employee management',
        'Iterative development workflow focused on clarity and maintainability',
      ],
      currentFocus:
        'Active design and engineering work on core workforce workflows and organizational views.',
    },
  },
  {
    id: 'mimir',
    slug: 'mimir',
    number: '03',
    name: 'MIMIR',
    category: 'Desktop security',
    tagline: 'Your passwords. Your control.',
    description:
      'An offline password manager with an encrypted vault and built-in generator.',
    technologies: ['Tauri', 'Rust', 'React', 'AES-256-GCM', 'Argon2id'],
    emphasis: 'secondary',
    images: {
      secondaryTop: {
        src: '/images/projects/mimir/vault.webp',
        alt: 'MIMIR encrypted password vault interface displaying stored credential details and copy controls',
        label: 'Encrypted Vault',
        width: 1024,
        height: 545,
      },
      secondaryBottom: {
        src: '/images/projects/mimir/generator.webp',
        alt: 'MIMIR desktop password generator with length slider and character options',
        label: 'Password Generator',
        width: 1024,
        height: 544,
      },
      primary: {
        src: '/images/projects/mimir/overview.webp',
        alt: 'MIMIR desktop application unlock vault screen with master password prompt',
        label: 'Desktop Experience',
        width: 1024,
        height: 543,
      },
    },
    links: {
      live: projectLinksConfig.mimir.live,
      repository: projectLinksConfig.mimir.repository,
      download: projectLinksConfig.mimir.download,
      caseStudy: '/projects/mimir',
    },
    caseStudy: {
      overview:
        'MIMIR is built around local-first credential ownership—combining a lightweight Tauri desktop shell, a Rust cryptographic core, and a React interface for managing sensitive entries offline.',
      problemStatement:
        'The vault is designed to keep stored credentials under the user’s control.',
      approach: [
        'Separated the React interface from Rust cryptography using Tauri commands.',
        'Protected the local vault with Argon2id key derivation and AES-256-GCM encryption.',
      ],
      architectureHighlights: [
        'Tauri + Rust backend handling local vault storage and cryptographic primitives',
        'Argon2id key derivation paired with AES-256-GCM encryption',
        'React desktop UI for vault management and credential generation',
      ],
      currentFocus:
        'Hardening offline vault workflows, key handling ergonomics, and desktop release packaging.',
    },
  },
  {
    id: 'orca',
    slug: 'orca',
    number: '04',
    name: 'ORCA',
    category: 'Desktop browser',
    tagline: 'More tabs. Less memory.',
    description:
      'A Chromium-based browser with workspaces, tab suspension, and memory tracking.',
    technologies: ['Electron', 'React', 'TypeScript', 'Chromium'],
    emphasis: 'secondary',
    images: {
      secondaryTop: {
        src: '/images/projects/orca/browser.webp',
        alt: 'ORCA Memory Center showing live Chromium resource tracking, ocean memory tiers, and workspace distribution',
        label: 'Memory Center',
        width: 1024,
        height: 544,
      },
      secondaryBottom: {
        src: '/images/projects/orca/bookmarks.webp',
        alt: 'ORCA Tab Library displaying workspace filters, open tabs, and tab suspension controls',
        label: 'Tab & Bookmark Flow',
        width: 1024,
        height: 544,
      },
      primary: {
        src: '/images/projects/orca/overview.webp',
        alt: 'ORCA Browser Shell start page showing workspaces, favorites, and memory engine overview',
        label: 'Browser Shell',
        width: 1024,
        height: 544,
      },
    },
    links: {
      live: projectLinksConfig.orca.live,
      repository: projectLinksConfig.orca.repository,
      download: projectLinksConfig.orca.download,
      caseStudy: '/projects/orca',
    },
    caseStudy: {
      overview:
        'ORCA explores custom desktop browser ergonomics using Electron, React, TypeScript, and Chromium, pairing a calm chrome with an explicit focus on tab organization and resource awareness.',
      problemStatement:
        'Research workflows can leave dozens of tabs open, making them hard to organize and track.',
      approach: [
        'Built a React and TypeScript interface on Electron and Chromium.',
        'Added workspaces and suspension controls to organize tabs and manage their memory use.',
      ],
      architectureHighlights: [
        'Electron + Chromium runtime with a typed React UI shell',
        'Custom browser interface for navigation, bookmarks, and multi-tab workflows',
      ],
      currentFocus:
        'Refining browser chrome responsiveness, tab management ergonomics, and resource-conscious tab handling.',
    },
  },
];

export const marqueeRowOne: MarqueeTile[] = [
  {
    id: 'mq-eduvia-landing',
    title: 'Eduvia — Platform Overview',
    category: 'Full-Stack EdTech',
    src: '/images/projects/eduvia/landing.webp',
    alt: 'Eduvia platform overview screenshot',
    width: 1024,
    height: 515,
  },
  {
    id: 'mq-ignitex-poster',
    title: 'IgniteX — LocalHost.dev',
    category: 'Event Creatives',
    src: '/images/designs/ignitex-creative.webp',
    alt: 'IgniteX presents LocalHost.dev event poster design',
    width: 819,
    height: 1024,
  },
  {
    id: 'mq-mimir-vault',
    title: 'MIMIR — Encrypted Vault',
    category: 'Cybersecurity Desktop',
    src: '/images/projects/mimir/vault.webp',
    alt: 'MIMIR encrypted password vault screenshot',
    width: 1024,
    height: 545,
  },
  {
    id: 'mq-personal-posters',
    title: 'Personal Portfolio Posters',
    category: 'Graphic Design',
    src: '/images/designs/personal-portfolio-posters.webp',
    alt: 'Spider-Man personal portfolio poster design',
    width: 819,
    height: 1024,
  },
  {
    id: 'mq-tavernum-dash',
    title: 'Tavernum — Operations Hub',
    category: 'SaaS Product',
    src: '/images/projects/tavernum/dashboard.webp',
    alt: 'Tavernum Operations Hub workforce dashboard screenshot',
    width: 1024,
    height: 517,
  },
];

export const marqueeRowTwo: MarqueeTile[] = [
  {
    id: 'mq-orca-browser',
    title: 'ORCA — Browser Shell',
    category: 'Desktop Browser',
    src: '/images/projects/orca/overview.webp',
    alt: 'ORCA Browser Shell desktop interface screenshot',
    width: 1024,
    height: 544,
  },
  {
    id: 'mq-iei-poster',
    title: 'IE(I) Student Chapter — Iceberg Cosmos',
    category: 'Poster Design',
    src: '/images/designs/iei-poster.webp',
    alt: 'IE(I) Student Chapter RCCIIT Iceberg Cosmos event poster',
    width: 819,
    height: 1024,
  },
  {
    id: 'mq-eduvia-courses',
    title: 'Eduvia — Course Discovery',
    category: 'UI/UX',
    src: '/images/projects/eduvia/courses.webp',
    alt: 'Eduvia Explore Courses screenshot',
    width: 1024,
    height: 512,
  },
  {
    id: 'mq-alphabeta-posters',
    title: 'AlphaBeta Academy Posters',
    category: 'Poster Design',
    src: '/images/designs/alphabeta-academy-posters.webp',
    alt: 'AlphaBeta Academy Class X batch promotional poster',
    width: 1024,
    height: 576,
  },
  {
    id: 'mq-mimir-gen',
    title: 'MIMIR — Key Generator',
    category: 'Security UI',
    src: '/images/projects/mimir/generator.webp',
    alt: 'MIMIR password generator screenshot',
    width: 1024,
    height: 544,
  },
];
