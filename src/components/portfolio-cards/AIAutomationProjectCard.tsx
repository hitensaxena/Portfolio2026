import { memo, useMemo } from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { AutomationProject } from '../../data/portfolioTypes';

/**
 * AIAutomationProjectCard Component - Optimized with Mobile-First Design
 * 
 * Enhanced AI automation project card with improved layout, content hierarchy, and mobile UX
 * All original functionality, colors, and animations preserved
 */

// Component interfaces
interface AIAutomationProjectCardProps {
  project: AutomationProject;
  onClick: () => void;
  className?: string;
}

// Configuration constants
const STATUS_CONFIG = {
  'completed': { 
    label: 'Automated', 
    color: 'bg-red-100 text-red-700', 
    dot: 'bg-red-500' 
  },
  'in-progress': { 
    label: 'Building', 
    color: 'bg-orange-100 text-orange-700', 
    dot: 'bg-orange-500' 
  },
  'concept': { 
    label: 'Concept', 
    color: 'bg-purple-100 text-purple-700', 
    dot: 'bg-purple-500' 
  }
};

const CARD_CONFIG = {
  gradientBackground: 'from-red-50 to-red-100',
  borderColor: 'border-red-200/30',
  iconBackground: 'bg-red-500/10',
  iconColor: 'text-red-600',
  hoverColor: 'text-red-600',
  badgeBackground: 'bg-red-50',
  badgeColor: 'text-red-700',
  borderAccent: 'border-red-100',
  resultAccent: 'text-red-600',
  resultValueAccent: 'text-red-800'
};

// Enhanced fallback icon component
const AIAutomationFallbackIcon = () => (
  <div className="text-center space-y-3">
    <div className={`w-12 h-12 ${CARD_CONFIG.iconBackground} backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto`}>
      <svg 
        className={`w-5 h-5 ${CARD_CONFIG.iconColor}`} 
        fill="none" 
        viewBox="0 0 24 24" 
        stroke="currentColor"
        aria-hidden="true"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={1.5} 
          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" 
        />
      </svg>
    </div>
    <p className={`${CARD_CONFIG.iconColor} text-sm font-medium`}>AI Automation</p>
  </div>
);

// Enhanced status badge component
const StatusBadge = ({ status }: { status: typeof STATUS_CONFIG[keyof typeof STATUS_CONFIG] }) => (
  <div className="absolute top-3 right-3">
    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md ${status.color} border border-white/20 shadow-sm`}>
      <div className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
      {status.label}
    </div>
  </div>
);

// Enhanced category badge component
const CategoryBadge = ({ categoryTag }: { categoryTag: string }) => (
  <div className="absolute top-3 left-3">
    <div className="bg-white/90 backdrop-blur-md text-slate-700 px-3 py-1.5 rounded-full text-xs font-medium border border-white/20 shadow-sm">
      {categoryTag}
    </div>
  </div>
);

// Enhanced tech stack section component
const TechStackSection = ({ techStack }: { techStack: string[] }) => {
  const displayTech = techStack.slice(0, 3);
  const remainingCount = techStack.length - 3;

  return (
    <div className="flex flex-wrap gap-1.5">
      {displayTech.map((tech, index) => (
        <span
          key={index}
          className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium ${CARD_CONFIG.badgeBackground} ${CARD_CONFIG.badgeColor} transition-all duration-200 hover:scale-105`}
        >
          {tech}
        </span>
      ))}
      {remainingCount > 0 && (
        <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-gray-50 text-gray-600">
          +{remainingCount} more
        </span>
      )}
    </div>
  );
};

// Mobile-optimized click section component
const MobileClickSection = () => (
  <div className="mobile-click-section">
    <div className="mobile-click-left">
      <div className="mobile-click-ellipse"></div>
      <span>Click for details</span>
    </div>
    <div className="mobile-click-right">
      View details
    </div>
  </div>
);

// Enhanced project image component
const ProjectImage = ({ 
  project, 
  status 
}: { 
  project: AutomationProject; 
  status: typeof STATUS_CONFIG[keyof typeof STATUS_CONFIG];
}) => (
  <div className="relative -m-6 md:-m-8 mb-4 md:mb-6">
    <div className={`aspect-video rounded-t-3xl md:rounded-t-[2rem] overflow-hidden bg-gradient-to-br ${CARD_CONFIG.gradientBackground} border-b ${CARD_CONFIG.borderColor}`}>
      {project.thumbnail ? (
        <ImageWithFallback
          src={project.thumbnail.src}
          alt={project.thumbnail.alt}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <AIAutomationFallbackIcon />
        </div>
      )}
    </div>

    {/* Enhanced status badge */}
    <StatusBadge status={status} />

    {/* Enhanced category badge */}
    <CategoryBadge categoryTag={project.categoryTag} />
  </div>
);

// Main component
const AIAutomationProjectCard = memo(function AIAutomationProjectCard({ 
  project, 
  onClick, 
  className = '' 
}: AIAutomationProjectCardProps) {
  // Memoized status configuration
  const status = useMemo(() => 
    STATUS_CONFIG[project.status as keyof typeof STATUS_CONFIG] || STATUS_CONFIG['concept'],
    [project.status]
  );

  // Enhanced card classes
  const cardClasses = [
    'portfolio-project-card',
    'group',
    'cursor-pointer',
    className
  ].filter(Boolean).join(' ');

  return (
    <div
      className={cardClasses}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`View AI automation project: ${project.title}`}
    >
      {/* Enhanced project image */}
      <ProjectImage project={project} status={status} />

      {/* Enhanced project info */}
      <div className="space-y-4">
        {/* Title and description */}
        <div className="space-y-2">
          <h3 className={`text-lg font-semibold text-foreground line-clamp-2 group-hover:${CARD_CONFIG.hoverColor} transition-colors duration-300`}>
            {project.title}
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Enhanced tech stack section */}
        {project.techStack && project.techStack.length > 0 && (
          <TechStackSection techStack={project.techStack} />
        )}

        {/* Mobile-optimized click section */}
        <MobileClickSection />
      </div>

      {/* Desktop click indicator */}
      <div className="click-indicator" aria-hidden="true">
        <span>View details</span>
        <svg className="click-indicator-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </div>
  );
});

// Enhanced type exports
export type { AIAutomationProjectCardProps };

// Default export
export default AIAutomationProjectCard;