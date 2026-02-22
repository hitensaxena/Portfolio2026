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
  Eye,
  Maximize2,
  Star,
  Award
} from 'lucide-react';
import { UXCaseStudy, UserPersona, JourneyStage, DesignPhase, UIScreenshot, UsabilityTestResult } from '../data/portfolioTypes';

interface UXUIDetailModalProps {
  project?: UXCaseStudy;     
  caseStudy?: UXCaseStudy;   
  onClose: () => void;
}

// Enhanced Section Header Component with UX/UI theme
function SectionHeader({ 
  title, 
  icon, 
  subtitle 
}: {
  title: string;
  icon: React.ReactNode;
  subtitle?: string;
}) {
  return (
    <div className="space-y-4 mb-12">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-100 via-sky-50 to-cyan-100 border border-blue-200/50 flex items-center justify-center shadow-lg hover:scale-110 hover:rotate-3 transition-all duration-300">
          <div className="w-6 h-6 text-blue-600">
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
      <div className="h-px bg-gradient-to-r from-blue-200 via-sky-200 to-cyan-200" />
    </div>
  );
}

// Enhanced Persona Card Component
function PersonaCard({ persona }: { persona: UserPersona }) {
  const getTechBadgeColor = (techLevel: string) => {
    switch (techLevel) {
      case 'Low': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'Medium': return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'High': return 'bg-green-50 text-green-700 border-green-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getTechIcon = (techLevel: string) => {
    switch (techLevel) {
      case 'Low': return '🌱';
      case 'Medium': return '⚡';
      case 'High': return '🚀';
      default: return '⚪';
    }
  };

  return (
    <div className="group relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-sky-500/10 to-cyan-500/10 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
      <div className="relative bg-white/80 backdrop-blur-sm border border-blue-200/50 rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2">
        <div className="space-y-6">
          {/* Header with Avatar and Basic Info */}
          <div className="flex items-start gap-4">
            {persona.avatar && (
              <div className="relative">
                <img 
                  src={persona.avatar} 
                  alt={persona.name}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-white shadow-lg"
                />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-white shadow-sm">
                  {getTechIcon(persona.demographics.techSavviness)}
                </div>
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h4 className="text-xl md:text-2xl font-bold text-gray-900 mb-1">{persona.name}</h4>
              <p className="text-blue-600 font-semibold text-lg mb-3">{persona.role}</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>{persona.demographics.age}</span>
                  <span className="text-gray-400">•</span>
                  <MapPin className="w-4 h-4" />
                  <span>{persona.demographics.location}</span>
                </div>
                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium border ${getTechBadgeColor(persona.demographics.techSavviness)}`}>
                  <span>{getTechIcon(persona.demographics.techSavviness)}</span>
                  <span>{persona.demographics.techSavviness} Tech Savvy</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {/* Goals */}
            {persona.goals && persona.goals.length > 0 && (
              <div>
                <h5 className="font-semibold text-gray-900 mb-3 flex items-center gap-2 text-lg">
                  <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center">
                    <Target className="w-4 h-4 text-green-600" />
                  </div>
                  Goals
                </h5>
                <ul className="space-y-2">
                  {persona.goals.slice(0, 3).map((goal, index) => (
                    <li key={index} className="text-base text-gray-600 flex items-start gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="leading-relaxed">{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Quote */}
            {persona.quote && (
              <div className="bg-blue-50 border-l-4 border-blue-400 rounded-r-2xl p-4">
                <h5 className="font-semibold text-blue-900 mb-2 flex items-center gap-2 text-lg">
                  <MessageSquare className="w-4 h-4" />
                  Quote
                </h5>
                <blockquote className="text-base italic text-blue-800 leading-relaxed">
                  "{persona.quote}"
                </blockquote>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Enhanced Journey Stage Card Component
function JourneyStageCard({ stage, index }: { stage: JourneyStage; index: number }) {
  const getEmotionConfig = (emotion: string) => {
    switch (emotion) {
      case 'frustrated': return { 
        color: 'text-red-700 bg-red-50 border-red-200', 
        icon: '😤', 
        iconBg: 'bg-red-500'
      };
      case 'neutral': return { 
        color: 'text-gray-700 bg-gray-50 border-gray-200', 
        icon: '😐', 
        iconBg: 'bg-gray-500'
      };
      case 'satisfied': return { 
        color: 'text-blue-700 bg-blue-50 border-blue-200', 
        icon: '😊', 
        iconBg: 'bg-blue-500'
      };
      case 'delighted': return { 
        color: 'text-green-700 bg-green-50 border-green-200', 
        icon: '🤩', 
        iconBg: 'bg-green-500'
      };
      default: return { 
        color: 'text-gray-700 bg-gray-50 border-gray-200', 
        icon: '😐', 
        iconBg: 'bg-gray-500'
      };
    }
  };

  const emotionConfig = getEmotionConfig(stage.emotions);

  return (
    <div className="group relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-sky-500/10 to-cyan-500/10 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
      <div className="relative bg-white/80 backdrop-blur-sm border border-blue-200/50 rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2">
        {/* Header */}
        <div className="flex items-start gap-4 mb-6">
          <div className={`w-12 h-12 ${emotionConfig.iconBg} text-white rounded-2xl flex items-center justify-center text-lg font-bold shadow-lg`}>
            {index + 1}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">{stage.stage}</h4>
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium border ${emotionConfig.color}`}>
              <span className="text-base">{emotionConfig.icon}</span>
              <span className="capitalize font-semibold">{stage.emotions}</span>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          {/* User Actions */}
          {stage.userActions && stage.userActions.length > 0 && (
            <div>
              <h5 className="font-semibold text-gray-900 mb-3 flex items-center gap-2 text-lg">
                <div className="w-6 h-6 bg-blue-100 rounded-lg flex items-center justify-center">
                  <User className="w-4 h-4 text-blue-600" />
                </div>
                User Actions
              </h5>
              <ul className="space-y-2">
                {stage.userActions.map((action, actionIndex) => (
                  <li key={actionIndex} className="text-base text-gray-600 flex items-start gap-3">
                    <ArrowRight className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">{action}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Pain Points */}
          {stage.painPoints && stage.painPoints.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
              <h5 className="font-semibold text-red-900 mb-3 text-lg">⚠️ Pain Points</h5>
              <ul className="space-y-2">
                {stage.painPoints.map((pain, painIndex) => (
                  <li key={painIndex} className="text-base text-red-700 flex items-start gap-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                    <span className="leading-relaxed">{pain}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Opportunities */}
          {stage.opportunities && stage.opportunities.length > 0 && (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-4">
              <h5 className="font-semibold text-green-900 mb-3 text-lg">💡 Opportunities</h5>
              <ul className="space-y-2">
                {stage.opportunities.map((opportunity, oppIndex) => (
                  <li key={oppIndex} className="text-base text-green-700 flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                    <span className="leading-relaxed">{opportunity}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Enhanced UI Gallery Component
function UIGallery({ screenshots }: { screenshots: UIScreenshot[] }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const categories = Array.from(new Set(screenshots.map(s => s.category)));

  const getCategoryConfig = (category: string) => {
    const configs = {
      'wireframe': { icon: '📝', label: 'Wireframes', color: 'text-gray-600' },
      'prototype': { icon: '🔧', label: 'Prototypes', color: 'text-orange-600' },
      'final-ui': { icon: '🎨', label: 'Final UI', color: 'text-blue-600' },
      'mobile': { icon: '📱', label: 'Mobile Design', color: 'text-green-600' },
      'desktop': { icon: '💻', label: 'Desktop Design', color: 'text-purple-600' },
      'interaction': { icon: '⚡', label: 'Interactions', color: 'text-yellow-600' }
    };
    return configs[category as keyof typeof configs] || { icon: '🎯', label: category.replace('-', ' '), color: 'text-blue-600' };
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const lightboxImages = screenshots.map(screenshot => ({
    src: screenshot.src,
    alt: screenshot.alt,
    caption: screenshot.caption
  }));

  return (
    <div className="space-y-12">
      {categories.map(category => {
        const categoryScreenshots = screenshots.filter(s => s.category === category);
        const categoryConfig = getCategoryConfig(category);
        
        return (
          <div key={category} className="space-y-8">
            <div className="flex items-center gap-4">
              <span className="text-3xl">{categoryConfig.icon}</span>
              <h4 className={`text-2xl md:text-3xl font-bold ${categoryConfig.color} capitalize`}>
                {categoryConfig.label}
              </h4>
              <div className="flex-1 h-px bg-gradient-to-r from-blue-200 to-transparent" />
              <span className="text-base text-gray-500 bg-white px-4 py-2 rounded-full border border-gray-200">
                {categoryScreenshots.length} {categoryScreenshots.length === 1 ? 'screen' : 'screens'}
              </span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {categoryScreenshots.map((screenshot, categoryIndex) => {
                const globalIndex = screenshots.findIndex(s => s.id === screenshot.id);
                
                return (
                  <div 
                    key={screenshot.id} 
                    className="group relative overflow-hidden cursor-pointer"
                    onClick={() => openLightbox(globalIndex)}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-sky-500/10 to-cyan-500/10 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
                    <div className="relative bg-white/80 backdrop-blur-sm border border-blue-200/50 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2">
                      <div className="aspect-video bg-gray-100 overflow-hidden relative">
                        <ImageWithFallback
                          src={screenshot.src} 
                          alt={screenshot.alt}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg">
                            <Maximize2 className="w-5 h-5 text-blue-600" />
                          </div>
                        </div>
                      </div>
                      <div className="p-6">
                        <h5 className="font-semibold text-gray-900 text-lg mb-2">{screenshot.alt}</h5>
                        {screenshot.annotations && screenshot.annotations.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {screenshot.annotations.slice(0, 2).map((annotation, annotationIndex) => (
                              <span 
                                key={annotationIndex} 
                                className="text-sm font-medium px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200"
                              >
                                {annotation}
                              </span>
                            ))}
                            {screenshot.annotations.length > 2 && (
                              <span className="text-sm text-gray-500">+{screenshot.annotations.length - 2}</span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Lightbox */}
      {lightboxOpen && (
        <Lightbox
          images={lightboxImages}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  );
}

// Enhanced Metric Card Component
function MetricCard({ metric }: { metric: { metric: string; value: string; description?: string } }) {
  return (
    <div className="group relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-sky-500/10 to-cyan-500/10 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
      <div className="relative bg-white/80 backdrop-blur-sm border border-blue-200/50 rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2">
        <div className="text-center space-y-4">
          <div className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-br from-blue-600 via-sky-600 to-cyan-600 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-500">
            {metric.value}
          </div>
          <div>
            <div className="text-lg md:text-xl font-bold text-gray-900 mb-2">
              {metric.metric}
            </div>
            {metric.description && (
              <div className="text-base md:text-lg text-gray-600 leading-relaxed">
                {metric.description}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper function to estimate reading time
function estimateReadingTime(caseStudy: UXCaseStudy): string {
  const wordsPerMinute = 200;
  const totalWords = [
    caseStudy.overview,
    caseStudy.learnings,
    ...(caseStudy.problem || []),
    ...(caseStudy.insights || [])
  ].join(' ').split(' ').length;
  
  const minutes = Math.ceil(totalWords / wordsPerMinute);
  return `${minutes} min read`;
}

export default function UXUIDetailModal({ project, caseStudy, onClose }: UXUIDetailModalProps) {
  const [contentVisible, setContentVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  // Use project first (from PortfolioCategoryModal), then fallback to caseStudy (for backward compatibility)
  const actualCaseStudy = project || caseStudy;

  // Entrance animation
  useEffect(() => {
    if (actualCaseStudy) {
      const timer = setTimeout(() => {
        setContentVisible(true);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [actualCaseStudy]);

  // Defensive check
  if (!actualCaseStudy) {
    return null;
  }

  // Gallery images - include thumbnail and additional images
  const allImages = [
    ...(actualCaseStudy.thumbnail?.src ? [{ 
      src: actualCaseStudy.thumbnail.src, 
      alt: actualCaseStudy.thumbnail.alt, 
      caption: 'Project Overview' 
    }] : []),
    ...(actualCaseStudy.images || [])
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
        {/* Enhanced Header */}
        <div className="modal-header-static bg-gradient-to-r from-blue-50 via-sky-50 to-cyan-50 border-b border-blue-200/50">
          <button
            onClick={onClose}
            className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white/80 backdrop-blur-sm border border-blue-200/50 text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 shadow-sm hover:shadow-md"
            aria-label="Go back to portfolio"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </button>

          <div className="flex-1 text-center">
            <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 via-sky-600 to-cyan-600 bg-clip-text text-transparent">
              {actualCaseStudy.title}
            </h1>
            <p className="text-sm md:text-base text-gray-600 font-medium mt-1">
              UX/UI Case Study
            </p>
          </div>

          <div className="w-24" />
        </div>

        {/* Scrollable Content */}
        <div className="modal-content scrollable-content touch-scroll bg-gradient-to-br from-white via-blue-50/30 to-sky-50/30">
          <div className="max-w-4xl mx-auto space-y-16 py-12 px-6 md:px-8">
            
            {/* Project Header */}
            <div className="space-y-8 text-center">
              <div className="space-y-6">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-tight tracking-tight">
                  {actualCaseStudy.title}
                </h1>
                <p className="text-xl md:text-2xl lg:text-3xl text-gray-700 font-medium leading-relaxed max-w-3xl mx-auto">
                  {actualCaseStudy.subtitle}
                </p>
              </div>
              
              {/* Enhanced Metadata */}
              <div className="flex flex-wrap items-center justify-center gap-4">
                <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm text-blue-700 px-6 py-3 rounded-full border border-blue-200/50 shadow-sm">
                  <Clock className="w-5 h-5" />
                  <span className="font-semibold text-lg">{estimateReadingTime(actualCaseStudy)}</span>
                </div>
                <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm text-sky-700 px-6 py-3 rounded-full border border-sky-200/50 shadow-sm">
                  <Calendar className="w-5 h-5" />
                  <span className="font-semibold text-lg">{actualCaseStudy.year}</span>
                </div>
                <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm text-cyan-700 px-6 py-3 rounded-full border border-cyan-200/50 shadow-sm">
                  <User className="w-5 h-5" />
                  <span className="font-semibold text-lg">{actualCaseStudy.client}</span>
                </div>
                <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm text-blue-700 px-6 py-3 rounded-full border border-blue-200/50 shadow-sm">
                  <Palette className="w-5 h-5" />
                  <span className="font-semibold text-lg">UX/UI Design</span>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            {allImages.length > 0 && (
              <div className="space-y-8">
                <div className="relative group">
                  <div 
                    className="relative aspect-video rounded-3xl overflow-hidden bg-gradient-to-br from-blue-100 to-sky-100 shadow-2xl border-2 border-white/50"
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
                              alt={image.alt || actualCaseStudy.title}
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
                        className="flex items-center justify-center w-8 h-8 md:w-12 md:h-12 rounded-full bg-white/80 backdrop-blur-sm border border-blue-200/50 shadow-lg transition-all duration-200 hover:scale-110 hover:shadow-xl focus-ring disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
                      >
                        <ArrowLeft className="w-4 h-4 md:w-6 md:h-6 text-blue-600" />
                      </button>
                      
                      <div className="px-3 py-1.5 md:px-5 md:py-2.5 bg-gradient-to-r from-blue-50 to-sky-50 border border-blue-200/50 rounded-full">
                        <span className="text-sm md:text-base font-bold text-blue-600">
                          {currentImageIndex + 1} of {allImages.length}
                        </span>
                      </div>
                      
                      <button
                        onClick={nextImage}
                        disabled={currentImageIndex === allImages.length - 1}
                        className="flex items-center justify-center w-8 h-8 md:w-12 md:h-12 rounded-full bg-white/80 backdrop-blur-sm border border-blue-200/50 shadow-lg transition-all duration-200 hover:scale-110 hover:shadow-xl focus-ring disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
                      >
                        <ArrowRight className="w-4 h-4 md:w-6 md:h-6 text-blue-600" />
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
                subtitle="Understanding the challenge and our approach"
              />
              <div className="prose prose-lg md:prose-xl max-w-none">
                <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                  {actualCaseStudy.overview}
                </p>
              </div>
            </div>

            {/* The Challenge */}
            {actualCaseStudy.problem && actualCaseStudy.problem.length > 0 && (
              <div className={`space-y-8 transition-all duration-600 delay-400 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                <SectionHeader
                  title="The Challenge"
                  icon={<Target />}
                  subtitle="Key problems and constraints we needed to address"
                />
                <div className="bg-gradient-to-br from-red-50 to-orange-50 border border-red-200/50 rounded-3xl p-8 md:p-12">
                  <ul className="space-y-6">
                    {actualCaseStudy.problem.map((item, index) => (
                      <li key={index} className="flex items-start gap-4 text-red-800">
                        <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white text-lg font-bold flex-shrink-0 mt-0.5">
                          {index + 1}
                        </div>
                        <span className="leading-relaxed text-lg">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* User Personas */}
            {actualCaseStudy.userPersonas && actualCaseStudy.userPersonas.length > 0 && (
              <div className={`space-y-8 transition-all duration-600 delay-500 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                <SectionHeader
                  title="User Personas"
                  icon={<Users />}
                  subtitle="Understanding our target users and their needs"
                />
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                  {actualCaseStudy.userPersonas.map((persona) => (
                    <PersonaCard key={persona.id} persona={persona} />
                  ))}
                </div>
              </div>
            )}

            {/* User Journey */}
            {actualCaseStudy.userJourney && actualCaseStudy.userJourney.length > 0 && (
              <div className={`space-y-8 transition-all duration-600 delay-600 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                <SectionHeader
                  title="User Journey"
                  icon={<MapPin />}
                  subtitle="Mapping the user experience from discovery to completion"
                />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {actualCaseStudy.userJourney.map((stage, index) => (
                    <JourneyStageCard key={stage.stage} stage={stage} index={index} />
                  ))}
                </div>
              </div>
            )}

            {/* Design Solutions (UI Gallery) */}
            {actualCaseStudy.uiGallery && actualCaseStudy.uiGallery.length > 0 && (
              <div className={`space-y-8 transition-all duration-600 delay-700 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                <SectionHeader
                  title="Design Solutions"
                  icon={<Palette />}
                  subtitle="Visual designs and interface solutions"
                />
                <UIGallery screenshots={actualCaseStudy.uiGallery} />
              </div>
            )}

            {/* Results & Impact */}
            {actualCaseStudy.results && actualCaseStudy.results.length > 0 && (
              <div className={`space-y-8 transition-all duration-600 delay-800 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                <SectionHeader
                  title="Results & Impact"
                  icon={<BarChart3 />}
                  subtitle="Measuring the success and impact of our design"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {actualCaseStudy.results.map((metric, index) => (
                    <MetricCard key={index} metric={metric} />
                  ))}
                </div>
              </div>
            )}

            {/* Learnings & Reflection */}
            <div className={`space-y-8 transition-all duration-600 delay-900 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
              <SectionHeader
                title="Learnings & Reflection"
                icon={<Sparkles />}
                subtitle="Key takeaways and insights for future projects"
              />
              {actualCaseStudy.learnings && (
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200/50 rounded-3xl p-8 md:p-12">
                  <p className="text-lg md:text-xl text-amber-900 leading-relaxed font-medium">
                    {actualCaseStudy.learnings}
                  </p>
                </div>
              )}
            </div>

            {/* View Project */}
            {actualCaseStudy.externalLinks && Object.keys(actualCaseStudy.externalLinks).length > 0 && (
              <div className={`space-y-8 transition-all duration-600 delay-1000 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                <SectionHeader
                  title="View Project"
                  icon={<ExternalLink />}
                  subtitle="Explore the live project and design files"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {actualCaseStudy.externalLinks.live && (
                    <a
                      href={actualCaseStudy.externalLinks.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-500 to-sky-600 p-8 text-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
                    >
                      <div className="relative z-10">
                        <ExternalLink className="w-8 h-8 mb-4" />
                        <h3 className="text-xl font-bold mb-2">Live Project</h3>
                        <p className="text-blue-100">View running application</p>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-sky-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </a>
                  )}

                  {actualCaseStudy.externalLinks.figma && (
                    <a
                      href={actualCaseStudy.externalLinks.figma}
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

                  {actualCaseStudy.externalLinks.prototype && (
                    <a
                      href={actualCaseStudy.externalLinks.prototype}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-500 to-emerald-600 p-8 text-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
                    >
                      <div className="relative z-10">
                        <Layers className="w-8 h-8 mb-4" />
                        <h3 className="text-xl font-bold mb-2">Prototype</h3>
                        <p className="text-green-100">Interactive demo</p>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-br from-green-600 to-emerald-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Back to Portfolio CTA */}
            <div className={`transition-all duration-600 delay-1100 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-sky-600 to-cyan-600 p-12 text-center text-white">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-700 via-sky-700 to-cyan-700 opacity-0 hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10 space-y-6">
                  <h3 className="text-2xl md:text-3xl font-bold">
                    Need UX/UI design for your project?
                  </h3>
                  <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
                    Let's create user-centered design solutions that drive meaningful results for your business.
                  </p>
                  <button
                    onClick={onClose}
                    className="inline-flex items-center gap-3 bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-blue-50 hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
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