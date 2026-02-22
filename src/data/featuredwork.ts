/**
 * =========================================================================
 * FEATURED WORK SYSTEM - TYPES, INTERFACES & HELPER FUNCTIONS
 * =========================================================================
 *
 * Main configuration file for the professional startup projects system
 * Contains all type definitions, interfaces, and helper functions
 * Individual project data is stored in separate files under /data/featuredwork/
 *
 * =========================================================================
 */

// =========================================================================
// 📊 TYPE DEFINITIONS FOR PROFESSIONAL PROJECTS
// =========================================================================

export interface CompanyContext {
  name: string;
  logo?: string;
  industry: string;
  stage: 'Seed' | 'Series A' | 'Series B' | 'Series C+' | 'Growth' | 'Startup';
  teamSize: string;
  funding?: string;
  description: string;
  location?: string;
  website?: string;
}

export interface ProfessionalRole {
  title: string;
  duration: string;
  type: 'Full-time' | 'Contract' | 'Freelance' | 'Consultant';
  seniority: 'Senior' | 'Lead' | 'Principal' | 'Solo';
  responsibilities: string[];
  keyContributions: string[];
  stakeholders: string[];
  teamCollaboration: string[];
}

export interface DesignProcess {
  phase: string;
  duration: string;
  activities: string[];
  deliverables: string[];
  methods: string[];
  tools: string[];
  challenges?: string[];
  outcomes?: string[];
}

export interface BusinessMetric {
  metric: string;
  before: string;
  after: string;
  improvement: string;
  timeframe: string;
  context: string;
  category: 'User Engagement' | 'Business Growth' | 'Operational Efficiency' | 'Product Quality';
}

export interface UserResearch {
  method: string;
  participants: string;
  keyFindings: string[];
  businessImpact: string;
  insights: string[];
}

export interface TechnicalCollaboration {
  aspect: string;
  challenge: string;
  designSolution: string;
  technicalImplementation: string;
  outcome: string;
  stakeholders: string[];
  toolsUsed: string[];
}

export interface ProjectOutcome {
  category: 'User Experience' | 'Business Impact' | 'Technical Achievement' | 'Team Growth';
  description: string;
  metrics?: string[];
  recognition?: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  description: string; // Brief overview for cards
  longDescription?: string; // Detailed description for modal
  
  // Project Classification
  category: "ux-ui" | "frontend" | "fullstack" | "mobile" | "ai-automation";
  status: "completed" | "in-progress" | "concept";
  year: number;
  featured: boolean;
  priority: number; // 1-10, higher = more important
  
  // Professional Context
  company: CompanyContext;
  role: ProfessionalRole;
  
  // Project Scope & Context
  projectDuration: string;
  projectScope: string[];
  problemStatement: string;
  objectives: string[];
  targetUsers: string[];
  constraints: string[];
  
  // Design Process & Methodology
  designProcess: DesignProcess[];
  userResearch: UserResearch[];
  designPrinciples: string[];
  
  // Business Impact & Results
  businessMetrics: BusinessMetric[];
  projectOutcomes: ProjectOutcome[];
  userImpact: string[];
  businessValue: string[];
  
  // Technical & Collaboration
  technicalCollaboration: TechnicalCollaboration[];
  crossFunctionalWork: string[];
  
  // Visual Assets
  thumbnail: { src: string; alt: string; placeholder?: string };
  image: { src: string; alt: string; placeholder?: string };
  gallery?: {
    src: string;
    alt: string;
    caption?: string;
    type?: 'wireframe' | 'mockup' | 'flow' | 'research' | 'final' | 'prototype';
  }[];
  
  // Professional Development
  keyLearnings: string[];
  challenges: string[];
  accomplishments: string[];
  recognition?: string[];
  
  // Legacy Support (for existing components)
  client?: string;
  industry?: string;
  duration: string;
  teamSize: number;
  myRole: string[];
  problemsStudied: string[];
  solutionsDelivered: string[];
  keyResults: {
    label: string;
    value: string;
    description?: string;
  }[];
  metrics?: {
    label: string;
    value: string;
    description?: string;
  }[];
  technologies?: string[];
  learningsAndReflections: {
    learned: string[];
    wouldDoDifferently: string[];
  };
  
