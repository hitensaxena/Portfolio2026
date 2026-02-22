import { useState, useEffect, useCallback, useMemo } from 'react';
import ModalOverlay from './ModalOverlay';

// Import category-specific detail modals
import AIAutomationDetailModal from './AIAutomationDetailModal';
import CreativeDesignDetailModal from './CreativeDesignDetailModal';
import ExperimentsDetailModal from './ExperimentsDetailModal';
import FrontendDetailModal from './FrontendDetailModal';
import UXUIDetailModal from './UXUIDetailModal';

// Import card factory
import ProjectCardFactory from './portfolio-cards/ProjectCardFactory';

// Import data sources
import { uxCaseStudies } from '../data/uxCaseStudies';
import { frontendProjects } from '../data/frontendProjects';
import { creativeDesignPosts } from '../data/creativeDesignPosts';
import { automationProjects } from '../data/automationProjects';
import { experiments } from '../data/experiments';

// Import types
import { UXCaseStudy, FrontendProject, CreativeDesignPost, AutomationProject, Experiment } from '../data/portfolioTypes';

/**
 * PortfolioCategoryModal Component - Optimized with Mobile-First Design
 * 
 * Enhanced portfolio category modal with improved code organization and mobile UX
 * All original functionality, colors, and animations preserved
 */

// Category configuration type
interface CategoryConfig {
  data: any[];
  headerBg: string;
  titleGradient: string;
  title: string;
  subtitle: string;
  cardType: 'ux-case-study' | 'frontend-project' | 'creative-design' | 'automation' | 'experiment' | 'generic';
  modalType: 'ux-ui' | 'frontend' | 'creative' | 'ai-automation' | 'experiments' | 'generic';
  primaryColor: string;
  secondaryColor: string;
  icon: string;
  ctaBg: string;
  textColors: {
    badge: string;
    subtitle: string;
    count: string;
  };
}

// Selected project type
interface SelectedProject {
  id: string;
  type: string;
  data: UXCaseStudy | FrontendProject | CreativeDesignPost | AutomationProject | Experiment;
}

// Component props interface
interface PortfolioCategoryModalProps {
  category: {
    id: string;
    title: string;
    description: string;
    icon: string;
    count: number;
    gradient: string;
  } | null;
  onClose: () => void;
}

// Animation configuration with safe defaults
const ANIMATION_CONFIG = {
  content: {
    delay: 100,
    duration: 700
  },
  stagger: {
    base: 600,
    increment: 100
  }
};

// Safe calculation helper for animation delays
function safeCalculateDelay(base: number, index: number, increment: number): number {
  try {
    const baseValue = isFinite(base) ? base : 600;
    const indexValue = isFinite(index) ? index : 0;
    const incrementValue = isFinite(increment) ? increment : 100;
    
    const result = baseValue + (indexValue * incrementValue);
    return isFinite(result) && result >= 0 ? result : 600;
  } catch (error) {
    console.warn('Failed to calculate animation delay:', error);
    return 600; // fallback delay
  }
}

