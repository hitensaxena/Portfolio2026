import { useState } from 'react';
import WorkExperienceDetailModal from './WorkExperienceDetailModal';
import { workExperienceData, type WorkExperience } from '../data/workExperienceData';

// Enhanced Experience Card Component with better typography and layout
function ExperienceCard({ 
  experience, 
  onOpenModal 
}: { 
  experience: WorkExperience; 
  onOpenModal: (experience: WorkExperience) => void;
}) {
  const isCurrent = experience.status === 'current';
  
  // Calculate duration
  const durationInMonths = experience.endDate 
    ? Math.round((new Date(experience.endDate).getTime() - new Date(experience.startDate).getTime()) / (1000 * 60 * 60 * 24 * 30))
    : Math.round((new Date().getTime() - new Date(experience.startDate).getTime()) / (1000 * 60 * 60 * 24 * 30));

  const formatDuration = (months: number) => {
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    if (years === 0) return `${months}mo`;
    if (remainingMonths === 0) return `${years}yr`;
    return `${years}yr ${remainingMonths}mo`;
  };

  return (
    <div
      onClick={() => onOpenModal(experience)}
      className={`portfolio-project-card group cursor-pointer hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 relative overflow-hidden flex flex-col ${
        isCurrent 
          ? 'border-2 border-green-500/30 bg-gradient-to-br from-green-50/50 via-white to-green-50/30 shadow-lg shadow-green-500/10' 
          : 'border border-gray-200 hover:border-gray-300'
      }`}
    >

      {/* Card Content - Flex Container */}
      <div className="flex flex-col flex-1">
        {/* Company Logo and Header - Center Aligned */}
        <div className="flex items-center gap-5 mb-4 relative z-10">
          <div className="relative flex-shrink-0">
            <div 
              className={`w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-cover bg-center shadow-md border-2 ${
                isCurrent ? 'border-green-200' : 'border-gray-200'
              }`}
              style={{ backgroundImage: `url('${experience.logo}')` }}
            />
          </div>
          
          <div className="flex-1 min-w-0 flex flex-col justify-center">
            {/* Designation (Title) */}
            <h3 className="font-bold text-gray-900 line-clamp-2 mb-2 text-xl md:text-2xl leading-tight hover:scale-[1.01] transition-transform duration-300">
              {experience.title}
            </h3>
            
            {/* Company Name */}
            <p className="text-lg md:text-xl font-semibold text-blue-600">
              {experience.company}
            </p>
          </div>
        </div>

        {/* Metadata Tags Container */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full font-medium">
            {experience.dateRange}
          </span>
          <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full font-medium">
            {formatDuration(durationInMonths)}
          </span>
          <span className="text-sm text-green-700 bg-green-50 px-3 py-1.5 rounded-full font-medium border border-green-200">
            {experience.employmentType.charAt(0).toUpperCase() + experience.employmentType.slice(1)}
          </span>
        </div>

        {/* Enhanced Description with bigger typography */}
        <p className="text-gray-700 line-clamp-4 mb-8 leading-relaxed text-base md:text-lg">
          {experience.description}
        </p>

        {/* Enhanced Key Achievements with better design - Flexible Space */}
        <div className="space-y-4 mb-8 flex-1">
          <div className="flex items-center gap-3 text-lg font-bold text-gray-800">
            <div className="w-3 h-3 bg-gradient-to-r from-green-500 to-green-600 rounded-full shadow-sm" />
            Key Achievements
          </div>
          
          <div className="grid gap-4">
            {experience.achievements.slice(0, 3).map((achievement, achievementIndex) => (
              <div
                key={achievementIndex}
                className="flex items-start gap-4 p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100 hover:shadow-md transition-all duration-200"
              >
                {/* Achievement Icon */}
                <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center text-white text-lg shadow-md">
                  {achievement.icon || '🎯'}
                </div>
                
                {/* Achievement Content */}
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 text-base md:text-lg leading-snug mb-1">
                    {achievement.title}
                  </h4>
                  {achievement.impact && (
                    <p className="text-green-700 font-medium text-sm md:text-base">
                      {achievement.impact}
                    </p>
                  )}
                </div>
              </div>
            ))}
            
            {experience.achievements.length > 3 && (
              <div className="text-sm text-gray-600 pl-4 flex items-center gap-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full" />
                <span className="font-medium">
                  +{experience.achievements.length - 3} more achievements to explore
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Enhanced View Details Footer - Always at Bottom */}
        <div className="flex items-center justify-between pt-6 border-t border-gray-200 gap-2 mt-auto">
          <div className="flex items-center gap-2 text-sm text-gray-600 flex-shrink">
            <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0" />
            <span className="font-medium">Click for details</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-700 bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 px-3 py-2 rounded-xl border border-gray-200 group-hover:shadow-md transition-all duration-200 font-medium flex-shrink-0 whitespace-nowrap">
            <span>View Details</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

// Simplified Timeline component for larger screens
function Timeline() {
  return (
    <div className="hidden lg:flex flex-col items-center w-20 relative">
      {/* Timeline line */}
      <div className="w-0.5 bg-gradient-to-b from-green-500 via-blue-500 to-purple-500 absolute top-0 bottom-0 left-1/2 transform -translate-x-1/2" />
      
      {/* Timeline dots */}
      {workExperienceData.map((experience, index) => {
        const isCurrent = experience.status === 'current';
        return (
          <div
            key={experience.id}
            className={`absolute rounded-full border-4 border-white shadow-lg z-10 ${
              isCurrent ? 'w-4 h-4 bg-green-500' : 'w-3 h-3 bg-blue-500'
            }`}
            style={{ 
              top: `${index * 25 + 10}%`,
              left: '50%',
              transform: 'translateX(-50%)'
            }}
          />
        );
      })}
    </div>
  );
}

export default function WorkExperience() {
  const [selectedExperience, setSelectedExperience] = useState<WorkExperience | null>(null);

  const handleOpenModal = (experience: WorkExperience) => {
    setSelectedExperience(experience);
  };

  const handleCloseModal = () => {
    setSelectedExperience(null);
  };

  return (
    <>
      <section 
        id="experience" 
        className="relative bg-gradient-to-br from-gray-50 via-white to-gray-50/50 section-spacing overflow-hidden" 
        data-name="work-experience"
      >
        {/* Simplified background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 -left-20 w-80 h-80 bg-green-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 -right-20 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        </div>

        <div className="section-container relative">
          <div className="space-y-12 lg:space-y-16">
            {/* Section Header - simplified */}
            <div className="text-center space-y-6">
              <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold text-gray-900 leading-tight hover:scale-[1.01] transition-transform duration-300">
                Work{" "}
                <span className="text-green-600 relative">
                  Experience
                  <div className="absolute -bottom-2 left-0 w-full h-1 bg-green-600/30 rounded-full" />
                </span>
              </h2>
              <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                My professional journey across various companies and roles. Click any card to explore detailed insights about my experience and achievements.
              </p>
            </div>
            
            {/* Experience Content */}
            <div className="relative">
              {/* Desktop Layout with Timeline */}
              <div className="hidden lg:flex gap-12">
                <Timeline />
                <div className="flex-1 space-y-8">
                  {workExperienceData.map((experience) => (
                    <ExperienceCard 
                      key={experience.id}
                      experience={experience}
                      onOpenModal={handleOpenModal}
                    />
                  ))}
                </div>
              </div>
              
              {/* Mobile/Tablet Layout */}
              <div className="lg:hidden work-experience-grid">
                {workExperienceData.map((experience) => (
                  <ExperienceCard 
                    key={experience.id}
                    experience={experience}
                    onOpenModal={handleOpenModal}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Detail Modal */}
      {selectedExperience && (
        <WorkExperienceDetailModal
          experience={selectedExperience}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
}
