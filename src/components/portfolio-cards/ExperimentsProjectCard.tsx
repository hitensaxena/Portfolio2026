import { memo, useMemo } from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Experiment } from '../../data/portfolioTypes';

/**
 * ExperimentsProjectCard Component - Optimized with Mobile-First Design
 * 
 * Enhanced experiments project card with improved layout, content hierarchy, and mobile UX
 * All original functionality, colors, and animations preserved
 */

// Component interfaces
interface ExperimentsProjectCardProps {
  project: Experiment;
  onClick: () => void;
  className?: string;
}

// Configuration constants
const STATUS_CONFIG = {
  'completed': { 
    label: 'Live Demo', 
    color: 'bg-emerald-100 text-emerald-700', 
    dot: 'bg-emerald-500' 
  },
  'in-progress': { 
    label: 'Building', 
    color: 'bg-amber-100 text-amber-700', 
    dot: 'bg-amber-500' 
  },
  'concept': { 
    label: 'Experiment', 
    color: 'bg-cyan-100 text-cyan-700', 
    dot: 'bg-cyan-500' 
  }
};

const CARD_CONFIG = {
  gradientBackground: 'from-cyan-50 to-cyan-100',
  borderColor: 'border-cyan-200/30',
  iconBackground: 'bg-cyan-500/10',
  iconColor: 'text-cyan-600',
  hoverColor: 'text-cyan-600',
  badgeBackground: 'bg-cyan-50',
  badgeColor: 'text-cyan-700',
  borderAccent: 'border-cyan-100',
  linkAccent: 'text-cyan-600',
  linkValueAccent: 'text-cyan-800'
};

// Enhanced fallback icon component
const ExperimentsFallbackIcon = () => (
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
          d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" 
        />
      </svg>
    </div>
    <p className={`${CARD_CONFIG.iconColor} text-sm font-medium`}>Experiment</p>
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

// Enhanced year badge component
const YearBadge = ({ year }: { year: number | string }) => (
  <div className="absolute top-3 left-3">
    <div className="bg-white/90 backdrop-blur-md text-slate-700 px-3 py-1.5 rounded-full text-xs font-medium border border-white/20 shadow-sm">
      {year}
    </div>
  </div>
);

// Enhanced tags section component
const TagsSection = ({ tags }: { tags: string[] }) => {
  const displayTags = tags.slice(0, 3);
  const remainingCount = tags.length - 3;

  return (
    <div className="flex flex-wrap gap-1.5">
      {displayTags.map((tag, index) => (
        <span
          key={index}
          className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium ${CARD_CONFIG.badgeBackground} ${CARD_CONFIG.badgeColor} transition-all duration-200 hover:scale-105`}
        >
          {tag}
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
  project: Experiment; 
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
          <ExperimentsFallbackIcon />
        </div>
      )}
    </div>

    {/* Enhanced status badge */}
    <StatusBadge status={status} />

    {/* Enhanced year badge */}
    <YearBadge year={project.year} />
  </div>
);

// Main component
const ExperimentsProjectCard = memo(function ExperimentsProjectCard({ 
  project, 
  onClick, 
  className = '' 
}: ExperimentsProjectCardProps) {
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
      aria-label={`View experiment: ${project.title}`}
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

        {/* Enhanced tags section */}
        {project.tags && project.tags.length > 0 && (
          <TagsSection tags={project.tags} />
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
export type { ExperimentsProjectCardProps };

// Default export
export default ExperimentsProjectCard;