// Category configurations with proper typing
const CATEGORY_CONFIGURATIONS: Record<string, CategoryConfig> = {
  'ux-ui-design': {
    data: uxCaseStudies,
    headerBg: 'linear-gradient(135deg, #dbeafe 0%, #ede9fe 50%, #fae8ff 100%)',
    titleGradient: 'linear-gradient(135deg, #3b82f6, #9333ea)',
    title: 'UX/UI Design Portfolio',
    subtitle: 'Research-driven design solutions for digital experiences',
    cardType: 'ux-case-study',
    modalType: 'ux-ui',
    primaryColor: '#3b82f6',
    secondaryColor: '#9333ea',
    icon: '🎨',
    ctaBg: 'linear-gradient(135deg, #3b82f6, #9333ea)',
    textColors: {
      badge: '#1e40af',
      subtitle: '#374151',
      count: '#6b7280'
    }
  },
  'frontend-development': {
    data: frontendProjects,
    headerBg: 'linear-gradient(135deg, #dcfce7 0%, #dbeafe 100%)',
    titleGradient: 'linear-gradient(135deg, #10b981, #3b82f6)',
    title: 'Frontend Development Portfolio',
    subtitle: 'Modern web applications built with cutting-edge technologies',
    cardType: 'frontend-project',
    modalType: 'frontend',
    primaryColor: '#10b981',
    secondaryColor: '#3b82f6',
    icon: '💻',
    ctaBg: 'linear-gradient(135deg, #10b981, #3b82f6)',
    textColors: {
      badge: '#065f46',
      subtitle: '#374151',
      count: '#6b7280'
    }
  },
  'creative-design': {
    data: creativeDesignPosts,
    headerBg: 'linear-gradient(135deg, #fed7aa 0%, #fecaca 50%, #fbb6ce 100%)',
    titleGradient: 'linear-gradient(135deg, #f97316, #ec4899)',
    title: 'Creative Design Portfolio',
    subtitle: 'Visual storytelling through brand identity and digital art',
    cardType: 'creative-design',
    modalType: 'creative',
    primaryColor: '#f97316',
    secondaryColor: '#ec4899',
    icon: '🎭',
    ctaBg: 'linear-gradient(135deg, #f97316, #ec4899)',
    textColors: {
      badge: '#ea580c',
      subtitle: '#374151',
      count: '#6b7280'
    }
  },
  'ai-automation': {
    data: automationProjects,
    headerBg: 'linear-gradient(135deg, #cffafe 0%, #dbeafe 100%)',
    titleGradient: 'linear-gradient(135deg, #06b6d4, #2563eb)',
    title: 'AI & Automation Portfolio',
    subtitle: 'Intelligent systems that transform workflows and boost productivity',
    cardType: 'automation',
    modalType: 'ai-automation',
    primaryColor: '#06b6d4',
    secondaryColor: '#2563eb',
    icon: '🤖',
    ctaBg: 'linear-gradient(135deg, #06b6d4, #2563eb)',
    textColors: {
      badge: '#0891b2',
      subtitle: '#374151',
      count: '#6b7280'
    }
  },
  'code-experiments': {
    data: experiments,
    headerBg: 'linear-gradient(135deg, #e0e7ff 0%, #ede9fe 100%)',
    titleGradient: 'linear-gradient(135deg, #6366f1, #9333ea)',
    title: 'Code Experiments Portfolio',
    subtitle: 'Interactive demos exploring modern web technologies',
    cardType: 'experiment',
    modalType: 'experiments',
    primaryColor: '#6366f1',
    secondaryColor: '#9333ea',
    icon: '⚡',
    ctaBg: 'linear-gradient(135deg, #6366f1, #9333ea)',
    textColors: {
      badge: '#4f46e5',
      subtitle: '#374151',
      count: '#6b7280'
    }
  }
};

// Default fallback configuration
const DEFAULT_CONFIG: CategoryConfig = {
  data: [],
  headerBg: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)',
  titleGradient: 'linear-gradient(135deg, #6b7280, #4b5563)',
  title: 'Portfolio Category',
  subtitle: 'Explore my work in this category',
  cardType: 'generic',
  modalType: 'generic',
  primaryColor: '#6b7280',
  secondaryColor: '#4b5563',
  icon: '📁',
  ctaBg: 'linear-gradient(135deg, #6b7280, #4b5563)',
  textColors: {
    badge: '#374151',
    subtitle: '#374151',
    count: '#6b7280'
  }
};

// CTA content mapping with mobile-first approach
const CTA_CONTENT = {
  'ux-case-study': 'Each case study demonstrates research-driven design with measurable business impact. Let\'s discuss how thoughtful UX can solve your product challenges.',
  'frontend-project': 'Each project showcases modern frontend development practices with clean, maintainable code and excellent performance. Dive into the technical implementation details.',
  'creative-design': 'Each design project tells a unique story through visual elements, color, and composition. Let\'s collaborate to bring your creative vision to life.',
  'automation': 'These projects showcase the power of combining AI with strategic automation to solve real-world efficiency challenges. Let\'s explore how AI can transform your workflows.',
  'experiment': 'These experiments showcase creative problem-solving and innovative use of web technologies. Each demo is interactive and demonstrates unique techniques worth exploring.',
  'generic': 'Each project demonstrates unique skills and innovative solutions. Let\'s discuss how these capabilities can help solve your challenges.'
};

// Modal components mapping
const MODAL_COMPONENTS = {
  'ux-ui': UXUIDetailModal,
  'frontend': FrontendDetailModal,
  'creative': CreativeDesignDetailModal,
  'ai-automation': AIAutomationDetailModal,
  'experiments': ExperimentsDetailModal
};

