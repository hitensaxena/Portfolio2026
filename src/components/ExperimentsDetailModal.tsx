import React, { useState, useEffect, useCallback } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import ModalOverlay from './ModalOverlay';
import Lightbox from './Lightbox';
import { 
  ArrowLeft, ExternalLink, Clock, Lightbulb, CheckCircle, TrendingUp, 
  BookOpen, ArrowRight, Calendar, Code, Beaker, Microscope, Workflow, 
  Eye, Gauge, Settings, Play, Monitor, Smartphone, Maximize2, FileText, Github
} from 'lucide-react';
import { type Experiment } from '../data/portfolioTypes';

interface ExperimentsDetailModalProps {
  project: Experiment;
  onClose: () => void;
}

function SectionHeader({ title, icon, subtitle }: { title: string; icon: React.ReactNode; subtitle?: string }) {
  return (
    <div className="space-y-3 mb-8">
      <h2 className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-4">
        <div className="w-12 self-stretch rounded-xl bg-gradient-to-br from-purple-50 to-indigo-100 flex items-center justify-center shadow-md hover:scale-110 hover:rotate-3 transition-transform duration-300">
          <div className="w-5 h-5 text-purple-600">{icon}</div>
        </div>
        <div className="flex-1">
          <div className="leading-tight">{title}</div>
          {subtitle && <p className="text-base text-muted-foreground font-normal mt-1">{subtitle}</p>}
        </div>
      </h2>
    </div>
  );
}

function TechnologyBadge({ tech, type = 'primary' }: { tech: string; type?: 'primary' | 'secondary' | 'accent' }) {
  const colorClasses = {
    primary: 'bg-purple-100 text-purple-800 border-purple-200',
    secondary: 'bg-blue-100 text-blue-800 border-blue-200',
    accent: 'bg-green-100 text-green-800 border-green-200'
  };
  return (
    <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 hover:scale-105 ${colorClasses[type]}`}>
      {tech}
    </span>
  );
}

function CodePenEmbed({ embedUrl, title }: { embedUrl: string; title: string }) {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl overflow-hidden border border-gray-200 shadow-lg">
      <div className="flex items-center justify-between p-4 bg-gray-800 border-b border-gray-700">
        <div className="flex items-center gap-3">
          <Code className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-medium text-gray-300">Live CodePen Demo</span>
          <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded-full">Interactive</span>
        </div>
        <a 
          href={embedUrl.replace('/embed/', '/pen/')} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-xs bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded-md transition-colors duration-200 flex items-center gap-1"
        >
          <ExternalLink className="w-3 h-3" />
          View on CodePen
        </a>
      </div>
      <div className="relative" style={{ paddingBottom: '56.25%', height: 0 }}>
        <iframe
          src={embedUrl}
          title={`CodePen Demo: ${title}`}
          className="absolute top-0 left-0 w-full h-full border-0"
          loading="lazy"
          allowFullScreen
        />
      </div>
      <div className="p-4 bg-gray-50">
        <p className="text-sm text-gray-600">
          Interactive demo showcasing the experiment's functionality. You can edit and fork the code directly on CodePen.
        </p>
      </div>
    </div>
  );
}

function ImageGallery({ 
  thumbnail, 
  showcaseImages, 
  onImageClick 
}: { 
  thumbnail?: { src: string; alt: string };
  showcaseImages?: Array<{ src: string; alt: string; caption?: string }>;
  onImageClick: (index: number) => void;
}) {
  const allImages = [
    ...(thumbnail ? [{ ...thumbnail, caption: 'Project Overview' }] : []),
    ...(showcaseImages || [])
  ];

  if (allImages.length === 0) return null;

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Visual Gallery" 
        icon={<Eye />} 
        subtitle="Experiment screenshots and demonstrations" 
      />
      
      {/* Main thumbnail if available */}
      {thumbnail && (
        <div className="bg-white rounded-xl overflow-hidden border border-purple-200/50 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer mb-6" onClick={() => onImageClick(0)}>
          <div className="aspect-video bg-gray-100 overflow-hidden relative">
            <ImageWithFallback 
              src={thumbnail.src} 
              alt={thumbnail.alt} 
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg">
                <Maximize2 className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <div className="absolute top-3 left-3">
              <div className="bg-purple-600 text-white px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md border border-purple-500/20 shadow-sm">
                Main Preview
              </div>
            </div>
          </div>
          <div className="p-6">
            <h5 className="font-semibold text-gray-900 text-lg">{thumbnail.alt}</h5>
            <p className="text-sm text-gray-600 mt-1">Click to view in full size</p>
          </div>
        </div>
      )}

      {/* Showcase images grid */}
      {showcaseImages && showcaseImages.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {showcaseImages.map((image, index) => {
            const imageIndex = thumbnail ? index + 1 : index;
            return (
              <div 
                key={index} 
                className="bg-white rounded-xl overflow-hidden border border-purple-200/50 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer" 
                onClick={() => onImageClick(imageIndex)}
              >
                <div className="aspect-video bg-gray-100 overflow-hidden relative">
                  <ImageWithFallback 
                    src={image.src} 
                    alt={image.alt} 
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg">
                      <Maximize2 className="w-5 h-5 text-purple-600" />
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <h5 className="font-semibold text-gray-900 text-base">{image.alt}</h5>
                  {image.caption && <p className="text-sm text-gray-600 mt-1">{image.caption}</p>}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function ComplexityIndicator({ complexity }: { complexity: string }) {
  const colors = {
    'Simple': 'bg-green-100 text-green-700 border-green-200',
    'Moderate': 'bg-yellow-100 text-yellow-700 border-yellow-200',
    'Complex': 'bg-orange-100 text-orange-700 border-orange-200',
    'Advanced': 'bg-red-100 text-red-700 border-red-200'
  };
  return (
    <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium border ${colors[complexity as keyof typeof colors] || colors.Simple}`}>
      <Gauge className="w-4 h-4" />
      {complexity}
    </div>
  );
}

