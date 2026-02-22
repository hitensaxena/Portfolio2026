import { memo, useMemo } from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { UXCaseStudy } from '../../data/portfolioTypes';

/**
 * UXUIProjectCard Component - Consistent with Portfolio Card Design
 * 
 * Enhanced UX case study card with improved layout, content hierarchy, and mobile UX
 * Following the same pattern as FrontendProjectCard and CreativeProjectCard
 */

// Component interfaces
interface UXUIProjectCardProps {
  project?: UXCaseStudy;     // Added for compatibility with ProjectCardFactory
  caseStudy?: UXCaseStudy;   // Keep existing prop for backward compatibility
  onClick: () => void;
  className?: string;
}

// Configuration constants
const STATUS_CONFIG = {
  'completed': { 
    label: 'Published', 
    color: 'bg-blue-100 text-blue-700', 
    dot: 'bg-blue-500' 
  },
  'in-progress': { 
    label: 'In Progress', 
    color: 'bg-orange-100 text-orange-700', 
    dot: 'bg-orange-500' 
  },
  'concept': { 
    label: 'Concept', 
    color: 'bg-gray-100 text-gray-700', 
    dot: 'bg-gray-500' 
  }
};

const CARD_CONFIG = {
  gradientBackground: 'from-blue-50 to-indigo-100',
  borderColor: 'border-blue-200/30',
  iconBackground: 'bg-blue-500/10',
  iconColor: 'text-blue-600',
  hoverColor: 'text-blue-600',
  badgeBackground: 'bg-blue-50',
  badgeColor: 'text-blue-700',
  borderAccent: 'border-blue-100',
  metricAccent: 'text-blue-600',
  metricValueAccent: 'text-blue-800'
};

// Enhanced fallback icon component
const UXUIFallbackIcon = () => (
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
          d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" 
        />
      </svg>
    </div>
    <p className={`${CARD_CONFIG.iconColor} text-sm font-medium`}>UX Case Study</p>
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

// Enhanced tools section component (using tools as tags like other project cards)
const ToolsSection = ({ tools }: { tools: string[] }) => {
  const displayTools = tools.slice(0, 3);
  const remainingCount = tools.length - 3;

  return (
    <div className="flex flex-wrap gap-1.5">
      {displayTools.map((tool, index) => (
        <span
          key={index}
          className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium ${CARD_CONFIG.badgeBackground} ${CARD_CONFIG.badgeColor} transition-all duration-200 hover:scale-105`}
        >
          {tool}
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
  project: UXCaseStudy; 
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
          <UXUIFallbackIcon />
        </div>
      )}
    </div>

    {/* Enhanced status badge */}
    <StatusBadge status={status} />

    {/* Enhanced category badge */}
    <CategoryBadge categoryTag="UX/UI Design" />
  </div>
);

// Main component
const UXUIProjectCard = memo(function UXUIProjectCard({ 
  project, 
  caseStudy, 
  onClick, 
  className = '' 
}: UXUIProjectCardProps) {
  // Use project first (from factory), then fallback to caseStudy (for backward compatibility)
  const actualCaseStudy = project || caseStudy;

  // Defensive checks to prevent undefined errors
  if (!actualCaseStudy) {
    return null;
  }

  // Memoized status configuration
  const status = useMemo(() => 
    STATUS_CONFIG[actualCaseStudy.status as keyof typeof STATUS_CONFIG] || STATUS_CONFIG['concept'],
    [actualCaseStudy.status]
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
      aria-label={`View UX case study: ${actualCaseStudy.title}`}
    >
      {/* Enhanced project image */}
      <ProjectImage project={actualCaseStudy} status={status} />

      {/* Enhanced project info */}
      <div className="space-y-4">
        {/* Title and description */}
        <div className="space-y-2">
          <h3 className={`text-lg font-semibold text-foreground line-clamp-2 group-hover:${CARD_CONFIG.hoverColor} transition-colors duration-300`}>
            {actualCaseStudy.title}
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
            {actualCaseStudy.overview || 'UX case study exploring user experience design principles and methodologies.'}
          </p>
        </div>

        {/* Enhanced tools section - only render if tools exists and has content */}
        {actualCaseStudy.tools && Array.isArray(actualCaseStudy.tools) && actualCaseStudy.tools.length > 0 && (
          <ToolsSection tools={actualCaseStudy.tools} />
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
export type { UXUIProjectCardProps };

// Default export
export default UXUIProjectCard;