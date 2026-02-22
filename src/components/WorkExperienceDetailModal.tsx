import { useState, useEffect, useMemo } from 'react';
import ModalOverlay from './ModalOverlay';
import { WorkExperience } from '../data/workExperienceData';

/**
 * WorkExperienceDetailModal Component - Optimized with Mobile-First Design
 * 
 * Enhanced work experience detail modal with improved code organization and mobile UX
 * All original functionality, colors, and animations preserved
 */

// Component interfaces
interface WorkExperienceDetailModalProps {
  experience: WorkExperience | null;
  onClose: () => void;
}

interface AchievementCardProps {
  achievement: WorkExperience['achievements'][0];
  index: number;
  isVisible: boolean;
}

interface MetricCardProps {
  metric: WorkExperience['metrics'][0];
  index: number;
  isVisible: boolean;
}

// Animation configuration
const ANIMATION_CONFIG = {
  contentDelay: 100,
  transitionDuration: 700,
  staggerDelay: 100,
  baseDelay: 500
};

// Utility functions
const calculateDuration = (startDate: string, endDate?: string): number => {
  const end = endDate ? new Date(endDate) : new Date();
  const start = new Date(startDate);
  return Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24 * 30));
};

const formatDuration = (months: number): string => {
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;
  
  if (years === 0) return `${months} months`;
  if (remainingMonths === 0) return `${years} ${years === 1 ? 'year' : 'years'}`;
  return `${years}${remainingMonths > 0 ? `.${Math.round(remainingMonths * 10 / 12)}` : ''} years`;
};

// Enhanced achievement card component
const AchievementCard = ({ achievement, index, isVisible }: AchievementCardProps) => (
  <div
    className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border border-green-200/50 hover:-translate-y-1 transition-transform duration-300"
    style={{
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: `all 400ms ease-out ${700 + (index * ANIMATION_CONFIG.staggerDelay)}ms`
    }}
  >
    <div className="flex items-start gap-3 mb-3">
      <span className="text-2xl" role="img" aria-label={achievement.title}>
        {achievement.icon}
      </span>
      <div className="flex-1">
        <h3 className="font-semibold text-gray-900 mb-2">{achievement.title}</h3>
        <p className="text-sm text-gray-700 mb-3 leading-relaxed">{achievement.description}</p>
        {achievement.impact && (
          <p className="text-xs text-green-700 bg-green-200/50 px-2 py-1 rounded-lg inline-block">
            {achievement.impact}
          </p>
        )}
      </div>
    </div>
    {achievement.metrics && (
      <div className="text-lg font-bold text-green-600">
        {achievement.metrics}
      </div>
    )}
  </div>
);

// Enhanced metric card component
const MetricCard = ({ metric, index, isVisible }: MetricCardProps) => (
  <div
    className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-2xl p-6 text-center border border-indigo-200/50 hover:-translate-y-1 hover:scale-105 transition-all duration-300"
    style={{
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'scale(1)' : 'scale(0.9)',
      transition: `all 400ms ease-out ${1300 + (index * ANIMATION_CONFIG.staggerDelay)}ms`
    }}
  >
    <div className="text-2xl mb-2" role="img" aria-label={metric.label}>
      {metric.icon}
    </div>
    <div className="text-2xl font-bold text-indigo-600 mb-1">{metric.value}</div>
    <div className="font-semibold text-gray-900 mb-2">{metric.label}</div>
    <div className="text-sm text-gray-600 leading-relaxed">{metric.description}</div>
  </div>
);

// Company logo component with status indicator
const CompanyLogo = ({ experience, isVisible }: { 
  experience: WorkExperience; 
  isVisible: boolean; 
}) => (
  <div
    className={`flex justify-center transition-all duration-500 delay-100 ${
      isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95'
    }`}
  >
    <div className="relative">
      <div 
        className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-cover bg-center shadow-lg border-2 border-white/50"
        style={{ backgroundImage: `url('${experience.logo}')` }}
        role="img"
        aria-label={`${experience.company} logo`}
      />
      {experience.status === 'current' && (
        <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white shadow-md flex items-center justify-center">
          <div className="w-2 h-2 bg-white rounded-full" />
        </div>
      )}
    </div>
  </div>
);

