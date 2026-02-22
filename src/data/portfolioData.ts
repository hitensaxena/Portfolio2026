import { UXCaseStudy, FrontendProject, CreativeDesignPost, AutomationProject, Experiment } from './portfolioTypes';
import { uxCaseStudies } from './uxCaseStudies';
import { frontendProjects } from './frontendProjects';
import { creativeDesignPosts } from './creativeDesignPosts';
import { automationProjects } from './automationProjects';
import { experiments } from './experiments';

// Portfolio categories configuration
export const portfolioCategories = [
  {
    id: 'ux-ui-design',
    title: 'UX/UI Design',
    description: 'User-centered design solutions with research-driven insights',
    icon: '🎨',
    count: uxCaseStudies.length,
    gradient: 'from-blue-500 to-purple-600'
  },
  {
    id: 'frontend-development',
    title: 'Frontend Development',
    description: 'Modern web applications built with cutting-edge technologies',
    icon: '💻',
    count: frontendProjects.length,
    gradient: 'from-green-500 to-blue-500'
  },
  {
    id: 'creative-design',
    title: 'Creative Design',
    description: 'Visual storytelling through brand identity and digital art',
    icon: '🎭',
    count: creativeDesignPosts.length,
    gradient: 'from-orange-500 to-pink-500'
  },
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    description: 'Intelligent systems that streamline workflows and boost productivity',
    icon: '🤖',
    count: automationProjects.length,
    gradient: 'from-cyan-500 to-blue-600'
  },
  {
    id: 'code-experiments',
    title: 'Code Experiments',
    description: 'Interactive demos exploring modern web technologies',
    icon: '🧪',
    count: experiments.length,
    gradient: 'from-indigo-500 to-purple-600'
  }
];

// Project category types for the modal system
export type ProjectCategory = 'ux-ui' | 'frontend' | 'creative' | 'ai-automation' | 'experiments';

// Union type for all portfolio project types
export type PortfolioProject = UXCaseStudy | FrontendProject | CreativeDesignPost | AutomationProject | Experiment;

// Type-safe portfolio entry interface
export interface PortfolioEntry {
  type: 'ux-case-study' | 'frontend-project' | 'creative-design' | 'automation' | 'experiment';
  data: UXCaseStudy | FrontendProject | CreativeDesignPost | AutomationProject | Experiment;
}

// Get projects by category (matching the expected function signature)
export function getProjectsByCategory(category: ProjectCategory): PortfolioProject[] {
  switch (category) {
    case 'ux-ui':
      return uxCaseStudies;
    case 'frontend':
      return frontendProjects;
    case 'creative':
      return creativeDesignPosts;
    case 'ai-automation':
      return automationProjects;
    case 'experiments':
      return experiments;
    default:
      return [];
  }
}

// Get portfolio entry by ID with type safety
export function getPortfolioEntry(projectId: string, categoryId?: string): PortfolioEntry | null {
  // Search in UX case studies
  const uxProject = uxCaseStudies.find(project => project.id === projectId);
  if (uxProject) {
    return { type: 'ux-case-study', data: uxProject };
  }

  // Search in frontend projects
  const frontendProject = frontendProjects.find(project => project.id === projectId);
  if (frontendProject) {
    return { type: 'frontend-project', data: frontendProject };
  }

  // Search in creative design posts
  const creativeProject = creativeDesignPosts.find(project => project.id === projectId);
  if (creativeProject) {
    return { type: 'creative-design', data: creativeProject };
  }

  // Search in automation projects
  const automationProject = automationProjects.find(project => project.id === projectId);
  if (automationProject) {
    return { type: 'automation', data: automationProject };
  }

  // Search in experiments
  const experiment = experiments.find(project => project.id === projectId);
  if (experiment) {
    return { type: 'experiment', data: experiment };
  }

  return null;
}

// Get all portfolio entries
export function getAllPortfolioEntries(): PortfolioEntry[] {
  return [
    ...uxCaseStudies.map(project => ({ type: 'ux-case-study' as const, data: project })),
    ...frontendProjects.map(project => ({ type: 'frontend-project' as const, data: project })),
    ...creativeDesignPosts.map(project => ({ type: 'creative-design' as const, data: project })),
    ...automationProjects.map(project => ({ type: 'automation' as const, data: project })),
    ...experiments.map(project => ({ type: 'experiment' as const, data: project }))
  ];
}

// Get portfolio entries by category
export function getPortfolioEntriesByCategory(categoryId: string): PortfolioEntry[] {
  switch (categoryId) {
    case 'ux-ui-design':
      return uxCaseStudies.map(project => ({ type: 'ux-case-study' as const, data: project }));
    case 'frontend-development':
      return frontendProjects.map(project => ({ type: 'frontend-project' as const, data: project }));
    case 'creative-design':
      return creativeDesignPosts.map(project => ({ type: 'creative-design' as const, data: project }));
    case 'ai-automation':
      return automationProjects.map(project => ({ type: 'automation' as const, data: project }));
    case 'code-experiments':
      return experiments.map(project => ({ type: 'experiment' as const, data: project }));
    default:
      return [];
  }
}

// Portfolio statistics
export const portfolioStats = {
  totalProjects: uxCaseStudies.length + frontendProjects.length + creativeDesignPosts.length + 
                 automationProjects.length + experiments.length,
  totalCategories: portfolioCategories.length,
  completedProjects: [
    ...uxCaseStudies.filter(p => p.status === 'completed'),
    ...frontendProjects.filter(p => p.status === 'completed'),
    ...creativeDesignPosts.filter(p => p.status === 'completed'),
    ...automationProjects.filter(p => p.status === 'completed'),
    ...experiments.filter(p => p.status === 'completed')
  ].length
};

// Export individual data sources for direct use
export { 
  uxCaseStudies, 
  frontendProjects, 
  creativeDesignPosts, 
  automationProjects, 
  experiments 
};