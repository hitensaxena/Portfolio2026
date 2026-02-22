// -----------------------------------------------------------------------------
// Portfolio Skill Data – Hiten Saxena
// -----------------------------------------------------------------------------

export interface Skill {
  id: string;
  name: string;
  level: 'expert' | 'proficient' | 'learning';
  percentage: number; // visual gauge in UI – rough proficiency
  description: string;
  yearsExperience: number;
  projects: string[];
  certifications?: string[];
  learningGoals?: string[];
  tools?: string[];
  achievements?: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  skills: Skill[];
  icon: string;
  gradient: string;
  accentColor: string;
  primaryColor: string;
  highlights: string[];
  achievements: string[];
  futureGoals: string[];
  totalProjects?: number;
  yearsActive?: number;
  expertiseLevel?: string;
}

// -----------------------------------------------------------------------------
// UX Research & Strategy
// -----------------------------------------------------------------------------
export const uxResearchSkills: Skill[] = [
  {
    id: 'design-thinking',
    name: 'Design Thinking',
    level: 'expert',
    percentage: 94,
    description: 'Iterative problem‑solving framework used to translate fuzzy ideas into validated solutions.',
    yearsExperience: 6,
    projects: ['Personalised Learning Engine', 'Live‑chat Automation', 'Creator Commerce MVP'],
    achievements: ['Championed discovery workshops for 12 start‑ups', 'Cut research‑to‑concept time by 40%'],
    tools: ['FigJam', 'Miro', 'Notion']
  },
  {
    id: 'journey-mapping',
    name: 'User Journey Mapping',
    level: 'expert',
    percentage: 92,
    description: 'Visualising end‑to‑end user touch‑points to surface pain‑points and opportunity areas.',
    yearsExperience: 6,
    projects: ['AI Research Assistant', 'IoT Farming Dashboard', 'Ed‑tech Onboarding'],
    achievements: ['Created 25+ journey maps across 8 industries'],
    tools: ['Miro', 'UXPressia', 'Figma']
  },
  {
    id: 'heuristic-evaluation',
    name: 'Heuristic Evaluation',
    level: 'proficient',
    percentage: 82,
    description: 'Systematic UI audits benchmarked against Nielsen Norman & WCAG heuristics.',
    yearsExperience: 5,
    projects: ['SaaS Support Console', 'B2B Dashboard Audits'],
    achievements: ['Reduced usability defects by 60%'],
    tools: ['Lighthouse', 'axe DevTools', 'Notion Templates']
  },
  {
    id: 'information-architecture',
    name: 'Information Architecture',
    level: 'expert',
    percentage: 90,
    description: 'Structuring content and navigation for intuitive findability and task completion.',
    yearsExperience: 6,
    projects: ['ML Learning Hub', 'Self‑service Help Centre'],
    achievements: ['Cut bounce rate by 22% on help widget'],
    tools: ['Card‑sorting', 'Tree‑testing', 'OptimalSort']
  },
  {
    id: 'stakeholder-interviews',
    name: 'Stakeholder Interviews',
    level: 'expert',
    percentage: 91,
    description: 'Facilitating alignment sessions to merge business goals with user needs.',
    yearsExperience: 6,
    projects: ['Seed‑stage Discovery Sprints', 'Google for Startups Pitch Prep'],
    achievements: ['Secured buy‑in for 5 strategic pivots'],
    tools: ['Zoom', 'Notion', 'Otter.ai']
  }
];