// Project transformation utility functions
const ProjectTransformers = {
  'ai-automation': (project: any) => ({
    ...project,
    category: 'ai-automation',
    year: project.year || new Date().getFullYear(),
    status: project.status || 'completed',
    image: project.image || project.images?.[0] || project.screenshots?.[0] || { src: '', alt: project.title },
    gallery: project.images || project.screenshots || [],
    subtitle: project.subtitle || 'AI & Automation Project',
    description: project.description || 'AI-powered automation solution',
    longDescription: project.strategy?.join(' ') || project.humanInLoopNotes || '',
    problemsSolved: project.problemsSolved || [],
    strategy: project.strategy || [],
    techStack: project.techStack || [],
    features: project.features || [],
    results: project.results || [],
    role: project.role || [],
    learnings: project.learnings || '',
    roadmap: project.roadmap || [],
    links: {
      demo: project.liveTool,
      github: project.githubRepo,
      docs: project.documentation
    },
    metrics: project.results?.map((result: any) => ({
      label: result.label,
      value: result.value,
      description: result.description,
      icon: '📊'
    })) || [],
    liveTool: project.liveTool,
    githubRepo: project.githubRepo,
    documentation: project.documentation
  }),

  'experiments': (project: any) => ({
    ...project,
    category: 'experiments',
    year: project.year || new Date().getFullYear(),
    status: project.status || 'completed',
    image: project.image || project.images?.[0] || project.screenshots?.[0] || { src: '', alt: project.title },
    gallery: project.images || project.screenshots || [],
    subtitle: project.subtitle || 'Code Experiment',
    description: project.description || 'Interactive code experiment',
    tags: project.tags || [],
    codepenEmbedUrl: project.codepenEmbedUrl,
    notes: project.notes || '',
    role: project.role || [],
    links: {
      demo: project.externalLink?.url,
      codepen: project.additionalLinks?.codepen || project.codepenEmbedUrl,
      github: project.additionalLinks?.github
    },
    externalLink: project.externalLink,
    additionalLinks: project.additionalLinks
  }),

  'creative': (project: any) => ({
    ...project,
    category: 'creative',
    year: project.year || new Date().getFullYear(),
    status: project.status || 'completed',
    image: project.image || project.images?.[0] || project.screenshots?.[0] || { src: '', alt: project.title },
    gallery: project.images || project.screenshots || [],
    subtitle: project.subtitle || 'Creative Design Project',
    description: project.description || 'Creative design work',
    longDescription: project.designNotes || '',
    designType: project.designType || 'Visual Design',
    tools: project.toolsUsed || [],
    clientWork: project.clientWork !== false,
    inspiration: project.inspiration || [],
    colorPalette: project.colorPalette || [],
    typography: project.typography || [],
    role: project.role || [],
    links: {
      dribbble: project.additionalLinks?.dribbble,
      behance: project.additionalLinks?.behance,
      vimeo: project.additionalLinks?.vimeo,
      youtube: project.additionalLinks?.youtube,
      portfolio: project.externalLink?.url
    },
    additionalLinks: project.additionalLinks,
    externalLink: project.externalLink
  }),

  'frontend': (project: any) => ({
    ...project,
    category: 'frontend',
    year: project.year || new Date().getFullYear(),
    status: project.status || 'completed',
    image: project.image || project.images?.[0] || project.screenshots?.[0] || { src: '', alt: project.title },
    gallery: project.images || project.screenshots || [],
    subtitle: project.subtitle || 'Frontend Development Project',
    description: project.description || 'Frontend development project',
    longDescription: project.designToCodeNotes || '',
    techStack: project.techStack || [],
    features: project.features || [],
    challenges: project.challenges || [],
    solutions: project.solutions || [],
    performance: project.performance || {},
    role: project.role || [],
    testingTools: project.testingTools || [],
    learnings: project.learnings || '',
    roadmap: project.roadmap || [],
    links: {
      demo: project.liveDemo,
      github: project.githubRepo
    },
    liveDemo: project.liveDemo,
    githubRepo: project.githubRepo
  }),

  'default': (project: any) => ({
    ...project,
    category: project.category || 'general',
    year: project.year || new Date().getFullYear(),
    status: project.status || 'completed',
    image: project.image || project.images?.[0] || project.screenshots?.[0] || { src: '', alt: project.title },
    gallery: project.images || project.screenshots || []
  })
};

