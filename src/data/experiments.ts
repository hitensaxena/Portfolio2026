/**
 * =========================================================================
 * CODE EXPERIMENTS - MAIN INDEX FILE
 * =========================================================================
 * Creative coding and UI/UX exploration experiments
 * 
 * This file serves as the main entry point for code experiment data.
 * Individual experiment data is organized in separate files within the 
 * /data/ExperimentsProjects/ directory for better maintainability.
 */

import { Experiment } from './portfolioTypes';

// Import individual experiment project files
import { interfaceHypothesisVisualizationExperiment } from './ExperimentsProjects/interface-hypothesis-visualization';
import { generativeParticleSystemExperiment } from './ExperimentsProjects/generative-particle-system';
import { interactiveMorphingSvgExperiment } from './ExperimentsProjects/interactive-morphing-svg';
import { shaderArtGalleryExperiment } from './ExperimentsProjects/shader-art-gallery';

/**
 * =========================================================================
 * HELPER FUNCTIONS FOR CODE EXPERIMENTS
 * =========================================================================
 */

/**
 * Get experiment by ID
 */
export const getExperimentById = (id: string): Experiment | undefined => {
  return experiments.find(experiment => experiment.id === id);
};

/**
 * Get experiments by category/type
 */
export const getExperimentsByCategory = (category: string): Experiment[] => {
  return experiments.filter(experiment => 
    experiment.categories?.some(cat => cat.toLowerCase().includes(category.toLowerCase())) ||
    experiment.tags?.some(tag => tag.toLowerCase().includes(category.toLowerCase()))
  );
};

/**
 * Get experiments by year
 */
export const getExperimentsByYear = (year: number): Experiment[] => {
  return experiments.filter(experiment => experiment.year === year);
};

/**
 * Get experiments by status
 */
export const getExperimentsByStatus = (status: 'completed' | 'in-progress' | 'concept'): Experiment[] => {
  return experiments.filter(experiment => experiment.status === status);
};

/**
 * Get experiments by technology/framework
 */
export const getExperimentsByTechnology = (technology: string): Experiment[] => {
  return experiments.filter(experiment =>
    experiment.technologies.some(tech => 
      tech.toLowerCase().includes(technology.toLowerCase())
    ) ||
    experiment.libraries?.some(lib => 
      lib.toLowerCase().includes(technology.toLowerCase())
    ) ||
    experiment.frameworks?.some(framework => 
      framework.toLowerCase().includes(technology.toLowerCase())
    )
  );
};

/**
 * Get experiments by complexity level
 */
export const getExperimentsByComplexity = (complexity: 'Simple' | 'Moderate' | 'Complex' | 'Advanced'): Experiment[] => {
  return experiments.filter(experiment => experiment.complexity === complexity);
};

/**
 * Get experiments by experiment type
 */
export const getExperimentsByType = (type: 'Technical' | 'Creative' | 'Conceptual' | 'Interactive' | 'Visual' | 'Performance'): Experiment[] => {
  return experiments.filter(experiment => experiment.experimentType === type);
};

/**
 * Get experiments with CodePen demos
 */
export const getExperimentsWithCodePen = (): Experiment[] => {
  return experiments.filter(experiment => 
    experiment.codepenEmbedUrl || 
    experiment.codepenUrl || 
    experiment.additionalLinks?.codepen
  );
};

/**
 * Get experiments with live demos
 */
export const getExperimentsWithLiveDemo = (): Experiment[] => {
  return experiments.filter(experiment => 
    experiment.liveDemoUrl || 
    experiment.additionalLinks?.liveDemo
  );
};

/**
 * Get experiments with showcase images
 */
export const getExperimentsWithShowcase = (): Experiment[] => {
  return experiments.filter(experiment => 
    experiment.showcaseImages && experiment.showcaseImages.length > 0
  );
};

/**
 * Sort experiments by various criteria
 */
export const sortExperiments = (
  experiments: Experiment[], 
  sortBy: 'year' | 'title' | 'complexity' | 'type',
  order: 'asc' | 'desc' = 'desc'
): Experiment[] => {
  return [...experiments].sort((a, b) => {
    let comparison = 0;
    
    switch (sortBy) {
      case 'year':
        comparison = a.year - b.year;
        break;
      case 'title':
        comparison = a.title.localeCompare(b.title);
        break;
      case 'complexity':
        const complexityOrder = { 'Simple': 1, 'Moderate': 2, 'Complex': 3, 'Advanced': 4 };
        comparison = complexityOrder[a.complexity] - complexityOrder[b.complexity];
        break;
      case 'type':
        comparison = a.experimentType.localeCompare(b.experimentType);
        break;
    }
    
    return order === 'asc' ? comparison : -comparison;
  });
};