// -----------------------------------------------------------------------------
// UI Design & Systems
// -----------------------------------------------------------------------------
export const uiDesignSkills: Skill[] = [
  {
    id: 'design-systems',
    name: 'Design Systems',
    level: 'proficient',
    percentage: 84,
    description: 'Built modular UI kits and libraries for scalable product development.',
    yearsExperience: 5,
    projects: ['Learntube DS', 'Richpanel DS'],
    achievements: ['Enabled consistent UI across platforms'],
    tools: ['Figma', 'Tokens Studio']
  },
  {
    id: 'wireframing',
    name: 'Wireframing',
    level: 'expert',
    percentage: 88,
    description: 'Rapidly explored ideas and flows before diving into hi-fi design.',
    yearsExperience: 7,
    projects: ['E‑commerce PWA', 'Creator Onboarding'],
    achievements: ['Improved team alignment and reduced rework'],
    tools: ['Figma', 'Whimsical']
  },
  {
    id: 'visual-design',
    name: 'Visual Design',
    level: 'proficient',
    percentage: 82,
    description: 'Focused on layout, colour systems, and accessible design patterns.',
    yearsExperience: 7,
    projects: ['Brand Identity Refresh'],
    achievements: ['Refined visual consistency and design harmony'],
    tools: ['Figma', 'Illustrator']
  },
  {
    id: 'prototyping',
    name: 'Prototyping',
    level: 'proficient',
    percentage: 80,
    description: 'Created interactive flows for usability tests and stakeholder demos.',
    yearsExperience: 5,
    projects: ['AI Assistant MVP'],
    achievements: ['Helped validate design decisions early'],
    tools: ['Figma', 'Framer']
  },
  {
    id: 'motion-design',
    name: 'Motion & Micro‑interactions',
    level: 'proficient',
    percentage: 78,
    description: 'Added subtle transitions and feedback to enhance user delight.',
    yearsExperience: 3,
    projects: ['Self‑service Chat Animations'],
    achievements: ['Enhanced perceived usability through motion'],
    tools: ['LottieFiles', 'Framer Motion']
  }
];

// -----------------------------------------------------------------------------
// Tools & Platforms
// -----------------------------------------------------------------------------
export const toolsPlatformSkills: Skill[] = [
  {
    id: 'figma',
    name: 'Figma',
    level: 'expert',
    percentage: 90,
    description: 'Primary design tool with strong proficiency in components, tokens, and team libraries.',
    yearsExperience: 5,
    projects: ['Design Systems', 'Community Templates'],
    achievements: ['Enabled design consistency across teams'],
    tools: ['FigJam', 'Auto Layout', 'Plugins']
  },
  {
    id: 'framer',
    name: 'Framer',
    level: 'proficient',
    percentage: 78,
    description: 'Used for animated prototypes and production-ready sites.',
    yearsExperience: 2,
    projects: ['Portfolio Website'],
    achievements: ['Interactive portfolio shipped with 90+ score'],
    tools: ['Framer Sites', 'Motion API']
  },
  {
    id: 'adobe-suite',
    name: 'Adobe Creative Suite',
    level: 'proficient',
    percentage: 80,
    description: 'Used for illustrations, banners, and marketing visuals.',
    yearsExperience: 7,
    projects: ['Brand Assets'],
    achievements: ['Created 100+ marketing creatives'],
    tools: ['Illustrator', 'Photoshop']
  },
  {
    id: 'midjourney',
    name: 'Midjourney',
    level: 'proficient',
    percentage: 75,
    description: 'AI-assisted ideation for concept art and creative prompts.',
    yearsExperience: 2,
    projects: ['Art Moodboards'],
    tools: ['Midjourney', 'Runway ML']
  },
  {
    id: 'notion',
    name: 'Notion',
    level: 'expert',
    percentage: 88,
    description: 'Organized design docs, team wikis, and research hubs using Notion.',
    yearsExperience: 3,
    projects: ['Design Ops Wiki'],
    achievements: ['Enabled async design reviews and handoffs'],
    tools: ['Templates', 'Databases']
  }
];

// -----------------------------------------------------------------------------
// AI & Workflow Automation
// -----------------------------------------------------------------------------
export const aiAutomationSkills: Skill[] = [
  {
    id: 'prompt-engineering',
    name: 'Prompt Engineering',
    level: 'proficient',
    percentage: 65,
    description: 'Developed reusable prompts for GPT-based content and summarization tools.',
    yearsExperience: 1,
    projects: ['AI Content Generator'],
    achievements: ['Improved response relevance for content and academic summarizers'],
    tools: ['OpenAI API', 'Claude', 'GPT-4']
  },
  {
    id: 'latenode',
    name: 'Latenode',
    level: 'learning',
    percentage: 60,
    description: 'Used for basic visual flows like IG post automation and lead capture.',
    yearsExperience: 0.7,
    projects: ['Instagram Auto‑poster'],
    achievements: ['Saved hours in manual content scheduling']
  },
  {
    id: 'zapier',
    name: 'Zapier',
    level: 'proficient',
    percentage: 68,
    description: 'Created workflows across Notion, Gmail, and Sheets for marketing tasks.',
    yearsExperience: 1,
    projects: ['Content and Lead Sync'],
    achievements: ['Connected async touchpoints for faster delivery']
  },
  {
    id: 'chatgpt-integration',
    name: 'ChatGPT Integration',
    level: 'proficient',
    percentage: 65,
    description: 'Used low-code integrations to embed AI chat interfaces into design experiments.',
    yearsExperience: 1,
    projects: ['AI QnA Bot'],
    achievements: ['Improved user experience for research tools'],
    tools: ['OpenAI API', 'Next.js']
  },
  {
    id: 'research-automation',
    name: 'Research Automation',
    level: 'learning',
    percentage: 60,
    description: 'Experimented with scraping and summarizing academic content via GPT.',
    yearsExperience: 0.5,
    projects: ['AcademiaLens Scraper'],
    tools: ['Python', 'Cheerio', 'GPT-4']
  }
];

