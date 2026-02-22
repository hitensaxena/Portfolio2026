/**
 * =========================================================================
 * AI & AUTOMATION PROJECTS - MAIN INDEX FILE
 * =========================================================================
 * UI/UX Designer-focused workflow automation and AI integration projects
 * 
 * This file serves as the main entry point for AI & automation project data.
 * Individual project data is organized in separate files within the 
 * /data/AIAutomationProjects/ directory for better maintainability.
 */

import { AutomationProject } from './portfolioTypes';

// Import individual AI automation project files
import { aiDesignAssistantProject } from './AIAutomationProjects/ai-design-assistant';
import { leadGenerationAutomationProject } from './AIAutomationProjects/lead-generation-automation';
import { contentCreationWorkflowProject } from './AIAutomationProjects/content-creation-workflow';

/**
 * =========================================================================
 * HELPER FUNCTIONS FOR AI & AUTOMATION PROJECTS
 * =========================================================================
 */

/**
 * Get automation project by ID
 */
export const getAutomationProjectById = (id: string): AutomationProject | undefined => {
  return automationProjects.find(project => project.id === id);
};

/**
 * Get automation projects by category
 */
export const getAutomationProjectsByCategory = (category: string): AutomationProject[] => {
  return automationProjects.filter(project => 
    project.categoryTag.toLowerCase().includes(category.toLowerCase())
  );
};

/**
 * Get automation projects by year
 */
export const getAutomationProjectsByYear = (year: number): AutomationProject[] => {
  return automationProjects.filter(project => project.year === year);
};

/**
 * Get automation projects by status
 */
export const getAutomationProjectsByStatus = (status: 'completed' | 'in-progress' | 'concept'): AutomationProject[] => {
  return automationProjects.filter(project => project.status === status);
};

/**
 * Get automation projects by AI tool usage
 */
export const getAutomationProjectsByAITool = (toolName: string): AutomationProject[] => {
  return automationProjects.filter(project =>
    project.aiToolsUsed.some(tool => 
      tool.tool.toLowerCase().includes(toolName.toLowerCase())
    )
  );
};

/**
 * Get automation projects by automation level
 */
export const getAutomationProjectsByLevel = (level: 'Partial' | 'High' | 'Full'): AutomationProject[] => {
  return automationProjects.filter(project => 
    project.aiIntegration.automationLevel === level
  );
};

/**
 * Get automation projects by time savings
 */
export const getHighImpactAutomationProjects = (): AutomationProject[] => {
  return automationProjects.filter(project => {
    const timeSaving = parseFloat(project.workflowAnalysis.efficiencyGains.timeSaving.replace(/[^0-9.]/g, ''));
    return timeSaving >= 50; // Projects with 50%+ time savings
  });
};

/**
 * Sort automation projects by various criteria
 */
export const sortAutomationProjects = (
  projects: AutomationProject[], 
  sortBy: 'year' | 'title' | 'impact' | 'complexity',
  order: 'asc' | 'desc' = 'desc'
): AutomationProject[] => {
  return [...projects].sort((a, b) => {
    let comparison = 0;
    
    switch (sortBy) {
      case 'year':
        comparison = a.year - b.year;
        break;
      case 'title':
        comparison = a.title.localeCompare(b.title);
        break;
      case 'impact':
        const aImpact = parseFloat(a.workflowAnalysis.efficiencyGains.timeSaving.replace(/[^0-9.]/g, ''));
        const bImpact = parseFloat(b.workflowAnalysis.efficiencyGains.timeSaving.replace(/[^0-9.]/g, ''));
        comparison = aImpact - bImpact;
        break;
      case 'complexity':
        const complexityOrder = { 'Partial': 1, 'High': 2, 'Full': 3 };
        comparison = complexityOrder[a.aiIntegration.automationLevel] - complexityOrder[b.aiIntegration.automationLevel];
        break;
    }
    
    return order === 'asc' ? comparison : -comparison;
  });
};

/**
 * Search automation projects by title, description, or AI tools
 */
export const searchAutomationProjects = (query: string): AutomationProject[] => {
  const lowercaseQuery = query.toLowerCase();
  return automationProjects.filter(project =>
    project.title.toLowerCase().includes(lowercaseQuery) ||
    project.description.toLowerCase().includes(lowercaseQuery) ||
    project.subtitle.toLowerCase().includes(lowercaseQuery) ||
    project.toolsAndPlatforms.some(tool => tool.toLowerCase().includes(lowercaseQuery)) ||
    project.aiToolsUsed.some(ai => ai.tool.toLowerCase().includes(lowercaseQuery))
  );
};