// Quick stats component
const QuickStats = ({ experience, durationInMonths, totalAchievements, isVisible }: {
  experience: WorkExperience;
  durationInMonths: number;
  totalAchievements: number;
  isVisible: boolean;
}) => {
  const stats = [
    { value: formatDuration(durationInMonths), label: 'Duration' },
    { value: totalAchievements, label: 'Achievements' },
    { value: experience.skills.length, label: 'Skills' },
    { value: experience.tools.length, label: 'Tools' }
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

// Skills and tools section component
const SkillsAndTools = ({ experience, isVisible }: { 
  experience: WorkExperience; 
  isVisible: boolean; 
}) => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
    <div
      className={`space-y-4 transition-all duration-600 delay-1000 ${
        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
      }`}
    >
      <h2 className="text-xl font-bold text-gray-900">Skills Developed</h2>
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex flex-wrap gap-2">
          {experience.skills.map((skill, index) => (
            <span 
              key={index} 
              className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-sm font-medium hover:scale-105 transition-transform duration-200"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>

    <div
      className={`space-y-4 transition-all duration-600 delay-1100 ${
        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
      }`}
    >
      <h2 className="text-xl font-bold text-gray-900">Tools & Technologies</h2>
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex flex-wrap gap-2">
          {experience.tools.map((tool, index) => (
            <span 
              key={index} 
              className="bg-purple-100 text-purple-700 px-3 py-1 rounded-lg text-sm font-medium hover:scale-105 transition-transform duration-200"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// CTA section component
const CTASection = ({ onClose, isVisible }: { 
  onClose: () => void; 
  isVisible: boolean; 
}) => (
  <div 
    className={`bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-6 md:p-8 text-center transition-all duration-600 delay-1400 ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
    }`}
  >
    <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3">
      Want to learn more about my professional experience?
    </h3>
    <p className="text-gray-700 mb-6 max-w-md mx-auto text-sm md:text-base">
      Explore my other roles and achievements, or let's discuss how my experience can contribute to your team.
    </p>
    <button
      onClick={onClose}
      className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 focus-ring text-sm md:text-base touch-manipulation"
    >
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
      </svg>
      Back to Experience
    </button>
  </div>
);

// Main component
export default function WorkExperienceDetailModal({ experience, onClose }: WorkExperienceDetailModalProps) {
  // State management
  const [contentVisible, setContentVisible] = useState(false);
  
  // Memoized calculations
  const { durationInMonths, totalAchievements } = useMemo(() => {
    if (!experience) return { durationInMonths: 0, totalAchievements: 0 };
    
    return {
      durationInMonths: calculateDuration(experience.startDate, experience.endDate),
      totalAchievements: experience.achievements.length
    };
  }, [experience]);

  // Enhanced entrance animation
  useEffect(() => {
    if (experience) {
      const timer = setTimeout(() => {
        setContentVisible(true);
      }, ANIMATION_CONFIG.contentDelay);
      return () => clearTimeout(timer);
    }
  }, [experience]);

  // Early return for null experience
  if (!experience) return null;

  return (
    <ModalOverlay onClose={onClose} type="full">
      <div className="modal-full-screen">
        {/* Enhanced static header */}
        <div className="modal-header-static">
          <button
            onClick={onClose}
            className="modal-header-back-button"
            aria-label="Go back to work experience"
          >
            <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="back-text">Back</span>
            <span className="back-icon-only sr-only">Back</span>
          </button>

          <div className="modal-header-title">
            <h1 id="modal-title">
              {experience.title}
            </h1>
            <p className="text-sm text-muted-foreground">
              {experience.company} • {formatDuration(durationInMonths)}
            </p>
          </div>
        </div>

        {/* Enhanced scrollable content area */}
        <div className="modal-content scrollable-content">
          
          {/* Hero header section */}
          <div className="flex-shrink-0 relative overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50">
            <div className="modal-content-padded">
              <div 
                className={`text-center space-y-4 md:space-y-6 transition-all duration-${ANIMATION_CONFIG.transitionDuration} ${
                  contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                {/* Company logo */}
                <CompanyLogo experience={experience} isVisible={contentVisible} />

                {/* Title and company */}
                <div className="space-y-3 md:space-y-4">
                  <h1 
                    className={`text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 transition-all duration-600 delay-200 ${
                      contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                  >
                    {experience.title}
                  </h1>
                  
                  <div
                    className={`space-y-2 transition-all duration-600 delay-300 ${
                      contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                  >
                    <p className="text-lg md:text-xl font-semibold text-blue-600">
                      {experience.company}
                    </p>
                    <div className="flex flex-wrap justify-center gap-2 text-sm text-gray-600">
                      <span className="bg-white/60 px-3 py-1 rounded-full">{experience.dateRange}</span>
                      <span className="bg-white/60 px-3 py-1 rounded-full">{experience.location}</span>
                      <span className="bg-white/60 px-3 py-1 rounded-full">{experience.employmentType}</span>
                    </div>
                  </div>

                  {/* Quick stats */}
                  <QuickStats
                    experience={experience}
                    durationInMonths={durationInMonths}
                    totalAchievements={totalAchievements}
                    isVisible={contentVisible}
                  />
                </div>
              </div>
            </div>

            {/* Background decoration */}
            <div className="absolute -top-10 -right-10 w-32 h-32 md:w-40 md:h-40 bg-blue-500/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-24 h-24 md:w-32 md:h-32 bg-purple-500/10 rounded-full blur-2xl" />
          </div>

          {/* Main content */}
          <div className="modal-content-padded space-y-8 md:space-y-12 max-w-7xl mx-auto">
            
            {/* Overview section */}
            <div
              className={`space-y-4 transition-all duration-600 delay-${ANIMATION_CONFIG.baseDelay} ${
                contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
            >
              <h2 className="text-xl md:text-2xl font-bold text-gray-900">Overview</h2>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <p className="text-gray-700 leading-relaxed">{experience.longDescription}</p>
              </div>
            </div>

            {/* Key achievements section */}
            <div
              className={`space-y-4 transition-all duration-600 delay-600 ${
                contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
            >
              <h2 className="text-xl md:text-2xl font-bold text-gray-900">Key Achievements</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {experience.achievements.map((achievement, index) => (
                  <AchievementCard
                    key={index}
                    achievement={achievement}
                    index={index}
                    isVisible={contentVisible}
                  />
                ))}
              </div>
            </div>

            {/* Skills and tools section */}
            <SkillsAndTools experience={experience} isVisible={contentVisible} />

            {/* Metrics section */}
            {experience.metrics.length > 0 && (
              <div
                className={`space-y-4 transition-all duration-600 delay-1200 ${
                  contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
                }`}
              >
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">Impact Metrics</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {experience.metrics.map((metric, index) => (
                    <MetricCard
                      key={index}
                      metric={metric}
                      index={index}
                      isVisible={contentVisible}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Enhanced CTA section */}
            <CTASection onClose={onClose} isVisible={contentVisible} />

            {/* Safe area bottom padding */}
            <div className="h-8 md:h-4" />
          </div>
        </div>
      </div>
    </ModalOverlay>
  );
}