// -----------------------------------------------------------------------------
// Frontend Development
// -----------------------------------------------------------------------------
export const frontendDevelopmentSkills: Skill[] = [
  {
    id: 'react',
    name: 'React.js',
    level: 'learning',
    percentage: 55,
    description: 'Used React for several small to mid-sized projects with functional components and hooks.',
    yearsExperience: 3,
    projects: ['Portfolio Website', 'Content UIs'],
    achievements: ['Improved interaction performance in side projects'],
    tools: ['React Router', 'React Query']
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    level: 'learning',
    percentage: 50,
    description: 'Created SSR/SSG enabled pages and basic API routes.',
    yearsExperience: 2,
    projects: ['Portfolio Website'],
    achievements: ['Improved SEO for personal site'],
    tools: ['App Router']
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    level: 'learning',
    percentage: 58,
    description: 'Styled UIs using utility-first approach and dark mode theming.',
    yearsExperience: 2,
    projects: ['Design System'],
    achievements: ['Reduced custom CSS by 70%'],
    tools: ['Tailwind Plugins']
  },
  {
    id: 'javascript',
    name: 'JavaScript (ES6+)',
    level: 'learning',
    percentage: 60,
    description: 'Used modern syntax and basic async patterns for UI behaviors.',
    yearsExperience: 3,
    projects: ['Personal Website'],
    achievements: ['Developed reusable UI components'],
    tools: ['Vite']
  },
  {
    id: 'framer-motion',
    name: 'Framer Motion',
    level: 'learning',
    percentage: 48,
    description: 'Used for simple animations and page transitions.',
    yearsExperience: 1,
    projects: ['Portfolio UI Animations'],
    achievements: ['Increased perceived performance through motion']
  },
  {
    id: 'git',
    name: 'Git & CI/CD',
    level: 'learning',
    percentage: 50,
    description: 'Used GitHub for version control and basic Netlify auto-deploy setups.',
    yearsExperience: 2,
    projects: ['Portfolio', 'Prototypes'],
    achievements: ['Maintained stable versions through branching']
  }
];

// -----------------------------------------------------------------------------
// Backend & Data (Basic)
// -----------------------------------------------------------------------------
export const backendDataSkills: Skill[] = [
  {
    id: 'python-flask',
    name: 'Python (Flask)',
    level: 'learning',
    percentage: 35,
    description: 'Built simple Flask scripts for scraping and minimal API routing.',
    yearsExperience: 0.5,
    projects: ['AcademiaLens Scraper'],
    achievements: ['Automated basic data extraction from web']
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    level: 'learning',
    percentage: 30,
    description: 'Used for minimal relational schema setup and querying in projects.',
    yearsExperience: 0.5,
    projects: ['Simple DB experiments'],
    tools: ['pgAdmin']
  },
  {
    id: 'prisma',
    name: 'Prisma ORM',
    level: 'learning',
    percentage: 32,
    description: 'Experimented with Prisma for type-safe DB access in Next.js.',
    yearsExperience: 0.5,
    projects: ['Basic backend CRUD setup'],
    achievements: ['Implemented basic schema migrations']
  },
  {
    id: 'rest-apis',
    name: 'REST APIs',
    level: 'learning',
    percentage: 35,
    description: 'Created and consumed basic REST endpoints in full-stack experiments.',
    yearsExperience: 0.6,
    projects: ['API integration in AI tools'],
    tools: ['Postman']
  },
  {
    id: 'supabase',
    name: 'Supabase',
    level: 'learning',
    percentage: 30,
    description: 'Exploring serverless backend features for prototyping with auth.',
    yearsExperience: 0.3,
    learningGoals: ['Setup full auth + storage integration']
  }
];

