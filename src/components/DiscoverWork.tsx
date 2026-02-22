import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import PortfolioCategoryModal from './PortfolioCategoryModal';
import ProjectModalFactory from './ProjectModalFactory';
import { 
  type PortfolioProject,
  type ProjectCategory,
  getProjectsByCategory,
  portfolioCategories,
  automationProjects,
  experiments 
} from '../data/portfolioData';

/**
 * DiscoverWork Component - Optimized Version
 * 
 * Clean, well-organized portfolio discovery section with maintained visual design
 * All original colors, animations, and functionality preserved
 */

interface WorkCategory {
  id: string;
  title: string;
  description: string;
  gradient: string;
  icon: React.ReactNode;
  image?: string;
  tags: string[];
  featured?: boolean;
}

// Category configuration with icons and styling
const WORK_CATEGORIES: WorkCategory[] = [
  {
    id: "ux-ui-design",
    title: "UX/UI Design",
    description: "Creating intuitive and beautiful digital experiences through user-centered design principles and modern aesthetics.",
    gradient: "from-blue-500/20 via-blue-600/20 to-indigo-600/20",
    tags: ["User Research", "Interface Design", "Prototyping", "Design Systems"],
    featured: true,
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
      </svg>
    )
  },
  {
    id: "frontend-development",
    title: "Frontend Development",
    description: "Building responsive, performant web applications using modern frameworks and cutting-edge technologies.",
    gradient: "from-[#51a351]/20 via-[#51a351]/25 to-green-600/20",
    tags: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
    featured: true,
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    )
  },
  {
    id: "creative-design",
    title: "Creative Design",
    description: "Exploring visual storytelling through graphic design, branding, and creative digital experiences.",
    gradient: "from-purple-500/20 via-pink-500/20 to-rose-500/20",
    tags: ["Brand Identity", "Graphics", "Visual Design", "Creative Direction"],
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
      </svg>
    )
  },
  {
    id: "ai-automation",
    title: "AI & Automation",
    description: "Leveraging artificial intelligence and automation tools to optimize workflows and enhance user experiences.",
    gradient: "from-orange-500/20 via-amber-500/20 to-yellow-500/20",
    tags: ["AI Integration", "Workflow Automation", "Smart UX", "Process Optimization"],
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    id: "code-experiments",
    title: "Experiments",
    description: "Innovative prototypes and experimental projects that push the boundaries of design and technology.",
    gradient: "from-teal-500/20 via-cyan-500/20 to-blue-500/20",
    tags: ["Prototyping", "Innovation", "R&D", "Concept Design"],
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    )
  }
];

// Category mapping configuration
const CATEGORY_MAPPING: Record<string, ProjectCategory> = {
  'ux-ui-design': 'ux-ui',
  'frontend-development': 'frontend',
  'creative-design': 'creative',
  'ai-automation': 'ai-automation',
  'code-experiments': 'experiments'
};

// Icon mapping for categories
const CATEGORY_ICONS: Record<string, string> = {
  'ux-ui-design': '🎨',
  'frontend-development': '💻',
  'creative-design': '🎭',
  'ai-automation': '🤖',
  'code-experiments': '🧪'
};

// Gradient mapping for categories
const CATEGORY_GRADIENTS: Record<string, string> = {
  'ux-ui-design': 'from-blue-500 to-purple-600',
  'frontend-development': 'from-green-500 to-blue-500',
  'creative-design': 'from-orange-500 to-pink-500',
  'ai-automation': 'from-cyan-500 to-blue-600',
  'code-experiments': 'from-indigo-500 to-purple-600'
};

// Helper function to get project count for category
const getProjectCount = (categoryId: string): number => {
  const categoryData = portfolioCategories.find(cat => cat.id === categoryId);
  return categoryData?.count || 0;
};

// Helper function to get icon for category
const getIconForCategory = (categoryId: string): string => {
  return CATEGORY_ICONS[categoryId] || '📁';
};

// Helper function to get gradient for category
const getGradientForCategory = (categoryId: string): string => {
  return CATEGORY_GRADIENTS[categoryId] || 'from-gray-500 to-gray-600';
};

// Skill tags component
const SkillTags = ({ tags }: { tags: string[] }) => (
  <div className="relative z-10 space-y-3">
    <h4 className="text-sm font-semibold text-gray-800 flex items-center gap-2">
      <span className="w-1 h-4 bg-white/50 rounded-full" />
      Key Skills
    </h4>
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="px-3 py-1.5 bg-white/60 backdrop-blur-sm text-gray-700 text-xs font-medium rounded-lg border border-white/40 hover:bg-white/80 hover:scale-105 hover:-translate-y-0.5 transition-all duration-200 cursor-default"
        >
          {tag}
        </span>
      ))}
    </div>
  </div>
);