// Category badge component
const CategoryBadge = ({ icon, title, textColor, isVisible }: {
  icon: string;
  title: string;
  textColor: string;
  isVisible: boolean;
}) => (
  <div 
    className={`transition-all duration-500 delay-100 ${
      isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95'
    }`}
  >
    <div 
      className="inline-flex items-center gap-2 bg-white/40 backdrop-blur-md px-3 py-2 md:px-4 md:py-2 rounded-xl border border-white/50 shadow-sm"
      style={{ color: textColor }}
    >
      <span className="text-base md:text-lg">{icon}</span>
      <span className="text-xs md:text-sm font-semibold">{title}</span>
    </div>
  </div>
);

// Header title component
const HeaderTitle = ({ title, titleGradient, isVisible }: {
  title: string;
  titleGradient: string;
  isVisible: boolean;
}) => (
  <h1 
    className={`text-2xl md:text-3xl lg:text-4xl font-bold transition-all duration-600 delay-200 ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
    }`}
    style={{
      backgroundImage: titleGradient,
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text'
    }}
  >
    {title}
  </h1>
);

// Header subtitle component
const HeaderSubtitle = ({ subtitle, textColor, isVisible }: {
  subtitle: string;
  textColor: string;
  isVisible: boolean;
}) => (
  <p 
    className={`font-medium max-w-2xl mx-auto text-sm md:text-base leading-relaxed px-2 transition-all duration-600 delay-300 ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
    }`}
    style={{ color: textColor }}
  >
    {subtitle}
  </p>
);

// Project count component
const ProjectCount = ({ count, textColor, isVisible }: {
  count: number;
  textColor: string;
  isVisible: boolean;
}) => (
  <p 
    className={`text-xs md:text-sm font-medium transition-all duration-600 delay-400 ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
    }`}
    style={{ color: textColor }}
  >
    {count} {count === 1 ? 'Project' : 'Projects'}
  </p>
);

// CTA section component
const CTASection = ({ config, category, onClose, isVisible }: {
  config: CategoryConfig;
  category: any;
  onClose: () => void;
  isVisible: boolean;
}) => (
  <div 
    className={`rounded-3xl p-6 md:p-8 text-center text-white relative overflow-hidden transition-all duration-800 delay-700 ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
    }`}
    style={{ background: config.ctaBg }}
  >
    <div className="relative z-10">
      <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-3 md:mb-4">
        Interested in my {category.title.toLowerCase()} work?
      </h3>
      <p className="text-white/90 mb-6 md:mb-8 max-w-2xl mx-auto leading-relaxed text-sm md:text-base">
        {CTA_CONTENT[config.cardType] || CTA_CONTENT.generic}
      </p>
      <button
        onClick={onClose}
        className="inline-flex items-center gap-2 md:gap-3 bg-white px-4 py-2 md:px-6 md:py-3 lg:px-8 lg:py-4 rounded-xl md:rounded-2xl font-semibold hover:bg-gray-50 active:bg-gray-100 transition-all duration-200 shadow-xl focus-ring text-sm md:text-base button-hover touch-manipulation"
        style={{ color: config.primaryColor }}
        aria-label="Return to main portfolio"
      >
        <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        <span>Back to Portfolio</span>
      </button>
    </div>
  </div>
);

