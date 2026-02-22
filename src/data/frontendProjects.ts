/**
 * =========================================================================
 * FRONTEND PROJECTS - MAIN INDEX FILE
 * =========================================================================
 * Designer-focused frontend development projects with AI assistance
 * 
 * This file serves as the main entry point for frontend project data.
 * Individual project data is organized in separate files within the 
 * /data/frontendProjects/ directory for better maintainability.
 */

import { FrontendProject } from './portfolioTypes';

// Import individual frontend project files
import { aiResearchAssistantProject } from './frontendProjects/ai-research-assistant-frontend';
import { aiPathFinderProject } from './frontendProjects/ai-path-finder';
import { crowProject } from './frontendProjects/crow';
import { nextjsAgencyProject } from './frontendProjects/nextjs-agency-landing';
import { ciphCodeProject } from './frontendProjects/ciphcode';

/**
 * =========================================================================
 * HELPER FUNCTIONS FOR FRONTEND PROJECTS
 * =========================================================================
 */

/**
 * Get frontend project by ID
 */
export const getFrontendProjectById = (id: string): FrontendProject | undefined => {
  return frontendProjects.find(project => project.id === id);
};

/**
 * Get frontend projects by category
 */
export const getFrontendProjectsByCategory = (category: string): FrontendProject[] => {
  return frontendProjects.filter(project => 
    project.categoryTag.toLowerCase().includes(category.toLowerCase())
  );
};

/**
 * Get frontend projects by year
 */
export const getFrontendProjectsByYear = (year: number): FrontendProject[] => {
  return frontendProjects.filter(project => project.year === year);
};

/**
 * Get frontend projects by status
 */
export const getFrontendProjectsByStatus = (status: 'completed' | 'in-progress' | 'concept'): FrontendProject[] => {
  return frontendProjects.filter(project => project.status === status);
};

/**
 * Get frontend projects by AI tool usage
 */
export const getFrontendProjectsByAITool = (toolName: string): FrontendProject[] => {
  return frontendProjects.filter(project => 
    project.aiToolsUsed.some(tool => 
      tool.tool.toLowerCase().includes(toolName.toLowerCase())
    )
  );
};

/**
 * Get frontend projects by tech stack
 */
export const getFrontendProjectsByTech = (technology: string): FrontendProject[] => {
  return frontendProjects.filter(project =>
    project.techStack.some(tech => 
      tech.toLowerCase().includes(technology.toLowerCase())
    )
  );
};

/**
 * Sort frontend projects by various criteria
 */
export const sortFrontendProjects = (
  projects: FrontendProject[], 
  sortBy: 'year' | 'title' | 'category',
  order: 'asc' | 'desc' = 'desc'
): FrontendProject[] => {
  return [...projects].sort((a, b) => {
    let comparison = 0;
    
    switch (sortBy) {
      case 'year':
        comparison = a.year - b.year;
        break;
      case 'title':
        comparison = a.title.localeCompare(b.title);
        break;
      case 'category':
        comparison = a.categoryTag.localeCompare(b.categoryTag);
        break;
    }
    
    return order === 'asc' ? comparison : -comparison;
  });
};

/**
 * Search frontend projects by title, description, or tech stack
 */
export const searchFrontendProjects = (query: string): FrontendProject[] => {
  const lowercaseQuery = query.toLowerCase();
  return frontendProjects.filter(project =>
    project.title.toLowerCase().includes(lowercaseQuery) ||
    project.description.toLowerCase().includes(lowercaseQuery) ||
    project.subtitle.toLowerCase().includes(lowercaseQuery) ||
    project.techStack.some(tech => tech.toLowerCase().includes(lowercaseQuery)) ||
    project.features.some(feature => feature.toLowerCase().includes(lowercaseQuery))
  );
};

/**
 * Get featured frontend projects (completed projects with high performance)
 */
export const getFeaturedFrontendProjects = (): FrontendProject[] => {
  return frontendProjects
    .filter(project => project.status === 'completed')
    .sort((a, b) => b.year - a.year)
    .slice(0, 3);
};

/**
 * Get frontend projects with specific design tools
 */
export const getFrontendProjectsByDesignTool = (tool: string): FrontendProject[] => {
  return frontendProjects.filter(project =>
    project.designTools.some(designTool => 
      designTool.toLowerCase().includes(tool.toLowerCase())
    )
  );
};

/**
 * Calculate frontend project metrics and statistics
 */
export const getFrontendProjectMetrics = () => {
  const totalProjects = frontendProjects.length;
  const completedProjects = getFrontendProjectsByStatus('completed').length;
  const inProgressProjects = getFrontendProjectsByStatus('in-progress').length;
  const conceptProjects = getFrontendProjectsByStatus('concept').length;
  
  // AI tool usage statistics
  const aiToolsUsed = new Set<string>();
  frontendProjects.forEach(project => {
    project.aiToolsUsed.forEach(tool => aiToolsUsed.add(tool.tool));
  });
  
  // Tech stack popularity
  const techStackCount = new Map<string, number>();
  frontendProjects.forEach(project => {
    project.techStack.forEach(tech => {
      techStackCount.set(tech, (techStackCount.get(tech) || 0) + 1);
    });
  });
  
  // Design tools usage
  const designToolsCount = new Map<string, number>();
  frontendProjects.forEach(project => {
    project.designTools.forEach(tool => {
      designToolsCount.set(tool, (designToolsCount.get(tool) || 0) + 1);
    });
  });
  
  return {
    totalProjects,
    completedProjects,
    inProgressProjects,
    conceptProjects,
    completionRate: Math.round((completedProjects / totalProjects) * 100),
    aiToolsCount: aiToolsUsed.size,
    topTechStack: Array.from(techStackCount.entries())
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5),
    topDesignTools: Array.from(designToolsCount.entries())
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5),
    projectsByYear: frontendProjects.reduce((acc, project) => {
      acc[project.year] = (acc[project.year] || 0) + 1;
      return acc;
    }, {} as Record<number, number>)
  };
};

/**
 * =========================================================================
 * FRONTEND PROJECTS DATA
 * =========================================================================
 * Combined array of all frontend project data
 */
export const frontendProjects: FrontendProject[] = [
  aiResearchAssistantProject,
  aiPathFinderProject,
  crowProject,
  nextjsAgencyProject,
  ciphCodeProject,
];

export default frontendProjects;