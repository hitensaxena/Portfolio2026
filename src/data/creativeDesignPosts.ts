/**
 * =========================================================================
 * CREATIVE DESIGN POSTS - MAIN INDEX FILE
 * =========================================================================
 * Creative design projects, artwork, illustrations, and branding work
 * 
 * This file serves as the main entry point for creative design project data.
 * Individual project data is organized in separate files within the 
 * /data/creativeDesignProjects/ directory for better maintainability.
 */

import { CreativeDesignPost } from './portfolioTypes';

// Import individual creative design project files
import { fintechBrandingProject } from './creativeDesignProjects/fintech-branding';
import { appIconSeriesProject } from './creativeDesignProjects/app-icon-series';
import { typographyPostersProject } from './creativeDesignProjects/typography-posters';
import { packagingDesignProject } from './creativeDesignProjects/packaging-design';

/**
 * =========================================================================
 * HELPER FUNCTIONS FOR CREATIVE DESIGN PROJECTS
 * =========================================================================
 */

/**
 * Get creative design project by ID
 */
export const getCreativeProjectById = (id: string): CreativeDesignPost | undefined => {
  return creativeDesignPosts.find(project => project.id === id);
};

/**
 * Get creative design projects by category
 */
export const getCreativeProjectsByCategory = (category: string): CreativeDesignPost[] => {
  return creativeDesignPosts.filter(project => 
    project.categoryTag.toLowerCase().includes(category.toLowerCase())
  );
};

/**
 * Get creative design projects by year
 */
export const getCreativeProjectsByYear = (year: number): CreativeDesignPost[] => {
  return creativeDesignPosts.filter(project => project.year === year);
};

/**
 * Get creative design projects by status
 */
export const getCreativeProjectsByStatus = (status: 'completed' | 'in-progress' | 'concept'): CreativeDesignPost[] => {
  return creativeDesignPosts.filter(project => project.status === status);
};

/**
 * Get creative design projects by client type
 */
export const getCreativeProjectsByClientType = (clientType: string): CreativeDesignPost[] => {
  return creativeDesignPosts.filter(project => 
    project.creativeBrief.clientType === clientType
  );
};

/**
 * Get creative design projects by design tool
 */
export const getCreativeProjectsByTool = (tool: string): CreativeDesignPost[] => {
  return creativeDesignPosts.filter(project =>
    project.designTools.some(designTool => 
      designTool.toLowerCase().includes(tool.toLowerCase())
    ) || 
    (project.toolsUsed && project.toolsUsed.some(legacyTool => 
      legacyTool.toLowerCase().includes(tool.toLowerCase())
    ))
  );
};

/**
 * Sort creative design projects by various criteria
 */
export const sortCreativeProjects = (
  projects: CreativeDesignPost[], 
  sortBy: 'year' | 'title' | 'category',
  order: 'asc' | 'desc' = 'desc'
): CreativeDesignPost[] => {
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
 * Search creative design projects by title, description, or tags
 */
export const searchCreativeProjects = (query: string): CreativeDesignPost[] => {
  const lowercaseQuery = query.toLowerCase();
  return creativeDesignPosts.filter(project =>
    project.title.toLowerCase().includes(lowercaseQuery) ||
    project.description.toLowerCase().includes(lowercaseQuery) ||
    project.subtitle.toLowerCase().includes(lowercaseQuery) ||
    project.categoryTag.toLowerCase().includes(lowercaseQuery) ||
    project.designTools.some(tool => tool.toLowerCase().includes(lowercaseQuery)) ||
    (project.toolsUsed && project.toolsUsed.some(tool => tool.toLowerCase().includes(lowercaseQuery)))
  );
};

/**
 * Get featured creative design projects (completed projects sorted by year)
 */
export const getFeaturedCreativeProjects = (): CreativeDesignPost[] => {
  return creativeDesignPosts
    .filter(project => project.status === 'completed')
    .sort((a, b) => b.year - a.year)
    .slice(0, 3);
};

/**
 * Get creative design projects by visual style mood
 */
export const getCreativeProjectsByMood = (mood: string): CreativeDesignPost[] => {
  return creativeDesignPosts.filter(project =>
    project.visualElements.visualStyle.mood.toLowerCase().includes(mood.toLowerCase())
  );
};

/**
 * Get creative design projects with recognition/awards
 */
export const getAwardedCreativeProjects = (): CreativeDesignPost[] => {
  return creativeDesignPosts.filter(project => 
    project.recognition && project.recognition.length > 0
  );
};

/**
 * Calculate creative design project metrics and statistics
 */
export const getCreativeProjectMetrics = () => {
  const totalProjects = creativeDesignPosts.length;
  const completedProjects = getCreativeProjectsByStatus('completed').length;
  const inProgressProjects = getCreativeProjectsByStatus('in-progress').length;
  const conceptProjects = getCreativeProjectsByStatus('concept').length;
  
  // Client type distribution
  const clientTypeCount = new Map<string, number>();
  creativeDesignPosts.forEach(project => {
    const clientType = project.creativeBrief.clientType;
    clientTypeCount.set(clientType, (clientTypeCount.get(clientType) || 0) + 1);
  });
  
  // Design tools popularity
  const toolsCount = new Map<string, number>();
  creativeDesignPosts.forEach(project => {
    project.designTools.forEach(tool => {
      toolsCount.set(tool, (toolsCount.get(tool) || 0) + 1);
    });
    // Include legacy tools for backward compatibility
    if (project.toolsUsed) {
      project.toolsUsed.forEach(tool => {
        toolsCount.set(tool, (toolsCount.get(tool) || 0) + 1);
      });
    }
  });
  
  // Category distribution
  const categoryCount = new Map<string, number>();
  creativeDesignPosts.forEach(project => {
    categoryCount.set(project.categoryTag, (categoryCount.get(project.categoryTag) || 0) + 1);
  });
  
  // Recognition count
  const recognizedProjects = getAwardedCreativeProjects().length;
  
  return {
    totalProjects,
    completedProjects,
    inProgressProjects,
    conceptProjects,
    completionRate: Math.round((completedProjects / totalProjects) * 100),
    recognizedProjects,
    topClientTypes: Array.from(clientTypeCount.entries())
      .sort(([,a], [,b]) => b - a)
      .slice(0, 3),
    topDesignTools: Array.from(toolsCount.entries())
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5),
    topCategories: Array.from(categoryCount.entries())
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5),
    projectsByYear: creativeDesignPosts.reduce((acc, project) => {
      acc[project.year] = (acc[project.year] || 0) + 1;
      return acc;
    }, {} as Record<number, number>)
  };
};

/**
 * =========================================================================
 * CREATIVE DESIGN PROJECTS DATA
 * =========================================================================
 * Combined array of all creative design project data
 */
export const creativeDesignPosts: CreativeDesignPost[] = [
  fintechBrandingProject,
  appIconSeriesProject,
  typographyPostersProject,
  packagingDesignProject,
];

export default creativeDesignPosts;