// Main component
export default function PortfolioCategoryModal({ category, onClose }: PortfolioCategoryModalProps) {
  // State management
  const [selectedProject, setSelectedProject] = useState<SelectedProject | null>(null);
  const [contentVisible, setContentVisible] = useState(false);

  // Memoized category configuration
  const config = useMemo(() => {
    if (!category) return DEFAULT_CONFIG;
    return CATEGORY_CONFIGURATIONS[category.id] || {
      ...DEFAULT_CONFIG,
      title: category.title,
      subtitle: category.description
    };
  }, [category]);

  // Memoized total projects count
  const totalProjects = useMemo(() => config.data.length, [config.data]);

  // Enhanced project click handler
  const handleProjectClick = useCallback((projectId: string) => {
    const project = config.data.find((p: any) => p.id === projectId);
    if (project) {
      setSelectedProject({
        id: projectId,
        type: config.modalType,
        data: project
      });
    }
  }, [config.data, config.modalType]);

  // Enhanced project transformer
  const transformProjectForModal = useCallback((project: any, categoryType: string) => {
    const transformer = ProjectTransformers[categoryType as keyof typeof ProjectTransformers] || ProjectTransformers.default;
    return transformer(project);
  }, []);

  // Detail modal renderer
  const renderDetailModal = useCallback(() => {
    if (!selectedProject) return null;

    const { type, data } = selectedProject;
    const transformedProject = transformProjectForModal(data, type);
    const ModalComponent = MODAL_COMPONENTS[type as keyof typeof MODAL_COMPONENTS];
    
    return ModalComponent ? (
      <ModalComponent
        project={transformedProject}
        onClose={() => setSelectedProject(null)}
      />
    ) : null;
  }, [selectedProject, transformProjectForModal]);

  // Content visibility effect
  useEffect(() => {
    if (category) {
      const timer = setTimeout(() => {
        setContentVisible(true);
      }, ANIMATION_CONFIG.content.delay);
      return () => clearTimeout(timer);
    }
  }, [category]);

  // Early return if no category
  if (!category) return null;

  return (
    <>
      <ModalOverlay onClose={onClose} type="full">
        <div className="modal-full-screen">
          {/* Enhanced header with mobile-first design */}
          <div className="modal-header-static">
            <button
              onClick={onClose}
              className="modal-header-back-button"
              aria-label="Go back to portfolio"
            >
              <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span className="back-text">Back</span>
              <span className="back-icon-only sr-only">Back</span>
            </button>

            <div className="modal-header-title">
              <h1 id="modal-title">
                {config.title}
              </h1>
              <p className="text-sm text-muted-foreground">
                {totalProjects} {totalProjects === 1 ? 'project' : 'projects'}
              </p>
            </div>
          </div>

          {/* Enhanced scrollable content */}
          <div className="modal-content scrollable-content">
            {/* Hero header section */}
            <div 
              className="flex-shrink-0 relative overflow-hidden"
              style={{ background: config.headerBg }}
            >
              <div className="modal-content-padded">
                <div 
                  className={`text-center space-y-4 md:space-y-6 transition-all duration-${ANIMATION_CONFIG.content.duration} ${
                    contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                >
                  {/* Category badge */}
                  <CategoryBadge 
                    icon={config.icon}
                    title={category.title}
                    textColor={config.textColors.badge}
                    isVisible={contentVisible}
                  />

                  {/* Title and subtitle */}
                  <div className="space-y-3 md:space-y-4">
                    <HeaderTitle 
                      title={config.title}
                      titleGradient={config.titleGradient}
                      isVisible={contentVisible}
                    />
                    
                    <HeaderSubtitle 
                      subtitle={config.subtitle}
                      textColor={config.textColors.subtitle}
                      isVisible={contentVisible}
                    />

                    <ProjectCount 
                      count={totalProjects}
                      textColor={config.textColors.count}
                      isVisible={contentVisible}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Main content area */}
            <div className="modal-content-padded">
              <div className="space-y-8 md:space-y-12 max-w-7xl mx-auto">
                {/* Enhanced projects grid */}
                <div 
                  className={`portfolio-modal-grid transition-all duration-800 delay-500 ${
                    contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                >
                  {config.data.map((project: any, index: number) => {
                    const safeDelay = safeCalculateDelay(
                      ANIMATION_CONFIG.stagger.base,
                      index,
                      ANIMATION_CONFIG.stagger.increment
                    );
                    
                    return (
                    <div
                      key={project.id}
                      className="transition-all duration-300"
                      style={{
                        transitionDelay: `${safeDelay}ms`,
                        opacity: contentVisible ? 1 : 0,
                        transform: contentVisible ? 'translateY(0)' : 'translateY(20px)'
                      }}
                    >
                      <ProjectCardFactory
                        project={project}
                        projectType={config.cardType}
                        onClick={() => handleProjectClick(project.id)}
                      />
                    </div>
                  );
                  })}
                </div>

                {/* Enhanced CTA section */}
                <CTASection 
                  config={config}
                  category={category}
                  onClose={onClose}
                  isVisible={contentVisible}
                />

                {/* Safe area bottom padding */}
                <div className="h-8 md:h-4" />
              </div>
            </div>
          </div>
        </div>
      </ModalOverlay>

      {/* Detail modal */}
      {selectedProject && renderDetailModal()}
    </>
  );
}