/**
 * Search experiments by title, description, technologies, or tags
 */
export const searchExperiments = (query: string): Experiment[] => {
  const lowercaseQuery = query.toLowerCase();
  return experiments.filter(experiment =>
    experiment.title.toLowerCase().includes(lowercaseQuery) ||
    experiment.description.toLowerCase().includes(lowercaseQuery) ||
    experiment.subtitle.toLowerCase().includes(lowercaseQuery) ||
    experiment.technologies.some(tech => tech.toLowerCase().includes(lowercaseQuery)) ||
    experiment.tags?.some(tag => tag.toLowerCase().includes(lowercaseQuery)) ||
    experiment.libraries?.some(lib => lib.toLowerCase().includes(lowercaseQuery)) ||
    experiment.frameworks?.some(framework => framework.toLowerCase().includes(lowercaseQuery))
  );
};

/**
 * Get featured experiments (completed, high complexity experiments)
 */
export const getFeaturedExperiments = (): Experiment[] => {
  return experiments
    .filter(experiment => 
      experiment.status === 'completed' &&
      (experiment.complexity === 'Complex' || experiment.complexity === 'Advanced')
    )
    .sort((a, b) => b.year - a.year)
    .slice(0, 3);
};

/**
 * Get experiments by learning outcome categories
 */
export const getExperimentsByLearningArea = (area: string): Experiment[] => {
  return experiments.filter(experiment =>
    experiment.learningOutcomes.technicalLearnings.some(learning => 
      learning.toLowerCase().includes(area.toLowerCase())
    ) ||
    experiment.learningOutcomes.designInsights.some(insight => 
      insight.toLowerCase().includes(area.toLowerCase())
    ) ||
    experiment.learningOutcomes.skillsDeveloped.some(skill => 
      skill.toLowerCase().includes(area.toLowerCase())
    )
  );
};

/**
 * Get experiments by interaction type
 */
export const getExperimentsByInteractionType = (interactionType: string): Experiment[] => {
  return experiments.filter(experiment =>
    experiment.interactiveFeatures.userInteractions.some(interaction => 
      interaction.toLowerCase().includes(interactionType.toLowerCase())
    ) ||
    experiment.interactiveFeatures.responsiveElements.some(element => 
      element.toLowerCase().includes(interactionType.toLowerCase())
    )
  );
};

/**
 * Calculate experiment metrics and statistics
 */
