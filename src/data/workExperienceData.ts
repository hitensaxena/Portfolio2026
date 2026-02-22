// Work Experience Types
export interface WorkExperience {
  id: string;
  title: string;
  company: string;
  companyWebsite?: string;
  dateRange: string;
  startDate: string;
  endDate?: string; // undefined for current positions
  location: string;
  employmentType: 'full-time' | 'part-time' | 'contract' | 'internship' | 'freelance';
  status: 'current' | 'past';
  description: string;
  longDescription: string;
  logo: string;
  logoFallback?: string;
  companySize?: string;
  industry: string;
  
  // Role Details
  responsibilities: string[];
  achievements: Achievement[];
  skills: string[];
  tools: string[];
  
  // Growth & Learning
  learnings: string[];
  challenges: Challenge[];
  
  // Team & Culture
  teamSize?: string;
  reportingStructure?: string;
  collaborations: string[];
  
  // Impact Metrics
  metrics: Metric[];
  
  // Career Growth
  promotions?: Promotion[];
  recognitions?: string[];
  
  // Future Goals Achieved
  goalsAchieved?: string[];
}

export interface Achievement {
  title: string;
  description: string;
  impact?: string;
  metrics?: string;
  icon?: string;
}

export interface Challenge {
  problem: string;
  solution: string;
  outcome: string;
  skillsUsed: string[];
}

export interface Metric {
  label: string;
  value: string;
  description: string;
  category: 'performance' | 'business' | 'user' | 'technical' | 'team';
  icon?: string;
}

export interface Promotion {
  fromTitle: string;
  toTitle: string;
  date: string;
  reason: string;
}

