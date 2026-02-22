import { useState, useEffect, useMemo, useCallback } from 'react';
import ModalOverlay from './ModalOverlay';
import { SkillCategory, skillLevelConfig } from '../data/skillsData';

/**
 * SkillDetailModal Component - Optimized with Mobile-First Design
 * 
 * Enhanced skill category detail modal with improved code organization and mobile UX
 * All original functionality, colors, and animations preserved
 */

// Component interfaces
interface SkillDetailModalProps {
  category: SkillCategory | null;
  onClose: () => void;
}

interface SkillCardProps {
  skill: SkillCategory['skills'][0];
  index: number;
  isVisible: boolean;
}

interface StatsSectionProps {
  category: SkillCategory;
  averagePercentage: number;
  expertSkills: number;
  totalProjects: number;
  isVisible: boolean;
}

// Animation configuration
const ANIMATION_CONFIG = {
  contentDelay: 100,
  transitionDuration: 700,
  staggerDelay: 100,
  progressDelay: 200
};

// Enhanced skill level utilities
const getSkillLevelConfig = (level: string) => {
  return skillLevelConfig[level as keyof typeof skillLevelConfig] || skillLevelConfig.learning;
};

const getLevelColor = (level: string) => {
  const config = getSkillLevelConfig(level);
  return `${config.textColor} ${config.bgClass} ${config.borderClass}`;
};

const getLevelLabel = (level: string) => {
  return getSkillLevelConfig(level).label;
};

