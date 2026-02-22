import React, { useState, useEffect, useCallback } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import ModalOverlay from './ModalOverlay';
import Lightbox from './Lightbox';
import { 
  ArrowLeft, 
  ExternalLink, 
  Users, 
  Clock, 
  Calendar,
  Layers, 
  Target, 
  Lightbulb, 
  CheckCircle, 
  TrendingUp, 
  User, 
  MapPin, 
  Heart, 
  Brain, 
  MessageSquare,
  Search,
  Palette,
  TestTube,
  BarChart3,
  Sparkles,
  BookOpen,
  ArrowRight,
  Bot,
  Zap,
  Cpu,
  Maximize2,
  FileText,
  Github,
  Settings,
  Workflow,
  Eye,
  DollarSign,
  Timer,
  Gauge,
  Shield,
  Activity,
  Star,
  Award,
  Briefcase,
  Building,
  Code,
  Cog,
  Globe,
  Lightbulbs,
  UserCheck,
  Users2,
  TrendingDown
} from 'lucide-react';
import { type FeaturedProject } from '../data/featuredwork';

interface FeaturedDetailModalProps {
  project: FeaturedProject;
  onClose: () => void;
}

// Category-specific color themes based on FeaturedWork component
const CATEGORY_THEMES = {
  'ux-ui': {
    gradient: 'from-blue-50 via-blue-100 to-blue-200',
    headerGradient: 'from-blue-50 via-sky-50 to-cyan-50',
    iconGradient: 'from-blue-100 via-sky-50 to-cyan-100',
    iconColor: 'text-blue-600',
    borderColor: 'border-blue-200/50',
    titleGradient: 'from-blue-600 via-sky-600 to-cyan-600',
    accentGradient: 'from-blue-500/10 via-sky-500/10 to-cyan-500/10',
    navGradient: 'from-blue-50 to-sky-50',
    ctaGradient: 'from-blue-600 via-sky-600 to-cyan-600',
    ctaHoverGradient: 'from-blue-700 via-sky-700 to-cyan-700',
    metricGradient: 'from-blue-600 via-sky-600 to-cyan-600',
    dividerGradient: 'from-blue-200 via-sky-200 to-cyan-200'
  },
  'frontend': {
    gradient: 'from-purple-50 via-purple-100 to-purple-200',
    headerGradient: 'from-purple-50 via-indigo-50 to-blue-50',
    iconGradient: 'from-purple-100 via-indigo-50 to-blue-100',
    iconColor: 'text-purple-600',
    borderColor: 'border-purple-200/50',
    titleGradient: 'from-purple-600 via-indigo-600 to-blue-600',
    accentGradient: 'from-purple-500/10 via-indigo-500/10 to-blue-500/10',
    navGradient: 'from-purple-50 to-indigo-50',
    ctaGradient: 'from-purple-600 via-indigo-600 to-blue-600',
    ctaHoverGradient: 'from-purple-700 via-indigo-700 to-blue-700',
    metricGradient: 'from-purple-600 via-indigo-600 to-blue-600',
    dividerGradient: 'from-purple-200 via-indigo-200 to-blue-200'
  },
  'fullstack': {
    gradient: 'from-emerald-50 via-teal-100 to-cyan-200',
    headerGradient: 'from-emerald-50 via-green-50 to-teal-50',
    iconGradient: 'from-emerald-100 via-green-50 to-teal-100',
    iconColor: 'text-emerald-600',
    borderColor: 'border-teal-200/50',
    titleGradient: 'from-emerald-600 via-green-600 to-teal-600',
    accentGradient: 'from-emerald-500/10 via-green-500/10 to-teal-500/10',
    navGradient: 'from-emerald-50 to-green-50',
    ctaGradient: 'from-emerald-600 via-green-600 to-teal-600',
    ctaHoverGradient: 'from-emerald-700 via-green-700 to-teal-700',
    metricGradient: 'from-emerald-600 via-green-600 to-teal-600',
    dividerGradient: 'from-emerald-200 via-green-200 to-teal-200'
  },
  'mobile': {
    gradient: 'from-pink-50 via-pink-100 to-pink-200',
    headerGradient: 'from-pink-50 via-rose-50 to-red-50',
    iconGradient: 'from-pink-100 via-rose-50 to-red-100',
    iconColor: 'text-pink-600',
    borderColor: 'border-pink-200/50',
    titleGradient: 'from-pink-600 via-rose-600 to-red-600',
    accentGradient: 'from-pink-500/10 via-rose-500/10 to-red-500/10',
    navGradient: 'from-pink-50 to-rose-50',
    ctaGradient: 'from-pink-600 via-rose-600 to-red-600',
    ctaHoverGradient: 'from-pink-700 via-rose-700 to-red-700',
    metricGradient: 'from-pink-600 via-rose-600 to-red-600',
    dividerGradient: 'from-pink-200 via-rose-200 to-red-200'
  },
  'ai-automation': {
    gradient: 'from-[#51a351]/20 via-[#51a351]/30 to-[#51a351]/40',
    headerGradient: 'from-green-50 via-emerald-50 to-teal-50',
    iconGradient: 'from-green-100 via-emerald-50 to-[#51a351]/20',
    iconColor: 'text-[#51a351]',
    borderColor: 'border-[#51a351]/30',
    titleGradient: 'from-[#51a351] via-green-600 to-emerald-600',
    accentGradient: 'from-[#51a351]/10 via-green-500/10 to-emerald-500/10',
    navGradient: 'from-green-50 to-emerald-50',
    ctaGradient: 'from-[#51a351] via-green-600 to-emerald-600',
    ctaHoverGradient: 'from-green-700 via-emerald-700 to-teal-700',
    metricGradient: 'from-[#51a351] via-green-600 to-emerald-600',
    dividerGradient: 'from-green-200 via-emerald-200 to-[#51a351]/50'
  }
};

