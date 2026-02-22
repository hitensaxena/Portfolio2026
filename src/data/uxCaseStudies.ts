/**
 * =========================================================================
 * UX CASE STUDIES - MAIN INDEX FILE
 * =========================================================================
 * Types, definitions, helper functions, and project data imports
 * 
 * This file serves as the main entry point for UX case studies data.
 * Individual project data is organized in separate files within the 
 * /data/uxCaseStudies/ directory for better maintainability.
 */

import { UXCaseStudy } from './portfolioTypes';

// Import individual case study projects
import { aiLearningPlatformCaseStudy } from './uxCaseStudies/ai-learning-platform';
import { selfServiceChatCaseStudy } from './uxCaseStudies/self-service-chat';
import { multichannelHelpdeskCaseStudy } from './uxCaseStudies/multichannel-helpdesk';
import { aiResearchAssistantCaseStudy } from './uxCaseStudies/ai-research-assistant';

/**
 * =========================================================================
 * HELPER FUNCTIONS FOR UX CASE STUDIES
 * =========================================================================
 */

/**
 * Get case study by ID
 */
export const getCaseStudyById = (id: string): UXCaseStudy | undefined => {
  return uxCaseStudies.find(study => study.id === id);
};

/**
 * Get case studies by client
 */
export const getCaseStudiesByClient = (client: string): UXCaseStudy[] => {
  return uxCaseStudies.filter(study => 
    study.client.toLowerCase().includes(client.toLowerCase())
  );
};

/**
 * Get case studies by year
 */
export const getCaseStudiesByYear = (year: number): UXCaseStudy[] => {
  return uxCaseStudies.filter(study => study.year === year);
};

/**
 * Get case studies by status
 */
export const getCaseStudiesByStatus = (status: 'completed' | 'in-progress' | 'concept'): UXCaseStudy[] => {
  return uxCaseStudies.filter(study => study.status === status);
};

/**
 * Sort case studies by various criteria
 */
export const sortCaseStudies = (
  studies: UXCaseStudy[], 
  sortBy: 'year' | 'title' | 'client',
  order: 'asc' | 'desc' = 'desc'
): UXCaseStudy[] => {
  return [...studies].sort((a, b) => {
    let comparison = 0;
    
    switch (sortBy) {
      case 'year':
        comparison = a.year - b.year;
        break;
      case 'title':
        comparison = a.title.localeCompare(b.title);
        break;
      case 'client':
        comparison = a.client.localeCompare(b.client);
        break;
    }
    
    return order === 'asc' ? comparison : -comparison;
  });
};

/**
 * Filter case studies by search query
 */
export const searchCaseStudies = (query: string): UXCaseStudy[] => {
  const lowercaseQuery = query.toLowerCase();
  return uxCaseStudies.filter(study =>
    study.title.toLowerCase().includes(lowercaseQuery) ||
    study.client.toLowerCase().includes(lowercaseQuery) ||
    study.subtitle.toLowerCase().includes(lowercaseQuery) ||
    study.overview.toLowerCase().includes(lowercaseQuery)
  );
};

/**
 * Get featured case studies (can be expanded with featured flag)
 */
export const getFeaturedCaseStudies = (): UXCaseStudy[] => {
  // For now, return completed studies sorted by year
  return getCaseStudiesByStatus('completed').slice(0, 3);
};

/**
 * Calculate total metrics across all case studies
 */
export const getCaseStudyMetrics = () => {
  const totalStudies = uxCaseStudies.length;
  const completedStudies = getCaseStudiesByStatus('completed').length;
  const uniqueClients = new Set(uxCaseStudies.map(study => study.client)).size;
  const totalYears = new Set(uxCaseStudies.map(study => study.year)).size;
  
  return {
    totalStudies,
    completedStudies,
    uniqueClients,
    totalYears,
    completionRate: Math.round((completedStudies / totalStudies) * 100)
  };
};

/**
 * =========================================================================
 * UX CASE STUDIES DATA
 * =========================================================================
 * Combined array of all case study projects
 */
export const uxCaseStudies: UXCaseStudy[] = [
  aiLearningPlatformCaseStudy,
  selfServiceChatCaseStudy,
  multichannelHelpdeskCaseStudy,
  aiResearchAssistantCaseStudy,
];