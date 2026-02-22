import { useState } from 'react';
import SkillDetailModal from './SkillDetailModal';
import { skillCategories, SkillCategory, skillLevelConfig } from '../data/skillsData';

/**
 * Skills Component - Optimized Version
 * 
 * Clean, well-organized skills section with maintained visual design
 * All original colors, animations, and functionality preserved
 */

// Category icons configuration
const CATEGORY_ICONS = {
  'ux-research': (
    <svg className="w-6 h-6 md:w-7 md:h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  'ui-design': (
    <svg className="w-6 h-6 md:w-7 md:h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
    </svg>
  ),
  'design-tools': (
    <svg className="w-6 h-6 md:w-7 md:h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  'ai-automation': (
    <svg className="w-6 h-6 md:w-7 md:h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  'frontend-development': (
    <svg className="w-6 h-6 md:w-7 md:h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
  'backend-tools': (
    <svg className="w-6 h-6 md:w-7 md:h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2" />
    </svg>
  )
};

// Skill level indicator component
function SkillLevel({ level }: { level: string }) {
  const dots = level === 'expert' ? 3 : level === 'proficient' ? 2 : 1;
  const config = skillLevelConfig[level as keyof typeof skillLevelConfig] || skillLevelConfig.learning;
  
  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-1">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i < dots 
                ? `${config.color} shadow-sm` 
                : 'bg-gray-200'
            }`}
          />
        ))}
      </div>
      
      {/* Progress bar for visual enhancement */}
      <div className="hidden sm:flex w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full ${config.color} rounded-full transition-all duration-500`}
          style={{ width: `${(dots / 3) * 100}%` }}
        />
      </div>
    </div>
  );
}

// Category icon component
const CategoryIcon = ({ category }: { category: SkillCategory }) => {
  const iconComponent = CATEGORY_ICONS[category.id as keyof typeof CATEGORY_ICONS] || (
    <div className="w-6 h-6 md:w-7 md:h-7 flex items-center justify-center text-lg">
      {category.icon}
    </div>
  );

  return (
    <div className={`bg-white/90 backdrop-blur-sm p-3 md:p-4 rounded-xl shadow-lg border border-white/50 ${category.accentColor.replace('bg-', 'text-')} group-hover:rotate-3 group-hover:scale-110 transition-transform duration-300`}>
      {iconComponent}
    </div>
  );
};

// Quick stats component
const QuickStats = ({ category }: { category: SkillCategory }) => {
  const expertSkills = category.skills.filter(skill => skill.level === 'expert').length;
  const totalSkills = category.skills.length;
  const averagePercentage = Math.round(
    category.skills.reduce((sum, skill) => sum + skill.percentage, 0) / category.skills.length
  );

  const stats = [
    { value: totalSkills, label: 'Skills' },
    { value: `${averagePercentage}%`, label: 'Avg.' },
    { value: expertSkills, label: 'Expert' }
  ];

  return (
    <div className="relative z-10 grid grid-cols-3 gap-4 mb-6">
      {stats.map((stat, index) => (
        <div key={index} className="text-center bg-white/70 backdrop-blur-sm rounded-xl p-3 border border-white/50">
          <div className="text-lg font-bold text-gray-900">{stat.value}</div>
          <div className="text-xs text-gray-600">{stat.label}</div>
        </div>
      ))}
    </div>
  );
};

// Top skills preview component
const TopSkillsPreview = ({ category }: { category: SkillCategory }) => (
  <div className="relative z-10 space-y-2 mb-6">
    <div className="text-sm font-medium text-gray-700 mb-3">Top Skills:</div>
    {category.skills.slice(0, 3).map((skill) => (
      <div
        key={skill.id}
        className="flex items-center justify-between bg-white/70 backdrop-blur-sm rounded-xl px-3 py-2 hover:bg-white/90 transition-all duration-300 border border-white/50"
      >
        <span className="text-sm font-medium text-gray-800 truncate flex-1">
          {skill.name}
        </span>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-600">{skill.percentage}%</span>
          <SkillLevel level={skill.level} />
        </div>
      </div>
    ))}
    {category.skills.length > 3 && (
      <div className="text-xs text-gray-600 text-center pt-2">
        +{category.skills.length - 3} more skills
      </div>
    )}
  </div>
);