export const getExperimentMetrics = () => {
  const totalExperiments = experiments.length;
  const completedExperiments = getExperimentsByStatus('completed').length;
  const inProgressExperiments = getExperimentsByStatus('in-progress').length;
  const conceptExperiments = getExperimentsByStatus('concept').length;
  
  // Complexity distribution
  const complexityDistribution = {
    simple: getExperimentsByComplexity('Simple').length,
    moderate: getExperimentsByComplexity('Moderate').length,
    complex: getExperimentsByComplexity('Complex').length,
    advanced: getExperimentsByComplexity('Advanced').length
  };
  
  // Type distribution
  const typeDistribution = {
    technical: getExperimentsByType('Technical').length,
    creative: getExperimentsByType('Creative').length,
    conceptual: getExperimentsByType('Conceptual').length,
    interactive: getExperimentsByType('Interactive').length,
    visual: getExperimentsByType('Visual').length,
    performance: getExperimentsByType('Performance').length
  };
  
  // Technology popularity
  const technologyCount = new Map<string, number>();
  experiments.forEach(experiment => {
    experiment.technologies.forEach(tech => {
      technologyCount.set(tech, (technologyCount.get(tech) || 0) + 1);
    });
    experiment.libraries?.forEach(lib => {
      technologyCount.set(lib, (technologyCount.get(lib) || 0) + 1);
    });
    experiment.frameworks?.forEach(framework => {
      technologyCount.set(framework, (technologyCount.get(framework) || 0) + 1);
    });
  });
  
  // Category popularity
  const categoryCount = new Map<string, number>();
  experiments.forEach(experiment => {
    experiment.categories?.forEach(category => {
      categoryCount.set(category, (categoryCount.get(category) || 0) + 1);
    });
    experiment.tags?.forEach(tag => {
      categoryCount.set(tag, (categoryCount.get(tag) || 0) + 1);
    });
  });
  
  // Demo availability
  const experimentsWithCodePen = getExperimentsWithCodePen().length;
  const experimentsWithLiveDemo = getExperimentsWithLiveDemo().length;
  const experimentsWithShowcase = getExperimentsWithShowcase().length;
  
  return {
    totalExperiments,
    completedExperiments,
    inProgressExperiments,
    conceptExperiments,
    completionRate: Math.round((completedExperiments / totalExperiments) * 100),
    complexityDistribution,
    typeDistribution,
    demoAvailability: {
      codepen: experimentsWithCodePen,
      liveDemo: experimentsWithLiveDemo,
      showcase: experimentsWithShowcase,
      codepenRate: Math.round((experimentsWithCodePen / totalExperiments) * 100),
      liveDemoRate: Math.round((experimentsWithLiveDemo / totalExperiments) * 100),
      showcaseRate: Math.round((experimentsWithShowcase / totalExperiments) * 100)
    },
    topTechnologies: Array.from(technologyCount.entries())
      .sort(([,a], [,b]) => b - a)
      .slice(0, 10),
    topCategories: Array.from(categoryCount.entries())
      .sort(([,a], [,b]) => b - a)
      .slice(0, 8),
    experimentsByYear: experiments.reduce((acc, experiment) => {
      acc[experiment.year] = (acc[experiment.year] || 0) + 1;
      return acc;
    }, {} as Record<number, number>),
    averageComplexity: (() => {
      const complexityValues = { 'Simple': 1, 'Moderate': 2, 'Complex': 3, 'Advanced': 4 };
      const total = experiments.reduce((sum, exp) => sum + complexityValues[exp.complexity], 0);
      return Math.round((total / totalExperiments) * 100) / 100;
    })(),
    interactionTypes: experiments.reduce((acc, experiment) => {
      experiment.interactiveFeatures.userInteractions.forEach(interaction => {
        acc[interaction] = (acc[interaction] || 0) + 1;
      });
      return acc;
    }, {} as Record<string, number>)
  };
};

/**
 * Get experiments by visual style
 */
export const getExperimentsByVisualStyle = (style: string): Experiment[] => {
  return experiments.filter(experiment =>
    experiment.visualElements.visualStyle.aestheticDirection.toLowerCase().includes(style.toLowerCase()) ||
    experiment.visualElements.visualStyle.colorTheory.toLowerCase().includes(style.toLowerCase()) ||
    experiment.visualElements.visualStyle.compositionPrinciples.some(principle => 
      principle.toLowerCase().includes(style.toLowerCase())
    )
  );
};

/**
 * Get experiments with specific features
 */
export const getExperimentsWithFeature = (feature: string): Experiment[] => {
  return experiments.filter(experiment =>
    experiment.interactiveFeatures.userInteractions.some(interaction => 
      interaction.toLowerCase().includes(feature.toLowerCase())
    ) ||
    experiment.interactiveFeatures.responsiveElements.some(element => 
      element.toLowerCase().includes(feature.toLowerCase())
    ) ||
    experiment.creativeCodingTechniques.codingPatterns.some(pattern => 
      pattern.toLowerCase().includes(feature.toLowerCase())
    )
  );
};

/**
 * Get experiments by learning goals
 */
export const getExperimentsByLearningGoal = (goal: string): Experiment[] => {
  return experiments.filter(experiment =>
    experiment.experimentalConcept.experimentGoals.some(expGoal => 
      expGoal.toLowerCase().includes(goal.toLowerCase())
    ) ||
    experiment.learningOutcomes.skillsDeveloped.some(skill => 
      skill.toLowerCase().includes(goal.toLowerCase())
    )
  );
};

/**
 * =========================================================================
 * CODE EXPERIMENTS DATA
 * =========================================================================
 * Combined array of all code experiment data
 */
export const experiments: Experiment[] = [
  interfaceHypothesisVisualizationExperiment,
  generativeParticleSystemExperiment,
  interactiveMorphingSvgExperiment,
  shaderArtGalleryExperiment,
];

export default experiments;