// -----------------------------------------------------------------------------
// Skill Category Registry
// -----------------------------------------------------------------------------
export const uxResearchCategory: SkillCategory = {
  id: 'ux-research',
  title: 'UX Research & Strategy',
  description: 'Empathy-driven discovery for product clarity and direction.',
  longDescription: 'Specializing in strategic discovery, user research, and insight synthesis to guide product teams toward validated decisions. My approach balances qualitative and quantitative inputs to shape meaningful experiences.',
  skills: uxResearchSkills,
  icon: '🔍',
  gradient: 'from-blue-50 via-blue-100 to-blue-200',
  accentColor: 'bg-blue-500',
  primaryColor: '#3b82f6',
  highlights: [
    'Led 60+ research sessions across 10+ projects',
    'Accelerated problem framing with journey maps and stakeholder workshops',
    'Defined IA and research strategy for early-stage products'
  ],
  achievements: [
    'Helped Learntube secure Google for Startups funding',
    'Mapped multi-user personas for AI research assistant and IoT dashboards'
  ],
  futureGoals: [
    'Deepen quant UX research practices',
    'Integrate AI for faster synthesis and tagging',
    'Contribute to UX knowledge base for ed-tech and research tools'
  ],
  totalProjects: 15,
  yearsActive: 6,
  expertiseLevel: 'Professional'
};

export const uiDesignCategory: SkillCategory = {
  id: 'ui-design',
  title: 'UI Design & Systems',
  description: 'Inclusive, scalable interfaces grounded in strong visual systems.',
  longDescription: 'I design pixel-perfect UIs and maintain scalable design systems for startups and growth-stage products. My focus is on clean, expressive interfaces that improve usability while reducing dev handoff friction.',
  skills: uiDesignSkills,
  icon: '🎨',
  gradient: 'from-purple-50 via-purple-100 to-purple-200',
  accentColor: 'bg-purple-500',
  primaryColor: '#9333ea',
  highlights: [
    'Designed systems used across 3 products and 20+ features',
    'Crafted over 600 wireframes and 300+ high-fidelity screens'
  ],
  achievements: [
    'Redesigned Richpanel chat experience to scale into automation-first UI',
    'Built Learntube design system from scratch for AI-personalised learning workflows'
  ],
  futureGoals: [
    'Advance motion UI and interactive prototyping skills',
    'Explore 3D and spatial UI principles using WebGL and Framer'
  ],
  totalProjects: 25,
  yearsActive: 7,
  expertiseLevel: 'Professional'
};

export const toolsPlatformsCategory: SkillCategory = {
  id: 'tools-platforms',
  title: 'Design Tools & Platforms',
  description: 'Fast, focused design execution using modern tools.',
  longDescription: 'I leverage Figma, Adobe CC, and generative tools like Midjourney to design, prototype, and ship visual assets at high speed. Skilled in optimizing workflows and collaborating across product and marketing teams.',
  skills: toolsPlatformSkills,
  icon: '🛠️',
  gradient: 'from-teal-500/20 via-teal-500/30 to-teal-600/20',
  accentColor: 'bg-teal-500',
  primaryColor: '#14b8a6',
  highlights: [
    'Created 500+ design assets and prototypes',
    'Published community files with 12K+ downloads',
    'Trained 25+ designers on Figma workflows'
  ],
  achievements: [
    'Certified in Adobe Photoshop and Illustrator',
    'Developed custom templates and starter kits for fast handoffs'
  ],
  futureGoals: [
    'Build Figma plugins for internal ops',
    'Explore design-to-code automation with AI tools'
  ],
  totalProjects: 30,
  yearsActive: 7,
  expertiseLevel: 'Professional'
};

export const aiAutomationCategory: SkillCategory = {
  id: 'ai-automation',
  title: 'AI & Workflow Automation',
  description: 'Practical AI tools and automation to streamline creative workflows.',
  longDescription: 'I use prompt engineering, automation platforms like Zapier/Latenode, and AI APIs to simplify tasks like lead gen, content creation, and publishing. Focused on design ops, content automation, and rapid experimentation.',
  skills: aiAutomationSkills,
  icon: '🤖',
  gradient: 'from-pink-50 via-pink-100 to-pink-200',
  accentColor: 'bg-pink-500',
  primaryColor: '#ec4899',
  highlights: [
    'Automated 15+ design/content workflows',
    'Saved ~12 hrs/week through automation'
  ],
  achievements: [
    'Built end-to-end social media content pipeline using Latenode + AI',
    'Generated 200+ prompts used in production tools'
  ],
  futureGoals: [
    'Develop a personal AI design assistant',
    'Automate project tracking & research synthesis'
  ],
  totalProjects: 10,
  yearsActive: 0.75,
  expertiseLevel: 'Amateur'
};