function estimateReadingTime(experiment: Experiment): string {
  const wordsPerMinute = 200;
  const totalWords = [
    experiment.description,
    experiment.concept || '',
    experiment.experimentalConcept?.hypothesis || '',
    experiment.learningOutcomes?.technicalLearnings?.join(' ') || ''
  ].join(' ').split(' ').length;
  const minutes = Math.ceil(totalWords / wordsPerMinute);
  return `${minutes} min read`;
}

export default function ExperimentsDetailModal({ project: experiment, onClose }: ExperimentsDetailModalProps) {
  const [contentVisible, setContentVisible] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useEffect(() => {
    if (experiment) {
      const timer = setTimeout(() => setContentVisible(true), 100);
      return () => clearTimeout(timer);
    }
  }, [experiment]);

  if (!experiment) return null;

  const statusConfig = {
    'completed': { label: 'Completed', color: 'bg-green-100 text-green-700', dot: 'bg-green-500' },
    'in-progress': { label: 'In Progress', color: 'bg-blue-100 text-blue-700', dot: 'bg-blue-500' },
    'concept': { label: 'Concept', color: 'bg-purple-100 text-purple-700', dot: 'bg-purple-500' }
  };
  const status = statusConfig[experiment.status];

  // Prepare images for lightbox
  const allImages = [
    ...(experiment.thumbnail ? [{ ...experiment.thumbnail, caption: 'Project Overview' }] : []),
    ...(experiment.showcaseImages || [])
  ];

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <ModalOverlay onClose={onClose}>
      <div className="modal-full-screen">
        <div className="modal-header-static">
          <button onClick={onClose} className="modal-header-back-button" aria-label="Go back to portfolio">
            <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
            <span className="back-text">Back</span>
          </button>
          <div className="modal-header-title">
            <h1>{experiment.title}</h1>
            <p className="text-sm text-muted-foreground">Code Experiment</p>
          </div>
        </div>

        <div className="modal-content scrollable-content touch-scroll">
          <div className="modal-content-padded space-y-8 md:space-y-12 max-w-6xl mx-auto">
            
            {/* Header */}
            <div className="space-y-6">
              <div className="space-y-4">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight tracking-tight">
                  {experiment.title}
                </h1>
                <p className="text-xl md:text-2xl text-purple-600 font-semibold leading-snug">
                  {experiment.subtitle}
                </p>
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <div className="flex items-center gap-2 bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 px-4 py-2.5 rounded-full border border-blue-200/50 shadow-sm">
                    <Clock className="w-4 h-4" />
                    <span className="font-semibold">{estimateReadingTime(experiment)}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-gradient-to-r from-green-50 to-green-100 text-green-700 px-4 py-2.5 rounded-full border border-green-200/50 shadow-sm">
                    <Calendar className="w-4 h-4" />
                    <span className="font-semibold">{experiment.year}</span>
                  </div>
                  <ComplexityIndicator complexity={experiment.complexity} />
                  <div className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold border shadow-sm ${status.color}`}>
                    <div className={`w-2 h-2 rounded-full ${status.dot}`} />
                    <span>{status.label}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Image Gallery */}
            <ImageGallery 
              thumbnail={experiment.thumbnail}
              showcaseImages={experiment.showcaseImages}
              onImageClick={openLightbox}
            />

            {/* Overview */}
            <div className="space-y-4">
              <SectionHeader title="Experiment Overview" icon={<BookOpen />} subtitle="Concept and technical approach" />
              <div className="bg-gradient-to-br from-purple-50 to-indigo-100 border border-purple-200 rounded-2xl p-6">
                <p className="text-foreground leading-relaxed text-base">{experiment.description}</p>
                {experiment.concept && (
                  <div className="mt-4 pt-4 border-t border-purple-200">
                    <h4 className="font-semibold text-purple-900 mb-2">Experimental Concept</h4>
                    <p className="text-foreground leading-relaxed text-base">{experiment.concept}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Hypothesis & Goals */}
            {experiment.experimentalConcept && (
              <div className="space-y-6">
                <SectionHeader title="Experimental Framework" icon={<Microscope />} subtitle="Hypothesis and conceptual foundation" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
                    <h4 className="font-semibold text-blue-900 mb-4">Hypothesis</h4>
                    <p className="text-blue-800 text-sm leading-relaxed">{experiment.experimentalConcept.hypothesis}</p>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
                    <h4 className="font-semibold text-green-900 mb-4">Goals</h4>
                    <ul className="space-y-2">
                      {experiment.experimentalConcept.experimentGoals.map((goal, index) => (
                        <li key={index} className="text-green-800 text-sm flex items-start gap-2">
                          <CheckCircle className="w-3 h-3 mt-1 text-green-600 flex-shrink-0" />
                          {goal}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Technical Implementation */}
            {experiment.technicalImplementation && (
              <div className="space-y-6">
                <SectionHeader title="Technical Implementation" icon={<Code />} subtitle="Architecture and development approach" />
                <div className="bg-gradient-to-br from-gray-50 to-slate-50 rounded-xl p-6 border border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Primary Technology</h4>
                      <p className="text-gray-700 text-sm">{experiment.technicalImplementation.primaryTechnology}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Code Approach</h4>
                      <p className="text-gray-700 text-sm">{experiment.technicalImplementation.codeApproach}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Technologies */}
            <div className="space-y-6">
              <SectionHeader title="Technologies & Tools" icon={<Settings />} subtitle="Technical stack and development tools" />
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Core Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {experiment.technologies.map((tech, index) => (
                      <TechnologyBadge key={index} tech={tech} type="primary" />
                    ))}
                  </div>
                </div>
                {experiment.libraries && experiment.libraries.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Libraries</h4>
                    <div className="flex flex-wrap gap-2">
                      {experiment.libraries.map((lib, index) => (
                        <TechnologyBadge key={index} tech={lib} type="secondary" />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* CodePen Embed */}
            {experiment.codepenEmbedUrl && (
              <div className="space-y-6">
                <SectionHeader title="Interactive Demo" icon={<Play />} subtitle="Live CodePen experiment" />
                <CodePenEmbed embedUrl={experiment.codepenEmbedUrl} title={experiment.title} />
              </div>
            )}

            {/* Learning Outcomes */}
            {experiment.learningOutcomes && (
              <div className="space-y-6">
                <SectionHeader title="Learning Outcomes" icon={<Lightbulb />} subtitle="Insights and discoveries" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-6 border border-amber-200">
                    <h4 className="font-semibold text-amber-900 mb-4">Technical Learnings</h4>
                    <ul className="space-y-2">
                      {experiment.learningOutcomes.technicalLearnings.map((learning, index) => (
                        <li key={index} className="text-amber-800 text-sm flex items-start gap-2">
                          <CheckCircle className="w-3 h-3 mt-1 text-amber-600 flex-shrink-0" />
                          {learning}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-6 border border-purple-200">
                    <h4 className="font-semibold text-purple-900 mb-4">Design Insights</h4>
                    <ul className="space-y-2">
                      {experiment.learningOutcomes.designInsights.map((insight, index) => (
                        <li key={index} className="text-purple-800 text-sm flex items-start gap-2">
                          <CheckCircle className="w-3 h-3 mt-1 text-purple-600 flex-shrink-0" />
                          {insight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* External Links */}
            <div className="space-y-6">
              <SectionHeader title="Try the Experiment" icon={<Play />} subtitle="Live demos and source code" />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {experiment.codepenUrl && (
                  <a href={experiment.codepenUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 bg-gray-900 hover:bg-gray-800 text-white rounded-xl transition-all duration-200 focus-ring hover:scale-105">
                    <Code className="w-5 h-5" />
                    <div>
                      <div className="font-medium text-base">CodePen Demo</div>
                      <div className="text-sm text-gray-300">Interactive preview</div>
                    </div>
                  </a>
                )}
                {experiment.liveDemoUrl && (
                  <a href={experiment.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 bg-green-600 hover:bg-green-700 text-white rounded-xl transition-all duration-200 focus-ring hover:scale-105">
                    <Monitor className="w-5 h-5" />
                    <div>
                      <div className="font-medium text-base">Live Demo</div>
                      <div className="text-sm text-green-100">Try the experiment</div>
                    </div>
                  </a>
                )}
                {experiment.githubRepo && (
                  <a href={experiment.githubRepo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 bg-gray-800 hover:bg-gray-700 text-white rounded-xl transition-all duration-200 focus-ring hover:scale-105">
                    <Github className="w-5 h-5" />
                    <div>
                      <div className="font-medium text-base">Source Code</div>
                      <div className="text-sm text-gray-300">View on GitHub</div>
                    </div>
                  </a>
                )}
              </div>
            </div>

            {/* Back to Portfolio */}
            <div className="bg-gradient-to-br from-purple-50 to-indigo-100 rounded-3xl p-6 md:p-8 text-center">
              <h3 className="text-lg md:text-xl font-bold text-purple-900 mb-3">Ready to explore more experiments?</h3>
              <p className="text-purple-800 mb-6 max-w-2xl mx-auto">
                Discover more creative coding projects and technical explorations.
              </p>
              <button onClick={onClose} className="inline-flex items-center gap-3 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl focus-ring">
                <ArrowLeft className="w-5 h-5" />
                Back to Portfolio
              </button>
            </div>
          </div>
        </div>
      </div>

      {lightboxOpen && (
        <Lightbox
          images={allImages.map(img => ({ src: img.src, alt: img.alt, caption: img.caption }))}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </ModalOverlay>
  );
}