// Skills statistics component
const SkillsStats = ({ category, averagePercentage, expertSkills, totalProjects, isVisible }: StatsSectionProps) => {
  const stats = [
    { value: category.skills.length, label: 'Skills' },
    { value: `${averagePercentage}%`, label: 'Avg' },
    { value: expertSkills, label: 'Expert' },
    { value: totalProjects, label: 'Projects' }
  ];

  return (
    <div 
      className={`flex justify-center gap-4 md:gap-8 mt-4 md:mt-6 transition-all duration-600 delay-400 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      {stats.map((stat, index) => (
        <div key={stat.label} className="text-center">
          <div className="text-xl md:text-2xl font-bold text-gray-900">{stat.value}</div>
          <div className="text-xs md:text-sm text-gray-600">{stat.label}</div>
        </div>
      ))}
    </div>
  );
};

// Individual skill card component
const SkillCard = ({ skill, index, isVisible }: SkillCardProps) => {
  const levelConfig = useMemo(() => getSkillLevelConfig(skill.level), [skill.level]);

  return (
    <div
      className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
      style={{
        transitionDelay: `${600 + (index * ANIMATION_CONFIG.staggerDelay)}ms`,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(20px)'
      }}
    >
      {/* Skill header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 mb-2 text-sm md:text-base line-clamp-2">
            {skill.name}
          </h3>
          <div className={`inline-flex items-center px-2 py-1 rounded-lg text-xs font-medium border ${getLevelColor(skill.level)}`}>
            {getLevelLabel(skill.level)}
          </div>
        </div>
        <div className="text-right ml-3">
          <div className="text-lg md:text-xl font-bold text-gray-900">{skill.percentage}%</div>
          <div className="text-xs text-gray-500">{skill.yearsExperience}+ years</div>
        </div>
      </div>

      {/* Enhanced progress bar */}
      <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
        <div
          className={`h-2 rounded-full transition-all duration-1000 ${
            skill.level === 'expert' ? 'bg-[#51a351]' :
            skill.level === 'proficient' ? 'bg-blue-500' :
            'bg-orange-500'
          }`}
          style={{
            width: isVisible ? `${skill.percentage}%` : '0%',
            transitionDelay: `${800 + (index * ANIMATION_CONFIG.staggerDelay)}ms`
          }}
        />
      </div>

      {/* Skill description */}
      <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3">
        {skill.description}
      </p>

      {/* Projects section */}
      {skill.projects && skill.projects.length > 0 && (
        <div className="space-y-2">
          <div className="text-xs font-medium text-gray-700">Key Projects:</div>
          <div className="flex flex-wrap gap-1">
            {skill.projects.slice(0, 2).map((project, idx) => (
              <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-md line-clamp-1">
                {project}
              </span>
            ))}
            {skill.projects.length > 2 && (
              <span className="text-xs text-gray-500">+{skill.projects.length - 2}</span>
            )}
          </div>
        </div>
      )}

      {/* Tools section */}
      {skill.tools && skill.tools.length > 0 && (
        <div className="space-y-2 mt-3">
          <div className="text-xs font-medium text-gray-700">Tools:</div>
          <div className="flex flex-wrap gap-1">
            {skill.tools.slice(0, 3).map((tool, idx) => (
              <span key={idx} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-md">
                {tool}
              </span>
            ))}
            {skill.tools.length > 3 && (
              <span className="text-xs text-gray-500">+{skill.tools.length - 3}</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// Additional sections component
const AdditionalSections = ({ category, isVisible }: { category: SkillCategory; isVisible: boolean }) => {
  const sections = [
    {
      title: 'Key Highlights',
      items: category.highlights,
      bgClass: 'from-blue-50 to-blue-100',
      dotClass: 'bg-blue-500',
      itemDotClass: 'bg-blue-400',
      delay: 700
    },
    {
      title: 'Achievements',
      items: category.achievements,
      bgClass: 'from-green-50 to-green-100',
      dotClass: 'bg-green-500',
      itemDotClass: 'bg-green-400',
      delay: 800
    },
    {
      title: 'Future Goals',
      items: category.futureGoals,
      bgClass: 'from-purple-50 to-purple-100',
      dotClass: 'bg-purple-500',
      itemDotClass: 'bg-purple-400',
      delay: 900
    }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
      {sections.map((section, sectionIndex) => (
        <div
          key={section.title}
          className={`bg-gradient-to-br ${section.bgClass} rounded-2xl p-4 md:p-6 transition-all duration-600 delay-${section.delay} ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-5'
          }`}
          style={{ 
            transform: isVisible ? 'translateX(0)' : sectionIndex === 0 ? 'translateX(-5px)' : sectionIndex === 2 ? 'translateX(5px)' : 'translateY(5px)' 
          }}
        >
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2 text-sm md:text-base">
            <div className={`w-2 h-2 ${section.dotClass} rounded-full`} />
            {section.title}
          </h3>
          <ul className="space-y-3">
            {section.items.map((item, index) => (
              <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                <div className={`w-1 h-1 ${section.itemDotClass} rounded-full mt-2 flex-shrink-0`} />
                <span className="line-clamp-3">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

// Experience summary component
const ExperienceSummary = ({ category, expertSkills, totalProjects, isVisible }: {
  category: SkillCategory;
  expertSkills: number;
  totalProjects: number;
  isVisible: boolean;
}) => {
  if (!category.yearsActive) return null;

  const summaryStats = [
    { value: `${category.yearsActive}+`, label: 'Years Active' },
    { value: category.expertiseLevel, label: 'Level' },
    { value: totalProjects, label: 'Projects' },
    { value: `${expertSkills}/${category.skills.length}`, label: 'Expert' }
  ];

  return (
    <div
      className={`bg-gradient-to-br ${category.gradient} rounded-3xl p-6 md:p-8 text-center transition-all duration-600 delay-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-6">
        {summaryStats.map((stat, index) => (
          <div key={stat.label}>
            <div className="text-xl md:text-2xl font-bold text-gray-900">{stat.value}</div>
            <div className="text-xs md:text-sm text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>
      
      <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3">
        Ready to collaborate on your next {category.title.toLowerCase()} project?
      </h3>
      <p className="text-sm md:text-base text-gray-700 mb-6 max-w-md mx-auto">
        Let's discuss how these {category.title.toLowerCase()} skills can help bring your vision to life.
      </p>
      <button
        className="inline-flex items-center gap-2 bg-white text-gray-900 px-4 py-2 md:px-6 md:py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200 text-sm md:text-base button-hover touch-manipulation"
        onClick={() => {/* CTA action can be added here */}}
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Skills
      </button>
    </div>
  );
};

// Main component
export default function SkillDetailModal({ category, onClose }: SkillDetailModalProps) {
  // State management
  const [contentVisible, setContentVisible] = useState(false);
  
  // Memoized calculations
  const { averagePercentage, expertSkills, totalProjects } = useMemo(() => {
    if (!category) return { averagePercentage: 0, expertSkills: 0, totalProjects: 0 };
    
    return {
      averagePercentage: Math.round(
        category.skills.reduce((sum, skill) => sum + skill.percentage, 0) / category.skills.length
      ),
      expertSkills: category.skills.filter(skill => skill.level === 'expert').length,
      totalProjects: category.totalProjects || category.skills.reduce((sum, skill) => sum + skill.projects.length, 0)
    };
  }, [category]);

  // Enhanced entrance animation
  useEffect(() => {
    if (category) {
      const timer = setTimeout(() => {
        setContentVisible(true);
      }, ANIMATION_CONFIG.contentDelay);
      return () => clearTimeout(timer);
    }
  }, [category]);

  // Early return for null category
  if (!category) return null;

  return (
    <ModalOverlay onClose={onClose} type="full">
      <div className="modal-full-screen">
        {/* Enhanced static header */}
        <div className="modal-header-static">
          <button
            onClick={onClose}
            className="modal-header-back-button"
            aria-label="Go back to skills"
          >
            <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="back-text">Back</span>
            <span className="back-icon-only sr-only">Back</span>
          </button>

          <div className="modal-header-title">
            <h1 id="modal-title">
              {category.title}
            </h1>
            <p className="text-sm text-muted-foreground">
              {category.skills.length} skills • {averagePercentage}% avg
            </p>
          </div>
        </div>

        {/* Enhanced scrollable content area */}
        <div className="modal-content scrollable-content">
          {/* Hero header section */}
          <div 
            className={`flex-shrink-0 relative overflow-hidden bg-gradient-to-br ${category.gradient}`}
          >
            <div className="modal-content-padded">
              <div 
                className={`text-center space-y-4 md:space-y-6 transition-all duration-${ANIMATION_CONFIG.transitionDuration} ${
                  contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                {/* Category icon */}
                <div
                  className={`transition-all duration-500 delay-100 ${
                    contentVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95'
                  }`}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-white/20 backdrop-blur-md text-3xl md:text-4xl rounded-2xl border border-white/30 mb-3 md:mb-4">
                    {category.icon}
                  </div>
                </div>

                {/* Title and description */}
                <div className="space-y-3 md:space-y-4">
                  <h1 
                    className={`text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 transition-all duration-600 delay-200 ${
                      contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                  >
                    {category.title}
                  </h1>
                  
                  <p 
                    className={`text-base md:text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed px-2 transition-all duration-600 delay-300 ${
                      contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                  >
                    {category.longDescription}
                  </p>

                  {/* Enhanced quick stats */}
                  <SkillsStats
                    category={category}
                    averagePercentage={averagePercentage}
                    expertSkills={expertSkills}
                    totalProjects={totalProjects}
                    isVisible={contentVisible}
                  />
                </div>
              </div>
            </div>

            {/* Background decoration */}
            <div className={`absolute -top-10 -right-10 w-32 h-32 md:w-40 md:h-40 ${category.accentColor} opacity-10 rounded-full blur-3xl`} />
            <div className={`absolute -bottom-10 -left-10 w-24 h-24 md:w-32 md:h-32 ${category.accentColor} opacity-15 rounded-full blur-2xl`} />
          </div>

          {/* Main content */}
          <div className="modal-content-padded">
            <div className="space-y-8 md:space-y-12 max-w-7xl mx-auto">
              
              {/* Skills grid section */}
              <div className="space-y-6">
                <h2 
                  className={`text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 transition-all duration-600 delay-500 ${
                    contentVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-5'
                  }`}
                >
                  Detailed Skills Breakdown
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {category.skills.map((skill, index) => (
                    <SkillCard
                      key={skill.id}
                      skill={skill}
                      index={index}
                      isVisible={contentVisible}
                    />
                  ))}
                </div>
              </div>

              {/* Additional sections */}
              <AdditionalSections 
                category={category}
                isVisible={contentVisible}
              />

              {/* Experience summary */}
              <ExperienceSummary
                category={category}
                expertSkills={expertSkills}
                totalProjects={totalProjects}
                isVisible={contentVisible}
              />

              {/* Safe area bottom padding */}
              <div className="h-8 md:h-4" />
            </div>
          </div>
        </div>
      </div>
    </ModalOverlay>
  );
}