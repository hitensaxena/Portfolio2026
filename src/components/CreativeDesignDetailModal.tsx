import React, { useState, useEffect, useCallback } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import ModalOverlay from './ModalOverlay';
import Lightbox from './Lightbox';
import { 
  ArrowLeft, 
  ExternalLink, 
  Users, 
  Clock, 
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
  Calendar,
  Paintbrush,
  Camera,
  Maximize2,
  Tag,
  Briefcase,
  Workflow,
  Award,
  Eye,
  Layers3
} from 'lucide-react';
import { type CreativeDesignPost } from '../data/portfolioTypes';

interface CreativeDesignDetailModalProps {
  project: CreativeDesignPost;
  onClose: () => void;
}

// Enhanced Section Header Component with Creative theme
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
    <div className="space-y-3 mb-8">
      <h2 className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-4">
        <div className="w-12 self-stretch rounded-xl bg-gradient-to-br from-pink-50 to-orange-100 flex items-center justify-center shadow-md hover:scale-110 hover:rotate-3 transition-transform duration-300">
          <div className="w-5 h-5 text-pink-600">
            {icon}
          </div>
        </div>
        <div className="flex-1">
          <div className="leading-tight">{title}</div>
          {subtitle && (
            <p className="text-base text-muted-foreground font-normal mt-1">
              {subtitle}
            </p>
          )}
        </div>
      </h2>
    </div>
  );
}

// Enhanced Design Tool Card Component
function DesignToolCard({ tool, index }: { tool: string; index: number }) {
  return (
    <div className="bg-white rounded-xl p-4 border border-pink-200/50 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-pink-100 rounded-lg flex items-center justify-center">
          <Paintbrush className="w-4 h-4 text-pink-600" />
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-gray-900 text-base">{tool}</h4>
        </div>
      </div>
    </div>
  );
}

// Creative Process Card Component
function CreativeProcessCard({ phase, content }: { phase: string; content: string }) {
  return (
    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 border border-purple-200/50 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
            <Workflow className="w-5 h-5 text-purple-600" />
          </div>
          <h4 className="font-semibold text-gray-900 text-lg">{phase}</h4>
        </div>
        <p className="text-gray-600 text-sm leading-relaxed">{content}</p>
      </div>
    </div>
  );
}

// Design Result Card Component
function DesignResultCard({ result }: { result: { metric: string; value: string; description?: string } }) {
  return (
    <div className="text-center p-6 rounded-xl bg-gradient-to-br from-pink-50 to-orange-100 border border-pink-200 hover:scale-105 hover:shadow-lg transition-all duration-300 group">
      <div className="text-3xl md:text-4xl font-bold mb-2 text-pink-600 group-hover:scale-110 transition-transform duration-300">
        {result.value}
      </div>
      <div className="font-semibold text-gray-900 mb-1 text-base">
        {result.metric}
      </div>
      {result.description && (
        <div className="text-sm text-gray-600">
          {result.description}
        </div>
      )}
    </div>
  );
}