// Category header component
const CategoryHeader = ({ category }: { category: WorkCategory }) => (
  <div className="relative z-10 flex items-start gap-4 mb-6">
    <div className="text-gray-700 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
      {category.icon}
    </div>
    
    <div className="flex-1 min-w-0">
      <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-2 leading-tight hover:scale-[1.01] transition-transform duration-300">
        {category.title}
      </h3>
      <p className="text-sm md:text-base text-gray-700 leading-relaxed">
        {category.description}
      </p>
    </div>
  </div>
);

// Work category card component
function WorkCategoryCard({ 
  category, 
  onCategoryClick 
}: { 
  category: WorkCategory; 
  onCategoryClick: (categoryId: string) => void;
}) {
  const handleCategoryClick = () => {
    onCategoryClick(category.id);
  };

  return (
    <button
      className={`portfolio-nav-card bg-gradient-to-br ${category.gradient} group w-full text-left focus-ring`}
      onClick={handleCategoryClick}
      aria-label={`Explore ${category.title} projects`}
    >
      {/* Background decoration */}
      <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-110 group-hover:opacity-30 transition-all duration-500" />
      
      {/* Category header */}
      <CategoryHeader category={category} />

      {/* Skill tags */}
      <SkillTags tags={category.tags} />

      {/* Hover effects */}
      <div className="absolute inset-0 rounded-xl md:rounded-2xl bg-gradient-to-br from-white/5 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      <div className="absolute inset-0 rounded-xl md:rounded-2xl border-2 border-transparent group-hover:border-white/30 transition-colors duration-300 pointer-events-none" />
    </button>
  );
}

// Section header component
const SectionHeader = () => (
  <div className="text-center space-y-6">
    <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold text-gray-900 leading-tight hover:scale-[1.01] transition-transform duration-300">
      Explore My{" "}
      <span className="text-[#51a351] relative">
        Portfolio
        <div className="absolute -bottom-2 left-0 w-full h-1 bg-[#51a351]/30 rounded-full" />
      </span>
    </h2>
    <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
      Discover different facets of my work across design, development, and creative expression - each category represents years of passion and expertise
    </p>
  </div>
);

// Background decorations component
const BackgroundDecorations = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute top-20 -right-20 w-96 h-96 bg-[#51a351]/10 rounded-full blur-3xl" />
    <div className="absolute bottom-20 -left-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl" />
  </div>
);

// Main discover work section component
export default function DiscoverWork() {
  // State management
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  // Event handlers
  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory(categoryId);
  };

  const handleProjectSelect = (project: PortfolioProject) => {
    setSelectedProject(project);
  };

  const handleCloseCategory = () => {
    setSelectedCategory(null);
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
  };

  // Get modal content for selected category
  const getModalContent = () => {
    if (!selectedCategory) return null;

    const newCategoryType = CATEGORY_MAPPING[selectedCategory];
    
    if (newCategoryType) {
      const projects = getProjectsByCategory(newCategoryType);
      
      // Create the proper category object that PortfolioCategoryModal expects
      const categoryInfo = WORK_CATEGORIES.find(cat => cat.id === selectedCategory);
      const projectCount = getProjectCount(selectedCategory);
      
      const categoryData = {
        id: selectedCategory,
        title: categoryInfo?.title || 'Portfolio Category',
        description: categoryInfo?.description || 'Portfolio projects and case studies.',
        icon: getIconForCategory(selectedCategory),
        count: projectCount,
        gradient: getGradientForCategory(selectedCategory)
      };
      
      return { categoryData };
    }
    
    return null;
  };

  const modalContent = getModalContent();
  
  return (
    <section 
      id="portfolio" 
      className="relative bg-gradient-to-br from-gray-50 via-white to-gray-50/50 section-spacing overflow-hidden" 
      data-name="discover-work"
    >
      {/* Background decorations */}
      <BackgroundDecorations />

      <div className="section-container relative">
        <div className="space-y-12 lg:space-y-16">
          {/* Section header */}
          <SectionHeader />
          
          {/* Portfolio grid */}
          <div className="portfolio-grid">
            {WORK_CATEGORIES.map((category) => (
              <WorkCategoryCard
                key={category.id}
                category={category}
                onCategoryClick={handleCategoryClick}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Portfolio category modal */}
      {selectedCategory && modalContent && (
        <PortfolioCategoryModal
          category={modalContent.categoryData}
          onClose={handleCloseCategory}
        />
      )}

      {/* Project detail modal */}
      {selectedProject && (
        <ProjectModalFactory
          project={selectedProject}
          projectType="portfolio"
          onClose={handleCloseProject}
        />
      )}
    </section>
  );
}