/**
 * Get featured automation projects (high impact, completed projects)
 */
export const getFeaturedAutomationProjects = (): AutomationProject[] => {
  return getHighImpactAutomationProjects()
    .filter(project => project.status === 'completed')
    .sort((a, b) => b.year - a.year)
    .slice(0, 3);
};

/**
 * Get automation projects by workflow impact area
 */
export const getAutomationProjectsByWorkflowArea = (area: string): AutomationProject[] => {
  return automationProjects.filter(project =>
    project.designWorkflowImpact.designProcessChanges.some(change => 
      change.toLowerCase().includes(area.toLowerCase())
    ) ||
    project.designWorkflowImpact.collaborationImprovements.some(improvement => 
      improvement.toLowerCase().includes(area.toLowerCase())
    )
  );
};

/**
 * Calculate automation project metrics and statistics
 */
export const getAutomationProjectMetrics = () => {
  const totalProjects = automationProjects.length;
  const completedProjects = getAutomationProjectsByStatus('completed').length;
  const inProgressProjects = getAutomationProjectsByStatus('in-progress').length;
  const conceptProjects = getAutomationProjectsByStatus('concept').length;
  
  // Automation level distribution
  const automationLevels = {
    partial: getAutomationProjectsByLevel('Partial').length,
    high: getAutomationProjectsByLevel('High').length,
    full: getAutomationProjectsByLevel('Full').length
  };
  
  // AI tools popularity
  const aiToolsCount = new Map<string, number>();
  automationProjects.forEach(project => {
    project.aiToolsUsed.forEach(tool => {
      aiToolsCount.set(tool.tool, (aiToolsCount.get(tool.tool) || 0) + 1);
    });
  });
  
  // Platform usage
  const platformCount = new Map<string, number>();
  automationProjects.forEach(project => {
    project.toolsAndPlatforms.forEach(platform => {
      platformCount.set(platform, (platformCount.get(platform) || 0) + 1);
    });
  });
  
  // Calculate average time savings
  const totalTimeSavings = automationProjects.reduce((sum, project) => {
    const timeSaving = parseFloat(project.workflowAnalysis.efficiencyGains.timeSaving.replace(/[^0-9.]/g, ''));
    return sum + (isNaN(timeSaving) ? 0 : timeSaving);
  }, 0);
  const averageTimeSavings = Math.round(totalTimeSavings / totalProjects);
  
  // ROI analysis
  const highROIProjects = automationProjects.filter(project => 
    project.roiAnalysis.financialImpact.netBenefit.includes('+') || 
    project.roiAnalysis.financialImpact.netBenefit.includes('positive')
  ).length;
  
  return {
    totalProjects,
    completedProjects,
    inProgressProjects,
    conceptProjects,
    completionRate: Math.round((completedProjects / totalProjects) * 100),
    automationLevels,
    averageTimeSavings: `${averageTimeSavings}%`,
    highROIProjects,
    roiSuccessRate: Math.round((highROIProjects / totalProjects) * 100),
    topAITools: Array.from(aiToolsCount.entries())
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5),
    topPlatforms: Array.from(platformCount.entries())
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5),
    projectsByYear: automationProjects.reduce((acc, project) => {
      acc[project.year] = (acc[project.year] || 0) + 1;
      return acc;
    }, {} as Record<number, number>),
    categoryDistribution: automationProjects.reduce((acc, project) => {
      acc[project.categoryTag] = (acc[project.categoryTag] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  };
};

/**
 * Get automation projects by ROI performance
 */
export const getAutomationProjectsByROI = (performance: 'high' | 'medium' | 'low'): AutomationProject[] => {
  return automationProjects.filter(project => {
    const netBenefit = project.roiAnalysis.financialImpact.netBenefit.toLowerCase();
    
    switch (performance) {
      case 'high':
        return netBenefit.includes('high') || netBenefit.includes('excellent') || netBenefit.includes('significant');
      case 'medium':
        return netBenefit.includes('moderate') || netBenefit.includes('positive') || netBenefit.includes('good');
      case 'low':
        return netBenefit.includes('low') || netBenefit.includes('minimal') || netBenefit.includes('break-even');
      default:
        return true;
    }
  });
};

/**
 * =========================================================================
 * AI & AUTOMATION PROJECTS DATA
 * =========================================================================
 * Combined array of all AI & automation project data
 */
export const automationProjects: AutomationProject[] = [
  aiDesignAssistantProject,
  leadGenerationAutomationProject,
  contentCreationWorkflowProject,
];

export default automationProjects;