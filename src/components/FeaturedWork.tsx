import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import FeaturedDetailModal from './FeaturedDetailModal';
import { 
  getFeaturedProjects, 
  getFeaturedWorkContent, 
  type FeaturedProject 
} from '../data/featuredwork';

/**
 * FeaturedWork Component - Optimized Version
 * 
 * Clean, well-organized featured work section with maintained visual design
 * All original colors, animations, and functionality preserved
 */

interface ProjectMetric {
  label: string;
  value: string;
  description?: string;
}

interface Collaborator {
  name: string;
  role: string;
  avatar?: string;
}

// Category styling configuration
const CATEGORY_STYLES = {
  gradients: {
    'ux-ui': 'from-blue-50 via-blue-100 to-blue-200',
    'frontend': 'from-purple-50 via-purple-100 to-purple-200',
    'fullstack': 'from-emerald-50 via-teal-100 to-cyan-200',
    'mobile': 'from-pink-50 via-pink-100 to-pink-200',
    'ai-automation': 'from-[#51a351]/20 via-[#51a351]/30 to-[#51a351]/40'
  },
  accents: {
    'ux-ui': 'bg-blue-500',
    'frontend': 'bg-purple-500',
    'fullstack': 'bg-gradient-to-br from-emerald-500 to-teal-600',
    'mobile': 'bg-pink-500',
    'ai-automation': 'bg-[#51a351]'
  },
  borders: {
    'ux-ui': 'border-blue-200/50',
    'frontend': 'border-purple-200/50',
    'fullstack': 'border-teal-200/50',
    'mobile': 'border-pink-200/50',
    'ai-automation': 'border-[#51a351]/30'
  },
  colors: {
    'ux-ui': {
      primary: '#3b82f6',
      secondary: '#93c5fd',
      accent: '#2563eb'
    },
    'frontend': {
      primary: '#8b5cf6',
      secondary: '#c4b5fd',
      accent: '#7c3aed'
    },
    'fullstack': {
      primary: '#10b981',
      secondary: '#34d399',
      accent: '#059669'
    },
    'mobile': {
      primary: '#ec4899',
      secondary: '#f9a8d4',
      accent: '#db2777'
    },
    'ai-automation': {
      primary: '#51a351',
      secondary: '#90d690',
      accent: '#51a351'
    }
  }
};

// Company logo component
const CompanyLogo = ({ company }: { company?: FeaturedProject['company'] }) => {
  if (!company?.logo) return null;

  return (
    <div className="flex-shrink-0 mt-1">
      <ImageWithFallback
        src={company.logo}
        alt={`${company.name} logo`}
        className="w-8 h-8 rounded-full object-cover ring-2 ring-white/60 shadow-sm"
      />
    </div>
  );
};

