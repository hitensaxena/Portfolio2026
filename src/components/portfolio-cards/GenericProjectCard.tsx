import { ImageWithFallback } from '../figma/ImageWithFallback';
import { UXCaseStudy, FrontendProject, CreativeDesignPost, AutomationProject, Experiment } from '../../data/portfolioTypes';

interface GenericProjectCardProps {
  project: UXCaseStudy | FrontendProject | CreativeDesignPost | AutomationProject | Experiment;
  onClick: () => void;
  variant?: string;
}

export default function GenericProjectCard({ project, onClick, variant = 'generic' }: GenericProjectCardProps) {
  const statusConfig = {
    'completed': { label: 'Completed', color: 'bg-green-100 text-green-700', dot: 'bg-green-500' },
    'in-progress': { label: 'In Progress', color: 'bg-blue-100 text-blue-700', dot: 'bg-blue-500' },
    'concept': { label: 'Concept', color: 'bg-purple-100 text-purple-700', dot: 'bg-purple-500' }
  };

  const variantConfig = {
    'ux-case-study': { 
      bgGradient: 'from-blue-50 to-blue-100', 
      borderColor: 'border-blue-200/30',
      hoverColor: 'group-hover:text-blue-600',
      tagColor: 'bg-blue-50 text-blue-700',
      borderAccent: 'border-blue-100',
      accentColor: 'text-blue-600',
      accentColorDark: 'text-blue-800',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
        </svg>
      )
    },
    'frontend-project': { 
      bgGradient: 'from-green-50 to-green-100', 
      borderColor: 'border-green-200/30',
      hoverColor: 'group-hover:text-green-600',
      tagColor: 'bg-green-50 text-green-700',
      borderAccent: 'border-green-100',
      accentColor: 'text-green-600',
      accentColorDark: 'text-green-800',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      )
    },
    'creative-design': { 
      bgGradient: 'from-purple-50 to-purple-100', 
      borderColor: 'border-purple-200/30',
      hoverColor: 'group-hover:text-purple-600',
      tagColor: 'bg-purple-50 text-purple-700',
      borderAccent: 'border-purple-100',
      accentColor: 'text-purple-600',
      accentColorDark: 'text-purple-800',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
        </svg>
      )
    },
    'automation': { 
      bgGradient: 'from-red-50 to-red-100', 
      borderColor: 'border-red-200/30',
      hoverColor: 'group-hover:text-red-600',
      tagColor: 'bg-red-50 text-red-700',
      borderAccent: 'border-red-100',
      accentColor: 'text-red-600',
      accentColorDark: 'text-red-800',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    'experiment': { 
      bgGradient: 'from-cyan-50 to-cyan-100', 
      borderColor: 'border-cyan-200/30',
      hoverColor: 'group-hover:text-cyan-600',
      tagColor: 'bg-cyan-50 text-cyan-700',
      borderAccent: 'border-cyan-100',
      accentColor: 'text-cyan-600',
      accentColorDark: 'text-cyan-800',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      )
    },
    'generic': { 
      bgGradient: 'from-gray-50 to-gray-100', 
      borderColor: 'border-gray-200/30',
      hoverColor: 'group-hover:text-gray-600',
      tagColor: 'bg-gray-50 text-gray-700',
      borderAccent: 'border-gray-100',
      accentColor: 'text-gray-600',
      accentColorDark: 'text-gray-800',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      )
    }
  };

  const status = statusConfig[project.status] || statusConfig['concept'];
  const config = variantConfig[variant as keyof typeof variantConfig] || variantConfig.generic;

  // Get thumbnail - prioritize dedicated thumbnail field, fallback to first image/screenshot
  const getThumbnail = () => {
    // Check if project has thumbnail field
    if ('thumbnail' in project && project.thumbnail) {
      return project.thumbnail;
    }
    
    // Fallback to first image for different project types
    if ('images' in project && project.images?.[0]) {
      return {
        src: project.images[0].src,
        alt: project.images[0].alt,
        placeholder: undefined
      };
    }
    
    if ('screenshots' in project && project.screenshots?.[0]) {
      return {
        src: project.screenshots[0].src,
        alt: project.screenshots[0].alt,
        placeholder: undefined
      };
    }
    
    return null;
  };

  const thumbnail = getThumbnail();

  // Get description based on project type
  const getDescription = () => {
    if ('overview' in project) return project.overview;
    if ('description' in project) return project.description;
    if ('subtitle' in project) return project.subtitle;
    return '';
  };

  // Get tags/technologies based on project type
  const getTags = () => {
    if ('tools' in project) return project.tools?.slice(0, 3) || [];
    if ('techStack' in project) return project.techStack?.slice(0, 3) || [];
    if ('toolsUsed' in project) return project.toolsUsed?.slice(0, 3) || [];
    if ('tags' in project) return project.tags?.slice(0, 3) || [];
    return [];
  };

  const tags = getTags();

  return (
    <div
      className="portfolio-project-card group cursor-pointer"
      onClick={onClick}
    >
      {/* Project Thumbnail */}
      <div className="relative -m-6 md:-m-8 mb-4 md:mb-6">
        <div className={`aspect-video rounded-t-3xl md:rounded-t-[2rem] overflow-hidden bg-gradient-to-br ${config.bgGradient} border-b ${config.borderColor}`}>
          {thumbnail ? (
            <ImageWithFallback
              src={thumbnail.src}
              alt={thumbnail.alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center space-y-3">
                <div className={`w-12 h-12 bg-opacity-10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto ${config.accentColor.replace('text-', 'bg-').replace('-600', '-500/10')}`}>
                  <div className={config.accentColor}>
                    {config.icon}
                  </div>
                </div>
                <p className={`text-sm font-medium ${config.accentColor}`}>
                  {variant.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Status Badge */}
        <div className="absolute top-3 right-3">
          <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md ${status.color} border border-white/20 shadow-sm`}>
            <div className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
            {status.label}
          </div>
        </div>

        {/* Year/Client Badge */}
        <div className="absolute top-3 left-3">
          <div className="bg-white/90 backdrop-blur-md text-slate-700 px-3 py-1.5 rounded-full text-xs font-medium border border-white/20 shadow-sm">
            {'year' in project ? project.year : ('client' in project && project.client) || 'Project'}
          </div>
        </div>
      </div>

      {/* Project Info */}
      <div className="space-y-4">
        <div className="space-y-2">
          <h3 className={`text-lg font-semibold text-foreground line-clamp-2 ${config.hoverColor} transition-colors duration-300`}>
            {project.title}
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
            {getDescription()}
          </p>
        </div>

        {/* Tags/Tools */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag, index) => (
              <span
                key={index}
                className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium ${config.tagColor} transition-all duration-200`}
              >
                {tag}
              </span>
            ))}
            {('tools' in project && project.tools && project.tools.length > 3) ||
             ('techStack' in project && project.techStack && project.techStack.length > 3) ||
             ('toolsUsed' in project && project.toolsUsed && project.toolsUsed.length > 3) ||
             ('tags' in project && project.tags && project.tags.length > 3) ? (
              <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-gray-50 text-gray-600">
                +{(('tools' in project && project.tools?.length) ||
                   ('techStack' in project && project.techStack?.length) ||
                   ('toolsUsed' in project && project.toolsUsed?.length) ||
                   ('tags' in project && project.tags?.length) || 3) - 3} more
              </span>
            ) : null}
          </div>
        )}

        {/* Bottom Info */}
        <div className={`flex items-center justify-between text-sm pt-2 border-t ${config.borderAccent}`}>
          <span className={`font-medium ${config.accentColor}`}>
            {variant.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
          </span>
          {'year' in project && (
            <span className={`font-semibold ${config.accentColorDark}`}>
              {project.year}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}