export const frontendDevelopmentCategory: SkillCategory = {
  id: 'frontend-development',
  title: 'Frontend Development',
  description: 'Bridging design and code with modern web technologies.',
  longDescription: 'Building user interfaces with a designer\'s eye using React, Next.js, and Tailwind. Focused on component libraries, visual fidelity, and performance basics for internal tools and portfolio projects.',
  skills: frontendDevelopmentSkills,
  icon: '💻',
  gradient: 'from-green-50 via-green-100 to-green-200',
  accentColor: 'bg-green-500',
  primaryColor: '#22c55e',
  highlights: [
    'Developed design systems and microsites',
    'Improved CSS efficiency and handoff quality'
  ],
  achievements: [
    'Built & hosted 10+ web apps',
    'Deployed high-fidelity UI prototypes using code'
  ],
  futureGoals: [
    'Master component libraries with Storybook',
    'Learn advanced Next.js features like middleware'
  ],
  totalProjects: 12,
  yearsActive: 3,
  expertiseLevel: 'Amateur'
};

export const backendDataCategory: SkillCategory = {
  id: 'backend-data',
  title: 'Backend & Data (Basic)',
  description: 'Basic backend development and database management for full‑stack prototypes.',
  longDescription: 'I\'ve explored backend systems for automation scripts, simple APIs, and databases in support of my frontend work and automation tools. My focus is rapid experimentation using lightweight stacks.',
  skills: backendDataSkills,
  icon: '⚙️',
  gradient: 'from-orange-50 via-orange-100 to-orange-200',
  accentColor: 'bg-orange-500',
  primaryColor: '#f97316',
  highlights: [
    'Created 4+ backend scripts/APIs',
    'Connected frontend apps to PostgreSQL and REST APIs'
  ],
  achievements: [
    'Automated workflows with Flask and Prisma',
    'Managed schema migrations and API routes with Next.js'
  ],
  futureGoals: [
    'Improve API testing and security practices',
    'Explore Supabase, serverless auth, and data triggers'
  ],
  totalProjects: 5,
  yearsActive: 1,
  expertiseLevel: 'Beginner'
};

export const skillCategories: SkillCategory[] = [
  uxResearchCategory,
  uiDesignCategory,
  toolsPlatformsCategory,
  aiAutomationCategory,
  frontendDevelopmentCategory,
  backendDataCategory
];

// -----------------------------------------------------------------------------
// Skill Level Config (used for progress visuals)
// -----------------------------------------------------------------------------
export const skillLevelConfig = {
  expert: {
    label: 'Expert',
    description: '90%–100% proficiency',
    color: 'bg-green-600',
    textColor: 'text-green-600',
    bgClass: 'bg-green-50',
    borderClass: 'border-green-200'
  },
  proficient: {
    label: 'Proficient',
    description: '70%–89% proficiency',
    color: 'bg-blue-500',
    textColor: 'text-blue-500',
    bgClass: 'bg-blue-50',
    borderClass: 'border-blue-200'
  },
  learning: {
    label: 'Learning',
    description: '50%–69% proficiency',
    color: 'bg-orange-400',
    textColor: 'text-orange-500',
    bgClass: 'bg-orange-50',
    borderClass: 'border-orange-200'
  }
};

// -----------------------------------------------------------------------------
// Helper Queries
// -----------------------------------------------------------------------------
export const getSkillCategory = (id: string): SkillCategory | undefined =>
  skillCategories.find((category) => category.id === id);

export const getSkillsByLevel = (level: 'expert' | 'proficient' | 'learning'): Skill[] =>
  skillCategories.flatMap((category) => category.skills.filter((skill) => skill.level === level));

export const getAllSkills = (): Skill[] => skillCategories.flatMap((category) => category.skills);

export const getSkillsStats = () => {
  const all = getAllSkills();
  const expert = getSkillsByLevel('expert');
  const proficient = getSkillsByLevel('proficient');
  const learning = getSkillsByLevel('learning');

  const averagePercentage = Math.round(all.reduce((sum, s) => sum + s.percentage, 0) / all.length);
  const totalExperience = Math.max(...all.map((s) => s.yearsExperience));

  return {
    totalSkills: all.length,
    expertSkills: expert.length,
    proficientSkills: proficient.length,
    learningSkills: learning.length,
    averagePercentage,
    totalExperience,
    categories: skillCategories.length
  };
};