// Project metrics preview component
const ProjectMetrics = ({ metrics }: { metrics?: ProjectMetric[] }) => {
  if (!metrics || metrics.length === 0) return null;

  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        {metrics.slice(0, 2).map((metric) => (
          <div
            key={metric.label}
            className="bg-white/60 backdrop-blur-sm rounded-lg p-3 text-center border border-white/40"
          >
            <div className="text-lg font-bold text-gray-900">
              {metric.value}
            </div>
            <div className="text-xs text-gray-600">
              {metric.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Project thumbnail component
const ProjectThumbnail = ({ thumbnail, title }: { thumbnail?: FeaturedProject['thumbnail']; title: string }) => {
  if (!thumbnail) return null;

  return (
    <div className="relative aspect-[16/9] overflow-hidden">
      <ImageWithFallback
        src={thumbnail.src}
        alt={thumbnail.alt}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
    </div>
  );
};

// Project card component
function ProjectCard({ 
  id,
  title, 
  subtitle,
  description, 
  image,
  thumbnail,
  year, 
  category, 
  status, 
  featured, 
  technologies,
  metrics, 
  role,
  company,
  onViewProject 
}: FeaturedProject & { onViewProject: () => void }) {

  // Get category styling
  const gradient = CATEGORY_STYLES.gradients[category] || 'from-gray-50 via-gray-100 to-gray-200';
  const accentColor = CATEGORY_STYLES.accents[category] || 'bg-gray-500';
  const borderColor = CATEGORY_STYLES.borders[category] || 'border-gray-200/50';

  return (
    <div 
      className={`relative bg-gradient-to-br ${gradient} rounded-2xl shadow-lg border ${borderColor} overflow-hidden group cursor-pointer transition-all duration-500 hover:shadow-2xl backdrop-blur-sm hover:-translate-y-2 hover:scale-[1.02]`}
      onClick={onViewProject}
    >
      {/* Background decoration */}
      <div className={`absolute -top-6 -right-6 w-24 h-24 ${accentColor} opacity-20 rounded-full blur-2xl group-hover:scale-110 group-hover:opacity-30 transition-all duration-500`} />
      
      {/* Project thumbnail */}
      <ProjectThumbnail thumbnail={thumbnail} title={title} />
      
      {/* Card content */}
      <div className="relative z-10 px-6 pt-5 pb-6 space-y-4">
        {/* Header with company logo and title */}
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <CompanyLogo company={company} />
            <div className="flex-1 min-w-0">
              <h3 className="text-xl md:text-2xl font-semibold text-gray-900 leading-tight hover:scale-[1.01] transition-transform duration-300">
                {title}
              </h3>
              {subtitle && (
                <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Key metrics preview */}
        <ProjectMetrics metrics={metrics} />

        {/* Click for details footer */}
        <div className="pt-3 border-t border-white/40">
          <div className="text-center">
            <span className="text-sm text-gray-600 font-medium">
              Click for details
            </span>
          </div>
        </div>
      </div>

      {/* Hover effects */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-white/30 transition-colors duration-300 pointer-events-none" />
    </div>
  );
}

// Section header component
const SectionHeader = ({ content }: { content: ReturnType<typeof getFeaturedWorkContent> }) => {
  const titleWords = content.title.split(' ');
  const firstWord = titleWords[0];
  const secondWord = titleWords[1];

  return (
    <div className="text-center space-y-6">
      <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold text-gray-900 leading-tight hover:scale-[1.01] transition-transform duration-300">
        {firstWord}{" "}
        <span className="text-[#51a351] relative">
          {secondWord}
          <div className="absolute -bottom-2 left-0 w-full h-1 bg-[#51a351]/30 rounded-full" />
        </span>
      </h2>
      <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
        {content.description}
      </p>
    </div>
  );
};

// Background decorations component
const BackgroundDecorations = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute top-20 -right-20 w-96 h-96 bg-[#51a351]/10 rounded-full blur-3xl" />
    <div className="absolute bottom-20 -left-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl" />
  </div>
);

// Main featured work section component
export default function FeaturedWork() {
  // Data and state
  const featuredWorkContent = getFeaturedWorkContent();
  const projects = getFeaturedProjects();
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);

  // Event handlers
  const handleViewProject = (project: FeaturedProject) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  // Function to get category style based on project category
  const getCategoryStyle = (category: string) => {
    return CATEGORY_STYLES.colors[category as keyof typeof CATEGORY_STYLES.colors] || CATEGORY_STYLES.colors['ux-ui'];
  };

  return (
    <section 
      id="featuredwork" 
      className="relative bg-gradient-to-br from-[#f0fff4] via-[#f3fff3] to-[#ecfdf5] section-spacing overflow-hidden" 
      data-name="featured-work"
    >
      {/* Background decorations */}
      <BackgroundDecorations />

      <div className="section-container relative">
        <div className="space-y-12 lg:space-y-16">
          {/* Section header */}
          <SectionHeader content={featuredWorkContent} />
          
          {/* Projects grid */}
          <div className="featured-work-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                {...project}
                onViewProject={() => handleViewProject(project)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Featured detail modal */}
      {selectedProject && (
        <FeaturedDetailModal
          project={selectedProject}
          onClose={handleCloseModal}
        />
      )}
    </section>
  );
}