// -----------------------------------------------------------------------------
// Real Work Experience Data for Hiten Saxena
// -----------------------------------------------------------------------------
export const workExperienceData: WorkExperience[] = [
  {
    id: "ciphcode-studio",
    title: "Freelance Design Strategist & Product Innovator",
    company: "CiphCode Studio",
    companyWebsite: "https://ciphcode.studio",
    dateRange: "Jan 2025 – Present",
    startDate: "2025-01-01",
    location: "Remote / India",
    employmentType: "freelance",
    status: "current",
    companySize: "1–10 employees",
    industry: "Design & Technology",

    description: "Running a boutique design studio delivering AI‑integrated product strategy, UX, and rapid full‑stack prototypes for early‑stage startups.",
    longDescription: "At CiphCode Studio I partner with founders to translate fuzzy ideas into validated MVPs using AI‑accelerated design pipelines. My remit spans market research, UX strategy, modular UI systems, and hands‑on coding with React / Next.js and Prisma. By unifying design and engineering, I cut time‑to‑market while maintaining pixel‑perfect quality.",

    logo: "https://res.cloudinary.com/danxs1gx7/image/upload/v1751389892/ciphcode-logo_cvx2ut.jpg",

    responsibilities: [
      "Lead discovery workshops and define product vision & success metrics",
      "Conduct user interviews and translate insights into actionable design briefs",
      "Design responsive, dev‑ready component systems in Figma + TailwindCSS",
      "Prototype full‑stack features in Next.js / Prisma for rapid validation",
      "Automate content & handoff workflows using AI (ChatGPT, Latenode)"
    ],

    achievements: [
      {
        title: "AI Research Assistant MVP",
        description: "Designed & built a Gemini‑powered research tool",
        impact: "Reduced researchers' synthesis time by 60% in closed beta",
        metrics: "60% faster synthesis, 50 active beta users",
        icon: "🤖"
      },
      {
        title: "Accelerated Delivery",
        description: "Implemented AI‑augmented design pipeline",
        impact: "Cut average project turnaround by 30–50%",
        metrics: "30‑50% faster delivery across 5 projects",
        icon: "⚡"
      }
    ],

    skills: ["Product Strategy","UX Research","Design Systems","Full‑stack Prototyping","AI Workflows"],
    tools: ["Figma","Next.js","Prisma","Latenode","Midjourney","Runway ML","Notion"],

    learnings: [
      "Scaled modular design systems for multi‑platform products",
      "Optimised handoff by aligning component code with design tokens",
      "Deepened expertise in prompt engineering for UI generation"
    ],

    challenges: [
      {
        problem: "Clients had limited budgets but aggressive timelines",
        solution: "Adopted AI‑driven automation to compress research & ideation phases",
        outcome: "Delivered 100% of projects on or before deadline with high NPS (9.7)",
        skillsUsed: ["Time Management","Prompt Engineering","Rapid Prototyping"]
      }
    ],

    collaborations: ["Startup Founders","Full‑stack Engineers","Data Scientists","Branding Specialists"],

    metrics: [
      { label: "Client NPS", value: "9.7/10", description: "Average across 6 projects", category: "user", icon: "⭐" },
      { label: "Project Turnaround", value: "–40%", description: "Average reduction vs 2024 baseline", category: "performance", icon: "⏳" }
    ],

    recognitions: ["Featured in UX Design Weekly #389","Top 5 Rising Design Studios – DesignRush 2025"]
  },
  {
    id: "learntube",
    title: "Senior UX/UI Designer",
    company: "Learntube (CareerNinja)",
    companyWebsite: "https://careerninja.com",
    dateRange: "May 2022 – Jan 2025",
    startDate: "2022-05-01",
    endDate: "2025-01-01",
    location: "Mumbai, India",
    employmentType: "full-time",
    status: "past",
    companySize: "10-25 employees",
    industry: "EdTech & AI‑Driven Learning",

    description: "Led design for an ML‑powered personalised learning engine that secured Google for Startups funding and scaled to 50 K+ users.",
    longDescription: "As the senior designer on the core product, I orchestrated end‑to‑end research, UX, and UI for a personalised learning experience built on YouTube data and machine‑learning recommendations. I owned the design system, mentored junior designers, and partnered tightly with PMs and ML engineers to translate complex algorithms into approachable, motivational interfaces.",

    logo: "https://res.cloudinary.com/danxs1gx7/image/upload/v1751389891/careerninja-logo_yi0bfc.jpg",

    responsibilities: [
      "Planned and executed >200 user interviews & usability tests",
      "Mapped adaptive learning journeys and micro‑credential flows",
      "Created & maintained a 400+ component design system shared across web & mobile",
      "Collaborated with ML team to surface explainable AI recommendations",
      "Presented design roadmap & KPIs to C‑suite and investors"
    ],

    achievements: [
      {
        title: "Engagement Spike",
        description: "Redesigned dashboard & content discovery",
        impact: "+65% daily active users, +45% session duration",
        metrics: "65% DAU ↑, 45% SD ↑",
        icon: "📈"
      },
      {
        title: "Funding Milestone",
        description: "Design storytelling helped secure Google for Startups grant & $2 M Series A",
        metrics: "$2 M raised",
        icon: "💰"
      },
      {
        title: "Design System Roll‑out",
        description: "Unified brand & product visuals across 15 features",
        impact: "Cut dev rework by 40%",
        metrics: "40% dev effort ↓",
        icon: "🎨"
      }
    ],

    skills: ["UX Strategy","UI Design","Design Systems","Usability Testing","ML UX"],
    tools: ["Figma","Adobe XD","Maze","Hotjar","Mixpanel","Jira","Confluence"],

    learnings: [
      "Advanced ML explainability in consumer products",
      "Data‑driven prioritisation via experiment analysis",
      "Scaling design culture in a fast‑growing startup"
    ],

    challenges: [
      {
        problem: "Making ML recommendations transparent & trustworthy",
        solution: "Developed progressive disclosure patterns with contextual tips",
        outcome: "User trust score 92% in post‑launch survey",
        skillsUsed: ["Information Architecture","Content Design","A/B Testing"]
      }
    ],

    teamSize: "3‑person product squad",
    reportingStructure: "Reported to CEO; mentored 2 junior designers",

    collaborations: ["ML Engineers","Product Managers","Frontend Devs","Data Scientists","Content Strategists"],

    metrics: [
      { label: "DAU Growth", value: "+65%", description: "Increase after redesign", category: "user", icon: "👥" },
      { label: "Dev Effort Saved", value: "–40%", description: "Via design system", category: "technical", icon: "🛠️" }
    ],

    promotions: [
      { fromTitle: "UX/UI Designer", toTitle: "Senior UX/UI Designer", date: "2024-01-01", reason: "Leadership in design system & ML UX" }
    ],

    recognitions: ["Employee of the Quarter Q3 2024","Best Design Innovation Award 2023"]
  },
  {
    id: "qoohoo",
    title: "Product Designer (Contract)",
    company: "Qoohoo",
    companyWebsite: "https://qoohoo.in",
    dateRange: "Jan 2022 – Apr 2022",
    startDate: "2022-01-01",
    endDate: "2022-04-30",
    location: "Bangalore, India",
    employmentType: "contract",
    status: "past",
    companySize: "30–50 employees",
    industry: "Creator Economy & FinTech",

    description: "Designed monetisation and community tools that boosted creator onboarding and revenue streams in the MVP stage.",
    longDescription: "Joined Qoohoo's lean product team during pre‑seed to craft UX flows for digital product sales, subscription tiers, and community engagement. Focused on modular component architecture to enable rapid iteration while maintaining cohesive brand expression.",

    logo: "https://res.cloudinary.com/danxs1gx7/image/upload/v1751389892/qoohoo-logo_wtu4al.jpg",

    responsibilities: [
      "Mapped end‑to‑end monetisation journeys for creators",
      "Created high‑fidelity prototypes of storefront & paywall experiences",
      "Collaborated with growth team on onboarding experiments",
      "Set up mini design system ensuring scalability beyond MVP"
    ],

    achievements: [
      { title: "Onboarding Lift", description: "Simplified registration flow", impact: "+25% conversion", metrics: "25% ↑", icon: "🚀" },
      { title: "Component Library", description: "Built 120‑component Figma library", impact: "Accelerated dev by ~2 weeks per feature", icon: "📚" }
    ],

    skills: ["UX Flows","Visual Design","Conversion Optimisation"],
    tools: ["Figma","Framer","Amplitude","Slack"],

    learnings: ["Lean startup experimentation","Payment UX nuances for Indian market"],

    challenges: [
      { problem: "High drop‑off at paywall", solution: "Iterated copy and trust badges", outcome: "Drop‑off –18%", skillsUsed: ["Copywriting","A/B Testing"] }
    ],

    collaborations: ["Founders","Frontend Devs","Growth Marketers"],

    metrics: [
      { label: "Onboarding Conversion", value: "+25%", description: "After flow revamp", category: "business", icon: "✨" }
    ]
  },
  {
    id: "richpanel",
    title: "UX/UI Designer",
    company: "Richpanel",
    companyWebsite: "https://richpanel.com",
    dateRange: "Feb 2020 – Jan 2022",
    startDate: "2020-02-01",
    endDate: "2022-01-31",
    location: "Mumbai, India",
    employmentType: "full-time",
    status: "past",
    companySize: "1-12 employees",
    industry: "SaaS – E‑commerce Support",

    description: "Designed self‑service live chat that automated up to 70% of tickets and cut agent workload by 30% across 1 K+ customer stores.",
    longDescription: "At Richpanel I led UX for flagship support automation features, from customer research through prototyping and handoff. I introduced scalable design systems adopted across web & mobile, constantly iterating via analytics and agent feedback to reduce average handling time and improve CSAT.",

    logo: "https://res.cloudinary.com/danxs1gx7/image/upload/v1751389894/richpanel-logo_jdoawk.jpg",

    responsibilities: [
      "Conducted contextual inquiry with support agents and merchants",
      "Designed conversational flows & UI for live chat + self‑service module",
      "Created multi‑platform design system of 300 components",
      "Partnered with engineering to ensure pixel‑perfect React implementation"
    ],

    achievements: [
      { title: "Ticket Automation", description: "Self‑service flows resolved 40–70% of repetitive queries", impact: "Agent AHT –30%", icon: "🤖" },
      { title: "Design System Roll‑out", description: "Unified look across web & mobile", impact: "Dev rework –25%", icon: "🎨" }
    ],

    skills: ["Conversation Design","Design Systems","Agent Tooling"],
    tools: ["Figma","Zeplin","Hotjar","FullStory","Jira"],

    learnings: ["Conversational UX","SaaS growth metrics","Collaboration with globally distributed teams"],

    challenges: [
      { problem: "High bounce in chat widget", solution: "Introduced contextual FAQs & smart intent detection", outcome: "Bounce –22%", skillsUsed: ["UX Writing","Analytics"] }
    ],

    collaborations: ["Product Managers","Backend Devs","QA","Customer Success"],

    metrics: [
      { label: "Ticket Deflection", value: "40–70%", description: "% queries handled by automation", category: "performance", icon: "📉" },
      { label: "AHT Reduction", value: "–30%", description: "Average Handling Time", category: "team", icon: "⏱️" }
    ]
  },
  {
    id: "early-startups",
    title: "Product Designer (Multiple Startups)",
    company: "Various Early‑Stage Startups",
    dateRange: "Aug 2018 – Jan 2020",
    startDate: "2018-08-01",
    endDate: "2020-01-31",
    location: "Pune & Gurgaon, India",
    employmentType: "full-time",
    status: "past",
    companySize: "1–20 employees",
    industry: "AgriTech, IoT, EdTech",

    description: "Led UI/UX for smart‑farming dashboards, IoT monitoring, and ed‑tech mobile apps in seed‑stage environments.",
    longDescription: "Wore multiple hats across design, prototyping, client demos, and front‑end tweaks. Rapidly iterated features based on founder feedback and tight resource constraints, laying the groundwork for scalable design culture in fledgling teams.",

    logo: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=200&h=200&fit=crop&crop=center",

    responsibilities: [
      "Gathered requirements directly from founders and pilot customers",
      "Sketched information‑dense dashboards for IoT sensor data",
      "Designed onboarding & engagement loops for K‑12 learning app",
      "Built interactive prototypes for investor demos (Framer)"
    ],

    achievements: [
      { title: "Investor Demo Success", description: "Prototypes helped secure seed funding for 2 startups", icon: "💡" }
    ],

    skills: ["Rapid Prototyping","Visual Design","Client Communication"],
    tools: ["Sketch","Framer","Illustrator","InVision"],

    learnings: ["End‑to‑end product lifecycle in resource‑constrained settings"],

    challenges: [
      { problem: "No formal research budget", solution: "DIY guerrilla testing & WhatsApp surveys", outcome: "Identified usability issues early", skillsUsed: ["User Research","Creativity"] }
    ],

    collaborations: ["Founders","Freelance Developers","Early Adopters"],

    metrics: [
      { label: "Seed Funding Raised", value: "₹1.2 Cr", description: "Across 2 startups where prototypes were showcased", category: "business", icon: "📊" }
    ]
  }
];