  // External Resources
  externalLinks: {
    liveProject?: string;
    figmaDesign?: string;
    githubRepo?: string;
    caseStudyPDF?: string;
    behanceProject?: string;
    demoVideo?: string;
    companyWebsite?: string;
    productPage?: string;
  };
  
  // SEO & Search
  tags: string[];
  keywords: string[];
}

export interface FeaturedWorkSection {
  title: string;
  subtitle: string;
  description: string;
  cta: {
    label: string;
    href: string;
  };
  projects: FeaturedProject[];
}

// =========================================================================
// 📊 PROJECT IMPORTS - Import all individual project files
// =========================================================================

// Import individual project files
import { learntubePlatformProject } from './featuredwork/learntube-personalise';
import { richpanelHelpdeskProject } from './featuredwork/richpanel-multichannel-helpdesk';
import { richpanelSelfServiceProject } from './featuredwork/richpanel-self-service';
import { contentMonetisationProject } from './featuredwork/content-monetisation';

// Combine all projects
const FEATURED_PROJECTS: FeaturedProject[] = [
  learntubePlatformProject,
  richpanelHelpdeskProject,
  richpanelSelfServiceProject,
  contentMonetisationProject,
];

// =========================================================================
// 📊 HELPER FUNCTIONS
// =========================================================================

export const getFeaturedWorkContent = (): FeaturedWorkSection => {
  return {
    title: "Featured Work",
    subtitle: "Professional Projects & Achievements",
    description: "Showcasing impactful design work from startup environments, focusing on user-centered design that drives business growth and exceptional user experiences.",
    cta: {
      label: "View All Projects",
      href: "/portfolio"
    },
    projects: FEATURED_PROJECTS
  };
};

export const getFeaturedProjects = (): FeaturedProject[] => {
  return FEATURED_PROJECTS.filter(project => project.featured);
};

export const getProjectsByCategory = (category: FeaturedProject['category']): FeaturedProject[] => {
  return FEATURED_PROJECTS.filter(project => project.category === category);
};

export const getProjectsByCompanyStage = (stage: CompanyContext['stage']): FeaturedProject[] => {
  return FEATURED_PROJECTS.filter(project => project.company.stage === stage);
};

export const getProjectById = (id: string): FeaturedProject | undefined => {
  return FEATURED_PROJECTS.find(project => project.id === id);
};

export const getProjectsByPriority = (minPriority: number = 8): FeaturedProject[] => {
  return FEATURED_PROJECTS.filter(project => project.priority >= minPriority)
    .sort((a, b) => b.priority - a.priority);
};

export const getProjectsByYear = (year: number): FeaturedProject[] => {
  return FEATURED_PROJECTS.filter(project => project.year === year);
};

// Business Intelligence Functions
export const getProjectMetrics = () => {
  const totalProjects = FEATURED_PROJECTS.length;
  const completedProjects = FEATURED_PROJECTS.filter(p => p.status === 'completed').length;
  const avgRating = FEATURED_PROJECTS.reduce((acc, p) => {
    const rating = p.businessMetrics.find(m => m.metric.includes('Rating') || m.metric.includes('Satisfaction'));
    if (rating) {
      const numericRating = parseFloat(rating.after.split('/')[0]);
      return acc + (isNaN(numericRating) ? 0 : numericRating);
    }
    return acc;
  }, 0) / FEATURED_PROJECTS.length;

  return {
    totalProjects,
    completedProjects,
    avgRating: avgRating.toFixed(1),
    companiesWorkedWith: [...new Set(FEATURED_PROJECTS.map(p => p.company.name))].length,
    totalUsers: FEATURED_PROJECTS.reduce((acc, p) => {
      const userMetric = p.businessMetrics.find(m => m.metric.includes('Users') || m.metric.includes('Active'));
      if (userMetric) {
        const users = userMetric.after.replace(/[^\d]/g, '');
        return acc + (parseInt(users) || 0);
      }
      return acc;
    }, 0)
  };
};

// Export all projects for direct access if needed
export const getAllFeaturedProjects = (): FeaturedProject[] => {
  return FEATURED_PROJECTS;
};

// Export individual projects for direct import
export {
  learntubePlatformProject,
  richpanelHelpdeskProject,
  richpanelSelfServiceProject,
  contentMonetisationProject,
};