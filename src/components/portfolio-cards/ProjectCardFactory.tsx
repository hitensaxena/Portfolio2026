import { memo, useMemo } from 'react';
import UXUIProjectCard from './UXUIProjectCard';
import FrontendProjectCard from './FrontendProjectCard';
import CreativeProjectCard from './CreativeProjectCard';
import AIAutomationProjectCard from './AIAutomationProjectCard';
import ExperimentsProjectCard from './ExperimentsProjectCard';
import GenericProjectCard from './GenericProjectCard';

// Import types
import { UXCaseStudy, FrontendProject, CreativeDesignPost, AutomationProject, Experiment } from '../../data/portfolioTypes';

/**
 * ProjectCardFactory Component - Optimized with Mobile-First Design
 * 
 * Enhanced project card factory with improved performance and better error handling
 * All original functionality preserved with better code organization
 */

// Project card component mapping for better performance
const PROJECT_CARD_COMPONENTS = {
  'ux-case-study': UXUIProjectCard,
  'frontend-project': FrontendProjectCard,
  'creative-design': CreativeProjectCard,
  'automation': AIAutomationProjectCard,
  'experiment': ExperimentsProjectCard,
  'generic': GenericProjectCard
} as const;

// Enhanced project type validation
const VALID_PROJECT_TYPES = [
  'ux-case-study',
  'frontend-project', 
  'creative-design',
  'automation',
  'experiment',
  'generic'
] as const;

// Component interfaces
interface ProjectCardFactoryProps {
  project: UXCaseStudy | FrontendProject | CreativeDesignPost | AutomationProject | Experiment;
  projectType: 'ux-case-study' | 'frontend-project' | 'creative-design' | 'automation' | 'experiment' | 'generic';
  onClick: () => void;
  className?: string;
}

// Enhanced project validation
function validateProject(
  project: ProjectCardFactoryProps['project'], 
  projectType: ProjectCardFactoryProps['projectType']
): project is NonNullable<ProjectCardFactoryProps['project']> {
  if (!project) {
    console.warn('ProjectCardFactory: No project provided');
    return false;
  }

  if (!project.id || !project.title) {
    console.warn('ProjectCardFactory: Project missing required fields (id, title)', project);
    return false;
  }

  if (!VALID_PROJECT_TYPES.includes(projectType)) {
    console.warn('ProjectCardFactory: Invalid project type', projectType);
    return false;
  }

  return true;
}

// Enhanced error boundary component
const CardErrorBoundary = ({ 
  project, 
  onClick, 
  fallback 
}: { 
  project: ProjectCardFactoryProps['project']; 
  onClick: () => void; 
  fallback?: React.ReactNode; 
}) => {
  if (fallback) {
    return <>{fallback}</>;
  }

  return (
    <div 
      className="portfolio-project-card group cursor-pointer opacity-50"
      onClick={onClick}
    >
      <div className="relative -m-6 md:-m-8 mb-4 md:mb-6">
        <div className="aspect-video rounded-t-3xl md:rounded-t-[2rem] overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 border-b border-gray-200/30">
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-gray-500/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto">
                <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <p className="text-gray-600 text-sm font-medium">Project Unavailable</p>
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-4">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-foreground line-clamp-2">
            {project?.title || 'Unknown Project'}
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
            This project could not be loaded properly.
          </p>
        </div>
      </div>
    </div>
  );
};

// Main factory component
const ProjectCardFactory = memo(function ProjectCardFactory({ 
  project, 
  projectType, 
  onClick,
  className = ''
}: ProjectCardFactoryProps) {
  // Enhanced project validation
  const isValidProject = useMemo(() => 
    validateProject(project, projectType), 
    [project, projectType]
  );

  // Memoized component selection
  const CardComponent = useMemo(() => {
    if (!isValidProject) return null;
    return PROJECT_CARD_COMPONENTS[projectType] || PROJECT_CARD_COMPONENTS.generic;
  }, [projectType, isValidProject]);

  // Early return for invalid projects
  if (!isValidProject) {
    return (
      <CardErrorBoundary 
        project={project} 
        onClick={onClick}
      />
    );
  }

  // Early return if no component found
  if (!CardComponent) {
    console.error(`ProjectCardFactory: No component found for project type: ${projectType}`);
    return (
      <CardErrorBoundary 
        project={project} 
        onClick={onClick}
      />
    );
  }

  // Enhanced error handling with try-catch
  try {
    // Type-safe component rendering based on project type
    switch (projectType) {
      case 'ux-case-study':
        return (
          <UXUIProjectCard
            project={project as UXCaseStudy}
            onClick={onClick}
            className={className}
          />
        );
      
      case 'frontend-project':
        return (
          <FrontendProjectCard
            project={project as FrontendProject}
            onClick={onClick}
            className={className}
          />
        );
      
      case 'creative-design':
        return (
          <CreativeProjectCard
            project={project as CreativeDesignPost}
            onClick={onClick}
            className={className}
          />
        );
      
      case 'automation':
        return (
          <AIAutomationProjectCard
            project={project as AutomationProject}
            onClick={onClick}
            className={className}
          />
        );
      
      case 'experiment':
        return (
          <ExperimentsProjectCard
            project={project as Experiment}
            onClick={onClick}
            className={className}
          />
        );
      
      case 'generic':
      default:
        return (
          <GenericProjectCard
            project={project}
            onClick={onClick}
            variant={projectType}
            className={className}
          />
        );
    }
  } catch (error) {
    console.error('ProjectCardFactory: Error rendering card component', error);
    return (
      <CardErrorBoundary 
        project={project} 
        onClick={onClick}
      />
    );
  }
});

// Enhanced type exports for better TypeScript support
export type {
  ProjectCardFactoryProps,
  UXCaseStudy,
  FrontendProject,
  CreativeDesignPost,
  AutomationProject,
  Experiment
};

// Component mapping export for external use
export { PROJECT_CARD_COMPONENTS, VALID_PROJECT_TYPES };

// Default export
export default ProjectCardFactory;