// Enhanced Section Header Component with dynamic theming
function SectionHeader({ 
  title, 
  icon, 
  subtitle,
  theme
}: {
  title: string;
  icon: React.ReactNode;
  subtitle?: string;
  theme?: any;
}) {
  const defaultTheme = CATEGORY_THEMES['ux-ui'];
  const currentTheme = theme || defaultTheme;

  return (
    <div className="space-y-4 mb-12">
      <div className="flex items-center gap-4">
        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${currentTheme.iconGradient} border ${currentTheme.borderColor} flex items-center justify-center shadow-lg hover:scale-110 hover:rotate-3 transition-all duration-300`}>
          <div className={`w-6 h-6 ${currentTheme.iconColor}`}>
            {icon}
          </div>
        </div>
        <div className="flex-1">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg md:text-xl text-gray-600 font-medium mt-2 leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      <div className={`h-px bg-gradient-to-r ${currentTheme.dividerGradient}`} />
    </div>
  );
}

// Company Context Card Component
function CompanyContextCard({ company, theme }: { company: FeaturedProject['company']; theme: any }) {
  return (
    <div className="group relative overflow-hidden">
      <div className={`absolute inset-0 bg-gradient-to-br ${theme.accentGradient} rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500`} />
      <div className={`relative bg-white/80 backdrop-blur-sm border ${theme.borderColor} rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2`}>
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            {company.logo && (
              <div className="relative flex-shrink-0">
                <ImageWithFallback
                  src={company.logo}
                  alt={`${company.name} logo`}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-white shadow-lg"
                />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h4 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">{company.name}</h4>
              <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-4">{company.description}</p>
              <div className="flex flex-wrap gap-3">
                <span className={`px-4 py-2 bg-gradient-to-r ${theme.navGradient} ${theme.iconColor} rounded-full text-sm font-semibold border ${theme.borderColor}`}>
                  {company.industry}
                </span>
                <span className={`px-4 py-2 bg-gradient-to-r ${theme.navGradient} ${theme.iconColor} rounded-full text-sm font-semibold border ${theme.borderColor}`}>
                  {company.stage}
                </span>
                <span className={`px-4 py-2 bg-gradient-to-r ${theme.navGradient} ${theme.iconColor} rounded-full text-sm font-semibold border ${theme.borderColor}`}>
                  {company.teamSize} team
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-200">
            {company.funding && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <DollarSign className={`w-4 h-4 ${theme.iconColor}`} />
                  <span className="text-sm font-semibold text-gray-700">Funding</span>
                </div>
                <p className="text-base text-gray-600">{company.funding}</p>
              </div>
            )}
            {company.location && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <MapPin className={`w-4 h-4 ${theme.iconColor}`} />
                  <span className="text-sm font-semibold text-gray-700">Location</span>
                </div>
                <p className="text-base text-gray-600">{company.location}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Professional Role Card Component
function ProfessionalRoleCard({ role, theme }: { role: FeaturedProject['role']; theme: any }) {
  return (
    <div className="group relative overflow-hidden">
      <div className={`absolute inset-0 bg-gradient-to-br ${theme.accentGradient} rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500`} />
      <div className={`relative bg-white/80 backdrop-blur-sm border ${theme.borderColor} rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2`}>
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 bg-gradient-to-br ${theme.metricGradient} rounded-2xl flex items-center justify-center shadow-lg`}>
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="text-xl md:text-2xl font-bold text-gray-900">{role.title}</h4>
              <div className="flex items-center gap-4 mt-2">
                <span className="text-base text-gray-600">{role.duration}</span>
                <span className={`px-3 py-1 bg-gradient-to-r ${theme.navGradient} ${theme.iconColor} rounded-full text-sm font-medium border ${theme.borderColor}`}>
                  {role.type}
                </span>
                <span className={`px-3 py-1 bg-gradient-to-r ${theme.navGradient} ${theme.iconColor} rounded-full text-sm font-medium border ${theme.borderColor}`}>
                  {role.seniority}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h5 className="font-semibold text-gray-900 mb-3 flex items-center gap-2 text-lg">
                <Target className={`w-5 h-5 ${theme.iconColor}`} />
                Key Responsibilities
              </h5>
              <ul className="space-y-2">
                {role.responsibilities.slice(0, 3).map((responsibility, index) => (
                  <li key={index} className="text-base text-gray-600 flex items-start gap-3">
                    <ArrowRight className={`w-4 h-4 mt-1 ${theme.iconColor} flex-shrink-0`} />
                    <span className="leading-relaxed">{responsibility}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="font-semibold text-gray-900 mb-3 flex items-center gap-2 text-lg">
                <Award className={`w-5 h-5 ${theme.iconColor}`} />
                Key Contributions
              </h5>
              <ul className="space-y-2">
                {role.keyContributions.slice(0, 3).map((contribution, index) => (
                  <li key={index} className="text-base text-gray-600 flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 mt-1 text-green-500 flex-shrink-0" />
                    <span className="leading-relaxed">{contribution}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Design Process Step Component
function DesignProcessStep({ process, index, theme }: { process: FeaturedProject['designProcess'][0]; index: number; theme: any }) {
  const isEven = index % 2 === 0;
  
  return (
    <div className={`flex items-start gap-8 ${!isEven ? 'flex-row-reverse' : ''}`}>
      <div className="flex-1 space-y-6">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${theme.metricGradient} text-white flex items-center justify-center text-xl font-bold shadow-lg`}>
              {index + 1}
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                {process.phase}
              </h3>
              <p className={`text-base ${theme.iconColor} font-semibold`}>{process.duration}</p>
            </div>
          </div>
        </div>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-3">Activities</h4>
            <ul className="space-y-2">
              {process.activities.slice(0, 3).map((activity, actIndex) => (
                <li key={actIndex} className="text-base text-gray-600 flex items-start gap-3">
                  <div className={`w-2 h-2 ${theme.iconColor.replace('text-', 'bg-')} rounded-full mt-2 flex-shrink-0`} />
                  <span className="leading-relaxed">{activity}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              Key Deliverables
            </h4>
            <div className="flex flex-wrap gap-3">
              {process.deliverables.slice(0, 4).map((deliverable, delIndex) => (
                <span 
                  key={delIndex} 
                  className={`px-4 py-2 bg-gradient-to-r ${theme.navGradient} ${theme.iconColor} rounded-full text-sm font-medium border ${theme.borderColor}`}
                >
                  {deliverable}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <div className={`w-px h-32 bg-gradient-to-b ${theme.dividerGradient} flex-shrink-0`} />
    </div>
  );
}

// Business Metrics Card Component
function BusinessMetricsCard({ metric, theme }: { metric: FeaturedProject['businessMetrics'][0]; theme: any }) {
  return (
    <div className="group relative overflow-hidden">
      <div className={`absolute inset-0 bg-gradient-to-br ${theme.accentGradient} rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500`} />
      <div className={`relative bg-white/80 backdrop-blur-sm border ${theme.borderColor} rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2`}>
        <div className="text-center space-y-4">
          <div className={`text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-br ${theme.metricGradient} bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-500`}>
            {metric.after}
          </div>
          <div>
            <div className="text-lg md:text-xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-2">
              {metric.improvement.startsWith('+') ? (
                <TrendingUp className="w-5 h-5 text-green-600" />
              ) : (
                <TrendingDown className="w-5 h-5 text-red-600" />
              )}
              {metric.metric}
            </div>
            <div className="text-base md:text-lg text-gray-600 leading-relaxed mb-3">
              {metric.improvement} improvement
            </div>
            <div className="text-sm text-gray-500">
              {metric.timeframe}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper function to estimate reading time
function estimateReadingTime(project: FeaturedProject): string {
  const wordsPerMinute = 200;
  const totalWords = [
    project.description,
    project.longDescription || '',
    project.problemStatement || '',
    ...(project.keyLearnings || [])
  ].join(' ').split(' ').length;
  
  const minutes = Math.ceil(totalWords / wordsPerMinute);
  return `${minutes} min read`;
}

export default function FeaturedDetailModal({ project, onClose }: FeaturedDetailModalProps) {
  const [contentVisible, setContentVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  // Get theme based on project category
  const theme = CATEGORY_THEMES[project.category] || CATEGORY_THEMES['ux-ui'];

  // Entrance animation
  useEffect(() => {
    if (project) {
      const timer = setTimeout(() => {
        setContentVisible(true);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [project]);

  if (!project) {
    console.error('FeaturedDetailModal: No project data provided');
    return null;
  }

  // Gallery images - Build comprehensive gallery from all available sources
  const allImages = [
    // Main project image
    ...(project.image?.src ? [{ 
      src: project.image.src, 
      alt: project.image.alt, 
      caption: 'Project Overview' 
    }] : []),
    // Thumbnail as fallback
    ...(project.thumbnail?.src && project.thumbnail.src !== project.image?.src ? [{ 
      src: project.thumbnail.src, 
      alt: project.thumbnail.alt, 
      caption: 'Project Thumbnail' 
    }] : []),
    // Gallery images
    ...(project.gallery || []).map(img => ({
      src: img.src,
      alt: img.alt,
      caption: img.caption || img.alt,
      type: img.type
    }))
  ];

  // Touch handlers for swipe navigation
  const onTouchStart = useCallback((e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  }, []);

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  }, []);

  const onTouchEnd = useCallback(() => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe && currentImageIndex < allImages.length - 1) {
      setCurrentImageIndex(prev => prev + 1);
    }
    if (isRightSwipe && currentImageIndex > 0) {
      setCurrentImageIndex(prev => prev - 1);
    }
  }, [touchStart, touchEnd, currentImageIndex, allImages.length]);

  const nextImage = () => {
    setCurrentImageIndex(prev => Math.min(prev + 1, allImages.length - 1));
  };

  const prevImage = () => {
    setCurrentImageIndex(prev => Math.max(prev - 1, 0));
  };

  return (
    <ModalOverlay onClose={onClose}>
      <div className="modal-full-screen">
        {/* Enhanced Header with Dynamic Theming */}
        <div className={`modal-header-static bg-gradient-to-r ${theme.headerGradient} border-b ${theme.borderColor}`}>
          <button
            onClick={onClose}
            className={`flex items-center gap-3 px-4 py-2 rounded-xl bg-white/80 backdrop-blur-sm border ${theme.borderColor} text-gray-700 hover:${theme.iconColor} hover:bg-gradient-to-r hover:${theme.navGradient} transition-all duration-200 shadow-sm hover:shadow-md`}
            aria-label="Go back to portfolio"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </button>

          <div className="flex-1 text-center">
            <h1 className={`text-xl md:text-2xl font-bold bg-gradient-to-r ${theme.titleGradient} bg-clip-text text-transparent`}>
              {project.title}
            </h1>
            <p className="text-sm md:text-base text-gray-600 font-medium mt-1">
              Featured Work
            </p>
          </div>

          <div className="w-24" />
        </div>

        {/* Scrollable Content */}
        <div className={`modal-content scrollable-content touch-scroll bg-gradient-to-br from-white via-${theme.gradient.split(' ')[1]?.split('-')[0]}-50/30 to-${theme.gradient.split(' ')[3]?.split('-')[0]}-50/30`}>
          <div className="max-w-4xl mx-auto space-y-16 py-12 px-6 md:px-8">
            
            {/* Project Header */}
            <div className="space-y-8 text-center">
              <div className="space-y-6">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-tight tracking-tight">
                  {project.title}
                </h1>
                <p className="text-xl md:text-2xl lg:text-3xl text-gray-700 font-medium leading-relaxed max-w-3xl mx-auto">
                  {project.subtitle}
                </p>
              </div>
              
              {/* Enhanced Metadata */}
              <div className="flex flex-wrap items-center justify-center gap-4">
                <div className={`flex items-center gap-2 bg-white/80 backdrop-blur-sm ${theme.iconColor} px-6 py-3 rounded-full border ${theme.borderColor} shadow-sm`}>
                  <Clock className="w-5 h-5" />
                  <span className="font-semibold text-lg">{estimateReadingTime(project)}</span>
                </div>
                <div className={`flex items-center gap-2 bg-white/80 backdrop-blur-sm ${theme.iconColor} px-6 py-3 rounded-full border ${theme.borderColor} shadow-sm`}>
                  <Calendar className="w-5 h-5" />
                  <span className="font-semibold text-lg">{project.year}</span>
                </div>
                <div className={`flex items-center gap-2 bg-white/80 backdrop-blur-sm ${theme.iconColor} px-6 py-3 rounded-full border ${theme.borderColor} shadow-sm`}>
                  <Building className="w-5 h-5" />
                  <span className="font-semibold text-lg">{project.company.name}</span>
                </div>
                <div className={`flex items-center gap-2 bg-white/80 backdrop-blur-sm ${theme.iconColor} px-6 py-3 rounded-full border ${theme.borderColor} shadow-sm`}>
                  <Star className="w-5 h-5" />
                  <span className="font-semibold text-lg">Featured</span>
                </div>
              </div>
            </div>

            {/* Hero Image Gallery */}
            {allImages.length > 0 && (
              <div className="space-y-8">
                <div className="relative group">
                  <div 
                    className={`relative aspect-video rounded-3xl overflow-hidden bg-gradient-to-br ${theme.gradient} shadow-2xl border-2 border-white/50`}
                    onTouchStart={onTouchStart}
                    onTouchMove={onTouchMove}
                    onTouchEnd={onTouchEnd}
                  >
                    <div
                      className="w-full h-full relative transition-transform duration-700 ease-out"
                      style={{
                        transform: `translateX(-${currentImageIndex * 100}%)`,
                      }}
                    >
                      <div className="flex w-full h-full">
                        {allImages.map((image, index) => (
                          <div key={index} className="w-full h-full flex-shrink-0 relative">
                            <ImageWithFallback
                              src={image.src || ''}
                              alt={image.alt || project.title}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Navigation Arrows - Mobile Optimized */}
                    {allImages.length > 1 && (
                      <>
                        <button
                          onClick={prevImage}
                          disabled={currentImageIndex === 0}
                          className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-14 md:h-14 text-white rounded-full flex items-center justify-center opacity-70 md:opacity-0 md:group-hover:opacity-100 transition-all duration-300 focus-ring disabled:opacity-30 disabled:cursor-not-allowed hover:scale-110 shadow-2xl backdrop-blur-xl border-2 border-white/30"
                          style={{ background: `linear-gradient(135deg, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.9))` }}
                        >
                          <ArrowLeft className="w-5 h-5 md:w-7 md:h-7" />
                        </button>
                        
                        <button
                          onClick={nextImage}
                          disabled={currentImageIndex === allImages.length - 1}
                          className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-14 md:h-14 text-white rounded-full flex items-center justify-center opacity-70 md:opacity-0 md:group-hover:opacity-100 transition-all duration-300 focus-ring disabled:opacity-30 disabled:cursor-not-allowed hover:scale-110 shadow-2xl backdrop-blur-xl border-2 border-white/30"
                          style={{ background: `linear-gradient(135deg, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.9))` }}
                        >
                          <ArrowRight className="w-5 h-5 md:w-7 md:h-7" />
                        </button>

                        <div className="absolute top-2 right-2 md:top-6 md:right-6 px-3 py-1.5 md:px-5 md:py-2.5 rounded-full text-sm md:text-base font-bold text-white shadow-2xl backdrop-blur-xl border border-white/30 opacity-80 md:opacity-100"
                             style={{ background: `linear-gradient(135deg, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.9))` }}>
                          {currentImageIndex + 1} / {allImages.length}
                        </div>
                      </>
                    )}
                  </div>

                  {/* Gallery Navigation */}
                  {allImages.length > 1 && (
                    <div className="flex items-center justify-center gap-2 md:gap-3 mt-6">
                      <button
                        onClick={prevImage}
                        disabled={currentImageIndex === 0}
                        className={`flex items-center justify-center w-8 h-8 md:w-12 md:h-12 rounded-full bg-white/80 backdrop-blur-sm border ${theme.borderColor} shadow-lg transition-all duration-200 hover:scale-110 hover:shadow-xl focus-ring disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100`}
                      >
                        <ArrowLeft className={`w-4 h-4 md:w-6 md:h-6 ${theme.iconColor}`} />
                      </button>
                      
                      <div className={`px-3 py-1.5 md:px-5 md:py-2.5 bg-gradient-to-r ${theme.navGradient} border ${theme.borderColor} rounded-full`}>
                        <span className={`text-sm md:text-base font-bold ${theme.iconColor}`}>
                          {currentImageIndex + 1} of {allImages.length}
                        </span>
                      </div>
                      
                      <button
                        onClick={nextImage}
                        disabled={currentImageIndex === allImages.length - 1}
                        className={`flex items-center justify-center w-8 h-8 md:w-12 md:h-12 rounded-full bg-white/80 backdrop-blur-sm border ${theme.borderColor} shadow-lg transition-all duration-200 hover:scale-110 hover:shadow-xl focus-ring disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100`}
                      >
                        <ArrowRight className={`w-4 h-4 md:w-6 md:h-6 ${theme.iconColor}`} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Project Overview */}
            <div className={`space-y-8 transition-all duration-600 delay-300 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
              <SectionHeader
                title="Project Overview"
                icon={<BookOpen />}
                subtitle="Understanding the challenge and approach"
                theme={theme}
              />
              <div className="prose prose-lg md:prose-xl max-w-none">
                <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
                  {project.longDescription || project.description}
                </p>
                {project.problemStatement && (
                  <div className={`bg-gradient-to-br from-red-50 to-orange-50 border border-red-200/50 rounded-3xl p-8 md:p-12`}>
                    <h3 className="text-xl md:text-2xl font-bold text-red-900 mb-4 flex items-center gap-3">
                      <div className="w-8 h-8 bg-red-500 rounded-2xl flex items-center justify-center">
                        <Target className="w-4 h-4 text-white" />
                      </div>
                      Problem Statement
                    </h3>
                    <p className="text-lg md:text-xl text-red-800 leading-relaxed">
                      {project.problemStatement}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Company Context */}
            <div className={`space-y-8 transition-all duration-600 delay-400 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
              <SectionHeader
                title="Company Context"
                icon={<Building />}
                subtitle="Understanding the business environment and context"
                theme={theme}
              />
              <CompanyContextCard company={project.company} theme={theme} />
            </div>

            {/* Professional Role */}
            <div className={`space-y-8 transition-all duration-600 delay-500 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
              <SectionHeader
                title="My Role & Responsibilities"
                icon={<User />}
                subtitle="Professional contributions and team collaboration"
                theme={theme}
              />
              <ProfessionalRoleCard role={project.role} theme={theme} />
            </div>

            {/* Design Process */}
            {project.designProcess && project.designProcess.length > 0 && (
              <div className={`space-y-8 transition-all duration-600 delay-600 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                <SectionHeader
                  title="Design Process"
                  icon={<Workflow />}
                  subtitle="Systematic approach to solving complex design challenges"
                  theme={theme}
                />
                <div className="space-y-12">
                  {project.designProcess.map((process, index) => (
                    <DesignProcessStep key={index} process={process} index={index} theme={theme} />
                  ))}
                </div>
              </div>
            )}

            {/* Business Impact & Results */}
            {project.businessMetrics && project.businessMetrics.length > 0 && (
              <div className={`space-y-8 transition-all duration-600 delay-700 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                <SectionHeader
                  title="Business Impact & Results"
                  icon={<TrendingUp />}
                  subtitle="Measurable outcomes and business value delivered"
                  theme={theme}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {project.businessMetrics.map((metric, index) => (
                    <BusinessMetricsCard key={index} metric={metric} theme={theme} />
                  ))}
                </div>
              </div>
            )}

            {/* Key Learnings */}
            {project.keyLearnings && project.keyLearnings.length > 0 && (
              <div className={`space-y-8 transition-all duration-600 delay-800 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                <SectionHeader
                  title="Key Learnings"
                  icon={<Sparkles />}
                  subtitle="Professional insights and growth from this project"
                  theme={theme}
                />
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200/50 rounded-3xl p-8 md:p-12">
                  <ul className="space-y-4">
                    {project.keyLearnings.map((learning, index) => (
                      <li key={index} className="text-lg md:text-xl text-amber-900 leading-relaxed flex items-start gap-4">
                        <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-white text-sm font-bold">{index + 1}</span>
                        </div>
                        <span>{learning}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* View Project */}
            <div className={`space-y-8 transition-all duration-600 delay-900 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
              <SectionHeader
                title="View Project"
                icon={<ExternalLink />}
                subtitle="Explore the live project and resources"
                theme={theme}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {project.externalLinks?.liveProject && (
                  <a
                    href={project.externalLinks.liveProject}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-500 to-emerald-600 p-8 text-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
                  >
                    <div className="relative z-10">
                      <ExternalLink className="w-8 h-8 mb-4" />
                      <h3 className="text-xl font-bold mb-2">Live Project</h3>
                      <p className="text-green-100">View the live application</p>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-br from-green-600 to-emerald-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </a>
                )}

                {project.externalLinks?.figmaDesign && (
                  <a
                    href={project.externalLinks.figmaDesign}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-500 to-pink-600 p-8 text-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
                  >
                    <div className="relative z-10">
                      <Palette className="w-8 h-8 mb-4" />
                      <h3 className="text-xl font-bold mb-2">Design Files</h3>
                      <p className="text-purple-100">View in Figma</p>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-pink-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </a>
                )}

                {project.externalLinks?.companyWebsite && (
                  <a
                    href={project.externalLinks.companyWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br ${theme.ctaGradient} p-8 text-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300`}
                  >
                    <div className="relative z-10">
                      <Globe className="w-8 h-8 mb-4" />
                      <h3 className="text-xl font-bold mb-2">Company</h3>
                      <p className="text-white/80">Visit company website</p>
                    </div>
                    <div className={`absolute inset-0 bg-gradient-to-br ${theme.ctaHoverGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  </a>
                )}
              </div>
            </div>

            {/* Back to Portfolio CTA */}
            <div className={`transition-all duration-600 delay-1000 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
              <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${theme.ctaGradient} p-12 text-center text-white`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${theme.ctaHoverGradient} opacity-0 hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative z-10 space-y-6">
                  <h3 className="text-2xl md:text-3xl font-bold">
                    Ready for your next big project?
                  </h3>
                  <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
                    Let's collaborate to create impactful solutions that drive business growth and deliver exceptional user experiences.
                  </p>
                  <button
                    onClick={onClose}
                    className="inline-flex items-center gap-3 bg-white text-gray-800 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-50 hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
                  >
                    <ArrowLeft className="w-6 h-6" />
                    Back to Portfolio
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ModalOverlay>
  );
}