// Helper functions for data access
export const getCurrentExperience = (): WorkExperience | undefined => {
  return workExperienceData.find(exp => exp.status === 'current');
};

export const getPastExperiences = (): WorkExperience[] => {
  return workExperienceData.filter(exp => exp.status === 'past').sort((a, b) => 
    new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
  );
};

export const getExperienceById = (id: string): WorkExperience | undefined => {
  return workExperienceData.find(exp => exp.id === id);
};

export const getTotalYearsExperience = (): number => {
  const startDate = new Date(workExperienceData[workExperienceData.length - 1].startDate);
  const endDate = new Date();
  return Math.floor((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 365));
};

export const getAllSkills = (): string[] => {
  const allSkills = workExperienceData.flatMap(exp => exp.skills);
  return [...new Set(allSkills)].sort();
};

export const getCompanyCount = (): number => {
  return workExperienceData.length;
};

// Summary statistics
export const getExperienceStats = () => {
  const totalYears = getTotalYearsExperience();
  const totalCompanies = getCompanyCount();
  const totalSkills = getAllSkills().length;
  const totalAchievements = workExperienceData.reduce((sum, exp) => sum + exp.achievements.length, 0);
  
  return {
    totalYears,
    totalCompanies,
    totalSkills,
    totalAchievements,
    currentRole: getCurrentExperience()?.title || 'Available for opportunities'
  };
};