// Enhanced Design Gallery Component with Lightbox
function DesignGallery({ images }: { images: Array<{ src: string; alt: string; caption?: string }> }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const lightboxImages = images.map(image => ({
    src: image.src,
    alt: image.alt,
    caption: image.caption
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <span className="text-2xl">🎨</span>
        <h4 className="text-xl font-bold text-pink-600 capitalize">Design Gallery</h4>
        <div className="flex-1 h-px bg-border" />
        <span className="text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full">
          {images.length} {images.length === 1 ? 'image' : 'images'}
        </span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((image, index) => (
          <div 
            key={index} 
            className="bg-white rounded-xl overflow-hidden border border-pink-200/50 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer"
            onClick={() => openLightbox(index)}
          >
            <div className="aspect-square bg-gray-100 overflow-hidden relative">
              <ImageWithFallback
                src={image.src} 
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg">
                  <Maximize2 className="w-5 h-5 text-pink-600" />
                </div>
              </div>
            </div>
            <div className="p-5">
              <h5 className="font-semibold text-gray-900 text-base">{image.alt}</h5>
              {image.caption && (
                <p className="text-sm text-gray-600 mt-1">{image.caption}</p>
              )}
            </div>
          </div>
        ))}
      </div>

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

// Helper function to estimate reading time
function estimateReadingTime(project: CreativeDesignPost): string {
  const wordsPerMinute = 200;
  const totalWords = [
    project.description,
    project.concept || '',
    project.lessonsLearned || ''
  ].join(' ').split(' ').length;
  
  const minutes = Math.ceil(totalWords / wordsPerMinute);
  return `${minutes} min read`;
}

export default function CreativeDesignDetailModal({ project, onClose }: CreativeDesignDetailModalProps) {
  const [contentVisible, setContentVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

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
    console.error('CreativeDesignDetailModal: No project data provided');
    return null;
  }

  // Status configuration
  const statusConfig = {
    'completed': { label: 'Completed', color: 'bg-green-100 text-green-700', dot: 'bg-green-500' },
    'in-progress': { label: 'In Progress', color: 'bg-blue-100 text-blue-700', dot: 'bg-blue-500' },
    'concept': { label: 'Concept', color: 'bg-purple-100 text-purple-700', dot: 'bg-purple-500' }
  };

  const status = statusConfig[project.status] || statusConfig['completed'];

  // Gallery images - include featured image and additional images
  const allImages = [
    ...(project.thumbnail?.src ? [{ 
      src: project.thumbnail.src, 
      alt: project.thumbnail.alt, 
      caption: 'Featured Design' 
    }] : []),
    ...(project.images || [])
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
        {/* Static Header */}
        <div className="modal-header-static">
          <button
            onClick={onClose}
            className="modal-header-back-button"
            aria-label="Go back to portfolio"
          >
            <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
            <span className="back-text">Back</span>
            <span className="back-icon-only sr-only">Back</span>
          </button>

          <div className="modal-header-title">
            <h1 id="modal-title">
              {project.title}
            </h1>
            <p className="text-sm text-muted-foreground">
              Creative Design
            </p>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="modal-content scrollable-content touch-scroll">
          <div className="modal-content-padded space-y-8 md:space-y-12 max-w-6xl mx-auto">
            
            {/* 1. Enhanced Project Header with Title, Subtitle and Metadata */}
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-3 md:space-y-4">
                  <div className="space-y-3">
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight tracking-tight">
                      {project.title}
                    </h1>
                    <p className="text-xl md:text-2xl text-pink-600 font-semibold leading-snug">
                      {project.subtitle}
                    </p>
                  </div>
                  
                  {/* Enhanced Metadata Display */}
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <div className="flex items-center gap-2 bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 px-4 py-2.5 rounded-full border border-blue-200/50 shadow-sm">
                      <Clock className="w-4 h-4" />
                      <span className="font-semibold">{estimateReadingTime(project)}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-gradient-to-r from-green-50 to-green-100 text-green-700 px-4 py-2.5 rounded-full border border-green-200/50 shadow-sm">
                      <Calendar className="w-4 h-4" />
                      <span className="font-semibold">{project.year}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-gradient-to-r from-pink-50 to-pink-100 text-pink-700 px-4 py-2.5 rounded-full border border-pink-200/50 shadow-sm">
                      <Palette className="w-4 h-4" />
                      <span className="font-semibold">{project.categoryTag}</span>
                    </div>
                    <div className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold border shadow-sm ${status.color}`}>
                      <div className={`w-2 h-2 rounded-full ${status.dot}`} />
                      <span>{status.label}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Enhanced Image Gallery */}
            {allImages.length > 0 && (
              <div className="space-y-6">
                <div className="relative group">
                  <div 
                    className="relative aspect-video md:aspect-[16/10] rounded-3xl md:rounded-[2rem] overflow-hidden bg-gradient-to-br from-muted/30 to-muted/50 shadow-2xl border-2 border-white/20"
                    onTouchStart={onTouchStart}
                    onTouchMove={onTouchMove}
                    onTouchEnd={onTouchEnd}
                  >
                    {/* Image Carousel */}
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

                    {/* Navigation Arrows */}
                    {allImages.length > 1 && (
                      <>
                        <button
                          onClick={prevImage}
                          disabled={currentImageIndex === 0}
                          className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 focus-ring disabled:opacity-30 disabled:cursor-not-allowed hover:scale-110 shadow-2xl backdrop-blur-xl border-2 border-white/30"
                          style={{ background: `linear-gradient(135deg, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.9))` }}
                        >
                          <ArrowLeft className="w-6 h-6 md:w-7 md:h-7" />
                        </button>
                        
                        <button
                          onClick={nextImage}
                          disabled={currentImageIndex === allImages.length - 1}
                          className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 focus-ring disabled:opacity-30 disabled:cursor-not-allowed hover:scale-110 shadow-2xl backdrop-blur-xl border-2 border-white/30"
                          style={{ background: `linear-gradient(135deg, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.9))` }}
                        >
                          <ArrowRight className="w-6 h-6 md:w-7 md:h-7" />
                        </button>
                      </>
                    )}

                    {/* Image Counter */}
                    {allImages.length > 1 && (
                      <div className="absolute top-4 right-4 md:top-6 md:right-6 px-4 py-2 md:px-5 md:py-2.5 rounded-full text-sm md:text-base font-bold text-white shadow-2xl backdrop-blur-xl border border-white/30"
                           style={{ background: `linear-gradient(135deg, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.9))` }}>
                        {currentImageIndex + 1} / {allImages.length}
                      </div>
                    )}
                  </div>

                  {/* Gallery Navigation */}
                  {allImages.length > 1 && (
                    <div className="mt-6 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-center sm:text-left">
                        <div className="flex-1 min-w-0">
                          {allImages[currentImageIndex]?.caption && (
                            <h3 className="text-lg md:text-xl font-semibold text-foreground mb-1">
                              {allImages[currentImageIndex].caption}
                            </h3>
                          )}
                          {allImages[currentImageIndex]?.alt && (
                            <p className="text-sm md:text-base text-muted-foreground line-clamp-2">
                              {allImages[currentImageIndex].alt}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center justify-center sm:justify-end gap-3 flex-shrink-0">
                          <button
                            onClick={prevImage}
                            disabled={currentImageIndex === 0}
                            className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-r from-muted to-muted/80 border border-border shadow-lg transition-all duration-200 hover:scale-110 hover:shadow-xl focus-ring disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
                          >
                            <ArrowLeft className="w-5 h-5 md:w-6 md:h-6 text-foreground" />
                          </button>
                          
                          <div className="px-4 py-2 md:px-5 md:py-2.5 bg-gradient-to-r from-pink-600/10 to-pink-500/20 border border-pink-600/30 rounded-full">
                            <span className="text-sm md:text-base font-bold text-pink-600">
                              {currentImageIndex + 1} of {allImages.length}
                            </span>
                          </div>
                          
                          <button
                            onClick={nextImage}
                            disabled={currentImageIndex === allImages.length - 1}
                            className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-r from-muted to-muted/80 border border-border shadow-lg transition-all duration-200 hover:scale-110 hover:shadow-xl focus-ring disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
                          >
                            <ArrowRight className="w-5 h-5 md:w-6 md:h-6 text-foreground" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Single Image Description */}
                  {allImages.length === 1 && (
                    <div className="mt-6 p-4 md:p-6 bg-gradient-to-r from-muted/50 to-muted/30 rounded-2xl border border-border/50">
                      {allImages[0]?.caption && (
                        <h3 className="text-lg md:text-xl font-semibold text-foreground mb-2">
                          {allImages[0].caption}
                        </h3>
                      )}
                      {allImages[0]?.alt && (
                        <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                          {allImages[0].alt}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 3. Project Overview */}
            <div className={`space-y-4 transition-all duration-600 delay-300 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
              <SectionHeader
                title="Project Overview"
                icon={<BookOpen />}
                subtitle="Creative concept and design approach"
              />
              <div className="bg-gradient-to-br from-pink-50 to-orange-100 border border-pink-200 rounded-2xl p-6">
                <p className="text-foreground leading-relaxed text-base">
                  {project.description}
                </p>
                {project.concept && (
                  <div className="mt-4 pt-4 border-t border-pink-200">
                    <h4 className="font-semibold text-pink-900 mb-2">Creative Concept</h4>
                    <p className="text-foreground leading-relaxed text-base">
                      {project.concept}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* 4. Creative Brief */}
            <div className={`space-y-6 transition-all duration-600 delay-400 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
              <SectionHeader
                title="Creative Brief"
                icon={<Briefcase />}
                subtitle="Project goals and strategic approach"
              />
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                      <Target className="w-4 h-4" />
                      Project Goals
                    </h4>
                    <ul className="space-y-2">
                      {project.creativeBrief.projectGoals.map((goal, index) => (
                        <li key={index} className="flex items-start gap-2 text-blue-800 text-sm">
                          <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          {goal}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      Target Audience
                    </h4>
                    <p className="text-blue-800 text-sm">{project.creativeBrief.targetAudience}</p>
                  </div>
                  {project.creativeBrief.brandPersonality && (
                    <div>
                      <h4 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                        <Heart className="w-4 h-4" />
                        Brand Personality
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {project.creativeBrief.brandPersonality.map((trait, index) => (
                          <span key={index} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                            {trait}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  <div>
                    <h4 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                      <Briefcase className="w-4 h-4" />
                      Client Type
                    </h4>
                    <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full capitalize">
                      {project.creativeBrief.clientType}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 5. Design Process */}
            <div className={`space-y-6 transition-all duration-600 delay-500 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
              <SectionHeader
                title="Design Process"
                icon={<Workflow />}
                subtitle="Creative methodology and development approach"
              />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <CreativeProcessCard 
                  phase="Brief & Objectives" 
                  content={project.designProcess.briefAndObjectives} 
                />
                <CreativeProcessCard 
                  phase="Ideation Approach" 
                  content={project.designProcess.ideationApproach} 
                />
                <CreativeProcessCard 
                  phase="Concept Development" 
                  content={project.designProcess.conceptDevelopment} 
                />
                <CreativeProcessCard 
                  phase="Final Execution" 
                  content={project.designProcess.finalExecution} 
                />
              </div>
            </div>

            {/* 6. Visual Elements */}
            <div className={`space-y-6 transition-all duration-600 delay-600 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
              <SectionHeader
                title="Visual Design Elements"
                icon={<Palette />}
                subtitle="Colors, typography, and visual style approach"
              />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-6">
                  <h4 className="font-semibold text-green-900 mb-4 flex items-center gap-2">
                    <Palette className="w-4 h-4" />
                    Color Palette
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-8 h-8 rounded-lg border-2 border-white shadow-md"
                        style={{ backgroundColor: project.visualElements.colorPalette.primary }}
                      />
                      <div>
                        <p className="font-medium text-green-900">Primary</p>
                        <p className="text-sm text-green-700">{project.visualElements.colorPalette.primary}</p>
                      </div>
                    </div>
                    {project.visualElements.colorPalette.secondary && (
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-8 h-8 rounded-lg border-2 border-white shadow-md"
                          style={{ backgroundColor: project.visualElements.colorPalette.secondary }}
                        />
                        <div>
                          <p className="font-medium text-green-900">Secondary</p>
                          <p className="text-sm text-green-700">{project.visualElements.colorPalette.secondary}</p>
                        </div>
                      </div>
                    )}
                    <p className="text-sm text-green-800 mt-3">{project.visualElements.colorPalette.approach}</p>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-purple-50 to-violet-50 border border-purple-200 rounded-2xl p-6">
                  <h4 className="font-semibold text-purple-900 mb-4 flex items-center gap-2">
                    <Layers3 className="w-4 h-4" />
                    Typography & Style
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <p className="font-medium text-purple-900">Primary Font</p>
                      <p className="text-sm text-purple-700">{project.visualElements.typography.primaryFont}</p>
                    </div>
                    {project.visualElements.typography.secondaryFont && (
                      <div>
                        <p className="font-medium text-purple-900">Secondary Font</p>
                        <p className="text-sm text-purple-700">{project.visualElements.typography.secondaryFont}</p>
                      </div>
                    )}
                    <div>
                      <p className="font-medium text-purple-900">Visual Style</p>
                      <p className="text-sm text-purple-700">{project.visualElements.visualStyle.mood}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 7. Design Tools */}
            <div className={`space-y-6 transition-all duration-600 delay-700 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
              <SectionHeader
                title="Design Tools & Techniques"
                icon={<Paintbrush />}
                subtitle="Software and creative methods used"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {project.designTools.map((tool, index) => (
                  <DesignToolCard key={index} tool={tool} index={index} />
                ))}
              </div>
            </div>

            {/* 8. Results & Impact */}
            {project.results && project.results.length > 0 && (
              <div className={`space-y-6 transition-all duration-600 delay-800 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                <SectionHeader
                  title="Results & Impact"
                  icon={<TrendingUp />}
                  subtitle="Project outcomes and creative impact"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {project.results.map((result, index) => (
                    <DesignResultCard key={index} result={result} />
                  ))}
                </div>
              </div>
            )}

            {/* 9. Recognition */}
            {project.recognition && project.recognition.length > 0 && (
              <div className={`space-y-6 transition-all duration-600 delay-900 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                <SectionHeader
                  title="Recognition & Awards"
                  icon={<Award />}
                  subtitle="Industry recognition and achievements"
                />
                <div className="bg-gradient-to-br from-yellow-50 to-amber-50 border border-yellow-200 rounded-2xl p-6">
                  <ul className="space-y-3">
                    {project.recognition.map((award, index) => (
                      <li key={index} className="flex items-start gap-3 text-yellow-900">
                        <Award className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                        <span className="text-base">{award}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* 10. Process Images Gallery */}
            {project.processImages && project.processImages.length > 0 && (
              <div className={`space-y-6 transition-all duration-600 delay-1000 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                <SectionHeader
                  title="Design Process Gallery"
                  icon={<Camera />}
                  subtitle="Behind-the-scenes creative development"
                />
                <DesignGallery images={project.processImages} />
              </div>
            )}

            {/* 11. Lessons Learned */}
            {project.lessonsLearned && (
              <div className={`space-y-6 transition-all duration-600 delay-1100 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                <SectionHeader
                  title="Lessons Learned"
                  icon={<Lightbulb />}
                  subtitle="Key insights and creative growth"
                />
                <div className="bg-gradient-to-br from-amber-50 to-yellow-50 border border-amber-200 rounded-2xl p-6">
                  <p className="text-amber-900 leading-relaxed text-base">
                    {project.lessonsLearned}
                  </p>
                </div>
              </div>
            )}

            {/* 12. External Links */}
            <div className={`space-y-6 transition-all duration-600 delay-1200 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
              <SectionHeader
                title="View Design"
                icon={<ExternalLink />}
                subtitle="Design resources and portfolio links"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {project.externalLink && (
                  <a
                    href={project.externalLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 bg-gradient-to-r from-pink-50 to-orange-50 hover:from-pink-100 hover:to-orange-100 text-pink-700 rounded-xl transition-all duration-200 focus-ring hover:scale-105 border border-pink-200"
                  >
                    <ExternalLink className="w-5 h-5" />
                    <div>
                      <div className="font-medium text-base">{project.externalLink.label}</div>
                      <div className="text-sm">View full project</div>
                    </div>
                  </a>
                )}

                {project.additionalLinks?.behance && (
                  <a
                    href={project.additionalLinks.behance}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-xl transition-all duration-200 focus-ring hover:scale-105 border border-blue-200"
                  >
                    <Eye className="w-5 h-5" />
                    <div>
                      <div className="font-medium text-base">Behance</div>
                      <div className="text-sm">View on Behance</div>
                    </div>
                  </a>
                )}

                {project.additionalLinks?.dribbble && (
                  <a
                    href={project.additionalLinks.dribbble}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 bg-pink-50 hover:bg-pink-100 text-pink-700 rounded-xl transition-all duration-200 focus-ring hover:scale-105 border border-pink-200"
                  >
                    <Heart className="w-5 h-5" />
                    <div>
                      <div className="font-medium text-base">Dribbble</div>
                      <div className="text-sm">View on Dribbble</div>
                    </div>
                  </a>
                )}
              </div>
            </div>

            {/* 13. Back to Portfolio CTA */}
            <div className={`bg-gradient-to-br from-pink-50 to-orange-100 rounded-3xl p-6 md:p-8 text-center transition-all duration-600 delay-1300 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
              <h3 className="text-lg md:text-xl font-bold text-pink-900 mb-3">
                Need creative design for your project?
              </h3>
              <p className="text-pink-800 mb-6 max-w-2xl mx-auto">
                I create compelling visual stories that connect with audiences and drive results. 
                Let's collaborate to bring your creative vision to life.
              </p>
              <button
                onClick={onClose}
                className="inline-flex items-center gap-3 bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl focus-ring"
              >
                <ArrowLeft className="w-5 h-5" />
                Back to Portfolio
              </button>
            </div>
          </div>
        </div>
      </div>
    </ModalOverlay>
  );
}