// Card footer component
const CardFooter = ({ category }: { category: SkillCategory }) => (
  <div className="relative z-10 flex items-center justify-between pt-4 border-t border-white/40">
    <div className="flex items-center gap-3">
      <div className={`w-2 h-2 ${category.accentColor} rounded-full shadow-sm`} />
      <span className="text-xs text-gray-600 font-medium">Click for details</span>
    </div>
    
    <div className="flex items-center gap-2 text-xs text-gray-600 bg-white/50 px-3 py-1.5 rounded-lg border border-white/50 hover:scale-105 hover:bg-white/80 transition-all duration-300">
      <span>View Details</span>
      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </div>
  </div>
);

// Card header component
const CardHeader = ({ category }: { category: SkillCategory }) => (
  <div className="relative z-10 flex items-start gap-4 mb-6">
    <CategoryIcon category={category} />
    <div className="flex-1 min-w-0">
      <h3 className="text-lg md:text-xl lg:text-2xl font-semibold text-gray-900 leading-tight mb-2 hover:scale-[1.01] transition-transform duration-300">
        {category.title}
      </h3>
      <p className="text-sm md:text-base text-gray-600 leading-relaxed line-clamp-2">
        {category.description}
      </p>
    </div>
  </div>
);

// Skill card component
function SkillCard({ 
  category,
  onOpenModal
}: { 
  category: SkillCategory;
  onOpenModal: (category: SkillCategory) => void;
}) {
  const handleClick = () => {
    onOpenModal(category);
  };

  return (
    <div 
      onClick={handleClick}
      className={`relative cursor-pointer bg-gradient-to-br ${category.gradient} rounded-2xl shadow-lg border border-white/30 p-6 md:p-8 transition-all duration-500 group hover:shadow-2xl backdrop-blur-sm overflow-hidden hover:-translate-y-2 hover:scale-[1.02]`}
    >
      {/* Background decoration */}
      <div className={`absolute -top-4 -right-4 w-24 h-24 ${category.accentColor} rounded-full blur-3xl opacity-20 group-hover:scale-110 group-hover:opacity-30 transition-all duration-500`} />
      
      {/* Card header */}
      <CardHeader category={category} />
      
      {/* Quick stats */}
      <QuickStats category={category} />

      {/* Top skills preview */}
      <TopSkillsPreview category={category} />
      
      {/* Card footer */}
      <CardFooter category={category} />

      {/* Hover glow effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </div>
  );
}

// Section header component
const SectionHeader = () => (
  <div className="text-center space-y-6">
    <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold text-gray-900 leading-tight hover:scale-[1.01] transition-transform duration-300">
      Skills &{" "}
      <span className="text-[#51a351] relative">
        Expertise
        <div className="absolute -bottom-2 left-0 w-full h-1 bg-[#51a351]/30 rounded-full" />
      </span>
    </h2>
    <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
      My technical capabilities across design, development, and automation - constantly evolving with the latest industry trends. Click any card to explore detailed skill information.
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

// Main skills section component
export default function Skills() {
  // State management
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory | null>(null);

  // Event handlers
  const handleOpenModal = (category: SkillCategory) => {
    setSelectedCategory(category);
  };

  const handleCloseModal = () => {
    setSelectedCategory(null);
  };

  return (
    <>
      <section 
        id="skills" 
        className="relative bg-gradient-to-br from-[#f0fff4] via-[#f3fff3] to-[#ecfdf5] section-spacing overflow-hidden" 
        data-name="Skills"
      >
        {/* Background decorations */}
        <BackgroundDecorations />

        <div className="section-container relative">
          <div className="space-y-12 lg:space-y-16">
            {/* Section header */}
            <SectionHeader />
            
            {/* Skills grid */}
            <div className="skills-grid">
              {skillCategories.map((category) => (
                <SkillCard
                  key={category.id}
                  category={category}
                  onOpenModal={handleOpenModal}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skill detail modal */}
      {selectedCategory && (
        <SkillDetailModal
          category={selectedCategory}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
}