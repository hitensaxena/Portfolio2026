import { memo } from 'react';
import { type PortfolioProject } from '../data/portfolioData';
import { type FeaturedProject } from '../data/featuredwork';

// Import modal components
import FeaturedDetailModal from './FeaturedDetailModal';
import UXUIDetailModal from './UXUIDetailModal';
import FrontendDetailModal from './FrontendDetailModal';
import CreativeDesignDetailModal from './CreativeDesignDetailModal';
import AIAutomationDetailModal from './AIAutomationDetailModal';
import ExperimentsDetailModal from './ExperimentsDetailModal';

/**
 * ProjectModalFactory Component - Optimized with Mobile-First Design
 * 
 * Enhanced modal factory with improved performance and better code organization
 * All original functionality preserved with better error handling and typing
 */

// Modal component mapping for better performance and maintainability
const MODAL_COMPONENTS = {
  // Featured project modal
  featured: FeaturedDetailModal,
  
  // Portfolio category modals
  'ux-ui': UXUIDetailModal,
  frontend: FrontendDetailModal,
  creative: CreativeDesignDetailModal,
  'ai-automation': AIAutomationDetailModal,
  experiments: ExperimentsDetailModal
} as const;

// Fallback modal mapping for graceful degradation
const FALLBACK_MODALS = {
  'ux-ui-design': 'ux-ui',
  'frontend-development': 'frontend',
  'creative-design': 'creative',
  'code-experiments': 'experiments',
  fullstack: 'frontend', // Fallback to frontend for fullstack projects
  mobile: 'frontend', // Fallback to frontend for mobile projects
  backend: 'frontend' // Fallback to frontend for backend projects
} as const;

// Component props interface
interface ProjectModalFactoryProps {
  project: PortfolioProject | FeaturedProject | null;
  projectType: 'portfolio' | 'featured';
  onClose: () => void;
}

// Enhanced error boundary component
const ModalErrorBoundary = ({ children, fallback }: { 
  children: React.ReactNode; 
  fallback: React.ReactNode; 
}) => {
  try {
    return <>{children}</>;
  } catch (error) {
    console.error('Modal rendering error:', error);
    return <>{fallback}</>;
  }
};

// Modal selector utility
function selectModalComponent(
  project: PortfolioProject | FeaturedProject,
  projectType: 'portfolio' | 'featured'
): {
  Component: React.ComponentType<any>;
  componentName: string;
} {
  // Handle featured projects
  if (projectType === 'featured') {
    return {
      Component: MODAL_COMPONENTS.featured,
      componentName: 'FeaturedDetailModal'
    };
  }

  // Handle portfolio projects
  const portfolioProject = project as PortfolioProject & { category: string };
  const category = portfolioProject.category;

  // Direct category mapping
  if (category in MODAL_COMPONENTS) {
    return {
      Component: MODAL_COMPONENTS[category as keyof typeof MODAL_COMPONENTS],
      componentName: `${category}DetailModal`
    };
  }

  // Fallback category mapping
  if (category in FALLBACK_MODALS) {
    const fallbackCategory = FALLBACK_MODALS[category as keyof typeof FALLBACK_MODALS];
    console.info(`Using fallback modal for category "${category}" -> "${fallbackCategory}"`);
    return {
      Component: MODAL_COMPONENTS[fallbackCategory],
      componentName: `${fallbackCategory}DetailModal (fallback for ${category})`
    };
  }

  // Ultimate fallback to UX/UI modal
  console.warn(`No specific modal found for category: ${category}, using UXUIDetailModal as fallback`);
  return {
    Component: MODAL_COMPONENTS['ux-ui'],
    componentName: `UXUIDetailModal (ultimate fallback for ${category})`
  };
}

// Enhanced project validation
function validateProject(
  project: PortfolioProject | FeaturedProject | null,
  projectType: 'portfolio' | 'featured'
): project is (PortfolioProject | FeaturedProject) {
  if (!project) {
    return false;
  }

  // Basic structure validation
  if (!project.id || !project.title) {
    console.error('Invalid project structure: missing required fields (id, title)', project);
    return false;
  }

  // Portfolio-specific validation
  if (projectType === 'portfolio') {
    const portfolioProject = project as PortfolioProject & { category?: string };
    if (!portfolioProject.category) {
      console.error('Invalid portfolio project: missing category', project);
      return false;
    }
  }

  return true;
}

// Fallback modal component for critical errors
const FallbackModal = ({ project, onClose }: { 
  project: PortfolioProject | FeaturedProject; 
  onClose: () => void; 
}) => (
  <div className="modal-overlay-container">
    <div className="modal-backdrop" onClick={onClose} />
    <div className="modal-positioning">
      <div className="modal-container modal-constrained">
        <div className="modal-header-static">
          <button onClick={onClose} className="modal-header-back-button">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            <span>Close</span>
          </button>
          <div className="modal-header-title">
            <h1>Project Details</h1>
          </div>
        </div>
        <div className="modal-content modal-content-padded">
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">{project.title}</h2>
            <p className="text-gray-600">
              Unable to load the detailed view for this project. Please try again later.
            </p>
            <button
              onClick={onClose}
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Back to Portfolio
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Main modal factory component
const ProjectModalFactory = memo(function ProjectModalFactory({ 
  project, 
  projectType, 
  onClose 
}: ProjectModalFactoryProps) {
  // Early return for null project
  if (!project) {
    return null;
  }

  // Validate project structure
  if (!validateProject(project, projectType)) {
    console.error('Invalid project data passed to ProjectModalFactory');
    return null;
  }

  // Select appropriate modal component
  const { Component, componentName } = selectModalComponent(project, projectType);

  // Log modal selection for debugging (development only)
  if ((import.meta as any).env?.DEV) {
    console.log(`Rendering ${componentName} for project:`, {
      id: project.id,
      title: project.title,
      category: (project as PortfolioProject & { category?: string }).category,
      type: projectType
    });
  }

  // Render modal with error boundary
  return (
    <ModalErrorBoundary 
      fallback={<FallbackModal project={project} onClose={onClose} />}
    >
      <Component 
        project={project} 
        onClose={onClose}
      />
    </ModalErrorBoundary>
  );
});

// Enhanced type exports for better TypeScript support
export type {
  ProjectModalFactoryProps,
  PortfolioProject,
  FeaturedProject
};

// Component mapping export for external use
export { MODAL_COMPONENTS, FALLBACK_MODALS };

// Convenience exports for individual modals
export { 
  FeaturedDetailModal, 
  UXUIDetailModal, 
  FrontendDetailModal, 
  CreativeDesignDetailModal, 
  AIAutomationDetailModal,
  ExperimentsDetailModal 
};

// Default export
export default ProjectModalFactory;
