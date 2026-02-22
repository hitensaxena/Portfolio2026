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
  Award
} from 'lucide-react';
import { type AutomationProject } from '../data/portfolioTypes';

interface AIAutomationDetailModalProps {
  project: AutomationProject;
  onClose: () => void;
}

// Enhanced Section Header Component with AI/Automation theme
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
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-100 via-teal-50 to-blue-100 border border-cyan-200/50 flex items-center justify-center shadow-lg hover:scale-110 hover:rotate-3 transition-all duration-300">
          <div className="w-6 h-6 text-cyan-600">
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
      <div className="h-px bg-gradient-to-r from-cyan-200 via-teal-200 to-blue-200" />
    </div>
  );
}

// Enhanced AI Tool Card Component
function AIToolCard({ tool }: { tool: { tool: string; purpose: string; workflow: string; outcome: string; costBenefit?: string } }) {
  return (
    <div className="group relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-teal-500/10 to-blue-500/10 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
      <div className="relative bg-white/80 backdrop-blur-sm border border-cyan-200/50 rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2">
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <h4 className="text-xl md:text-2xl font-bold text-gray-900">{tool.tool}</h4>
          </div>
          
          <div className="space-y-4">
            <div>
              <p className="text-base font-semibold text-cyan-900 mb-2">Purpose</p>
              <p className="text-base md:text-lg text-gray-600 leading-relaxed">{tool.purpose}</p>
            </div>
            <div>
              <p className="text-base font-semibold text-cyan-900 mb-2">Workflow</p>
              <p className="text-base md:text-lg text-gray-600 leading-relaxed">{tool.workflow}</p>
            </div>
            <div>
              <p className="text-base font-semibold text-cyan-900 mb-2">Outcome</p>
              <p className="text-base md:text-lg text-gray-600 leading-relaxed">{tool.outcome}</p>
            </div>
            {tool.costBenefit && (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-4">
                <p className="text-base font-semibold text-green-900 mb-2">Cost Benefit</p>
                <p className="text-base md:text-lg text-green-700 font-medium leading-relaxed">{tool.costBenefit}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Enhanced Workflow Comparison Component
function WorkflowComparison({ analysis }: { analysis: any }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="group relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-orange-500/10 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
        <div className="relative bg-white/80 backdrop-blur-sm border border-red-200/50 rounded-3xl p-8 hover:shadow-2xl transition-all duration-500">
          <h4 className="text-xl md:text-2xl font-bold text-red-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-red-500 rounded-2xl flex items-center justify-center">
              <Timer className="w-5 h-5 text-white" />
            </div>
            Before Automation
          </h4>
          <div className="space-y-6">
            <div>
              <p className="text-base font-semibold text-red-800 mb-3">Process Description</p>
              <p className="text-base md:text-lg text-red-700 leading-relaxed">{analysis.currentWorkflow.description}</p>
            </div>
            <div>
              <p className="text-base font-semibold text-red-800 mb-3">Time Spent</p>
              <p className="text-lg md:text-xl text-red-700 font-mono">{analysis.currentWorkflow.timeSpent}</p>
            </div>
            <div>
              <p className="text-base font-semibold text-red-800 mb-3">Pain Points</p>
              <ul className="space-y-3">
                {analysis.currentWorkflow.painPoints.map((point: string, index: number) => (
                  <li key={index} className="text-base md:text-lg text-red-700 flex items-start gap-3">
                    <span className="text-red-500 mt-1 text-lg">•</span>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      <div className="group relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
        <div className="relative bg-white/80 backdrop-blur-sm border border-green-200/50 rounded-3xl p-8 hover:shadow-2xl transition-all duration-500">
          <h4 className="text-xl md:text-2xl font-bold text-green-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500 rounded-2xl flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            After Automation
          </h4>
          <div className="space-y-6">
            <div>
              <p className="text-base font-semibold text-green-800 mb-3">Process Description</p>
              <p className="text-base md:text-lg text-green-700 leading-relaxed">{analysis.automatedWorkflow.description}</p>
            </div>
            <div>
              <p className="text-base font-semibold text-green-800 mb-3">Time Spent</p>
              <p className="text-lg md:text-xl text-green-700 font-mono">{analysis.automatedWorkflow.timeSpent}</p>
            </div>
            <div>
              <p className="text-base font-semibold text-green-800 mb-3">Improvements</p>
              <ul className="space-y-3">
                {analysis.automatedWorkflow.improvements.map((improvement: string, index: number) => (
                  <li key={index} className="text-base md:text-lg text-green-700 flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 mt-1 text-green-500 flex-shrink-0" />
                    <span className="leading-relaxed">{improvement}</span>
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

// Enhanced ROI Metrics Component
function ROIMetrics({ roiAnalysis }: { roiAnalysis: any }) {
  return (
    <div className="group relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-indigo-500/10 to-blue-500/10 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
      <div className="relative bg-white/80 backdrop-blur-sm border border-purple-200/50 rounded-3xl p-8 md:p-12 hover:shadow-2xl transition-all duration-500">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl md:text-4xl lg:text-5xl font-black bg-gradient-to-br from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4">
              {roiAnalysis.financialImpact.netBenefit}
            </div>
            <div className="text-base md:text-lg font-bold text-purple-900 mb-2">Net Benefit</div>
            <div className="text-sm md:text-base text-purple-700">Financial Impact</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl lg:text-5xl font-black bg-gradient-to-br from-indigo-600 to-blue-600 bg-clip-text text-transparent mb-4">
              {roiAnalysis.timeInvestment.setupTime}
            </div>
            <div className="text-base md:text-lg font-bold text-indigo-900 mb-2">Setup Time</div>
            <div className="text-sm md:text-base text-indigo-700">Initial Investment</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl lg:text-5xl font-black bg-gradient-to-br from-cyan-600 to-teal-600 bg-clip-text text-transparent mb-4">
              {roiAnalysis.financialImpact.timeSavings}
            </div>
            <div className="text-base md:text-lg font-bold text-cyan-900 mb-2">Time Savings</div>
            <div className="text-sm md:text-base text-cyan-700">Monthly Value</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl lg:text-5xl font-black bg-gradient-to-br from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">
              {roiAnalysis.timeInvestment.maintenanceTime}
            </div>
            <div className="text-base md:text-lg font-bold text-green-900 mb-2">Maintenance</div>
            <div className="text-sm md:text-base text-green-700">Weekly Oversight</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Enhanced Results Card Component
function ResultCard({ result }: { result: { metric: string; value: string; description?: string } }) {
  return (
    <div className="group relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-teal-500/10 to-blue-500/10 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
      <div className="relative bg-white/80 backdrop-blur-sm border border-cyan-200/50 rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2">
        <div className="text-center space-y-4">
          <div className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-br from-cyan-600 via-teal-600 to-blue-600 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-500">
            {result.value}
          </div>
          <div>
            <div className="text-lg md:text-xl font-bold text-gray-900 mb-2">
              {result.metric}
            </div>
            {result.description && (
              <div className="text-base md:text-lg text-gray-600 leading-relaxed">
                {result.description}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper function to estimate reading time
function estimateReadingTime(project: AutomationProject): string {
  const wordsPerMinute = 200;
  const totalWords = [
    project.description,
    project.concept || '',
    project.lessonsLearned || ''
  ].join(' ').split(' ').length;
  
  const minutes = Math.ceil(totalWords / wordsPerMinute);
  return `${minutes} min read`;
}

export default function AIAutomationDetailModal({ project, onClose }: AIAutomationDetailModalProps) {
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
    console.error('AIAutomationDetailModal: No project data provided');
    return null;
  }

  // Gallery images
  const allImages = [
    ...(project.thumbnail?.src ? [{ 
      src: project.thumbnail.src, 
      alt: project.thumbnail.alt, 
      caption: 'Project Overview' 
    }] : []),
    ...(project.screenshots || []),
    ...(project.workflowDiagrams || [])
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
        <div className="modal-header-static bg-gradient-to-r from-cyan-50 via-teal-50 to-blue-50 border-b border-cyan-200/50">
          <button
            onClick={onClose}
            className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white/80 backdrop-blur-sm border border-cyan-200/50 text-gray-700 hover:text-cyan-600 hover:bg-cyan-50 transition-all duration-200 shadow-sm hover:shadow-md"
            aria-label="Go back to portfolio"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </button>

          <div className="flex-1 text-center">
            <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-cyan-600 via-teal-600 to-blue-600 bg-clip-text text-transparent">
              {project.title}
            </h1>
            <p className="text-sm md:text-base text-gray-600 font-medium mt-1">
              AI & Automation
            </p>
          </div>

          <div className="w-24" />
        </div>

        {/* Scrollable Content */}
        <div className="modal-content scrollable-content touch-scroll bg-gradient-to-br from-white via-cyan-50/30 to-teal-50/30">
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
                <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm text-cyan-700 px-6 py-3 rounded-full border border-cyan-200/50 shadow-sm">
                  <Clock className="w-5 h-5" />
                  <span className="font-semibold text-lg">{estimateReadingTime(project)}</span>
                </div>
                <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm text-teal-700 px-6 py-3 rounded-full border border-teal-200/50 shadow-sm">
                  <Calendar className="w-5 h-5" />
                  <span className="font-semibold text-lg">{project.year}</span>
                </div>
                <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm text-blue-700 px-6 py-3 rounded-full border border-blue-200/50 shadow-sm">
                  <Bot className="w-5 h-5" />
                  <span className="font-semibold text-lg">{project.categoryTag}</span>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            {allImages.length > 0 && (
              <div className="space-y-8">
                <div className="relative group">
                  <div 
                    className="relative aspect-video rounded-3xl overflow-hidden bg-gradient-to-br from-cyan-100 to-teal-100 shadow-2xl border-2 border-white/50"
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
                        className="flex items-center justify-center w-8 h-8 md:w-12 md:h-12 rounded-full bg-white/80 backdrop-blur-sm border border-cyan-200/50 shadow-lg transition-all duration-200 hover:scale-110 hover:shadow-xl focus-ring disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
                      >
                        <ArrowLeft className="w-4 h-4 md:w-6 md:h-6 text-cyan-600" />
                      </button>
                      
                      <div className="px-3 py-1.5 md:px-5 md:py-2.5 bg-gradient-to-r from-cyan-50 to-teal-50 border border-cyan-200/50 rounded-full">
                        <span className="text-sm md:text-base font-bold text-cyan-600">
                          {currentImageIndex + 1} of {allImages.length}
                        </span>
                      </div>
                      
                      <button
                        onClick={nextImage}
                        disabled={currentImageIndex === allImages.length - 1}
                        className="flex items-center justify-center w-8 h-8 md:w-12 md:h-12 rounded-full bg-white/80 backdrop-blur-sm border border-cyan-200/50 shadow-lg transition-all duration-200 hover:scale-110 hover:shadow-xl focus-ring disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
                      >
                        <ArrowRight className="w-4 h-4 md:w-6 md:h-6 text-cyan-600" />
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
                subtitle="Automation concept and implementation approach"
              />
              <div className="prose prose-lg md:prose-xl max-w-none">
                <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>

            {/* Workflow Analysis */}
            <div className={`space-y-8 transition-all duration-600 delay-400 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
              <SectionHeader
                title="Workflow Analysis"
                icon={<Workflow />}
                subtitle="Before and after automation comparison"
              />
              <WorkflowComparison analysis={project.workflowAnalysis} />
            </div>

            {/* AI Integration */}
            <div className={`space-y-8 transition-all duration-600 delay-500 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
              <SectionHeader
                title="AI Tools & Integration"
                icon={<Bot />}
                subtitle="AI tools used and integration approach"
              />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {project.aiToolsUsed.map((tool, index) => (
                  <AIToolCard key={index} tool={tool} />
                ))}
              </div>
            </div>

            {/* ROI Analysis */}
            <div className={`space-y-8 transition-all duration-600 delay-600 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
              <SectionHeader
                title="ROI & Performance Analysis"
                icon={<DollarSign />}
                subtitle="Investment return and productivity metrics"
              />
              <ROIMetrics roiAnalysis={project.roiAnalysis} />
            </div>

            {/* Results & Impact */}
            {project.results && project.results.length > 0 && (
              <div className={`space-y-8 transition-all duration-600 delay-700 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                <SectionHeader
                  title="Results & Impact"
                  icon={<TrendingUp />}
                  subtitle="Project outcomes and measurable improvements"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {project.results.map((result, index) => (
                    <ResultCard key={index} result={result} />
                  ))}
                </div>
              </div>
            )}

            {/* Lessons Learned */}
            {project.lessonsLearned && (
              <div className={`space-y-8 transition-all duration-600 delay-800 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                <SectionHeader
                  title="Lessons Learned"
                  icon={<Sparkles />}
                  subtitle="Key insights and knowledge gained"
                />
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200/50 rounded-3xl p-8 md:p-12">
                  <p className="text-lg md:text-xl text-amber-900 leading-relaxed font-medium">
                    {project.lessonsLearned}
                  </p>
                </div>
              </div>
            )}

            {/* View Project */}
            <div className={`space-y-8 transition-all duration-600 delay-900 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
              <SectionHeader
                title="Resources & Documentation"
                icon={<ExternalLink />}
                subtitle="Additional resources and project links"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {project.documentation && (
                  <a
                    href={project.documentation}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 p-8 text-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
                  >
                    <div className="relative z-10">
                      <FileText className="w-8 h-8 mb-4" />
                      <h3 className="text-xl font-bold mb-2">Documentation</h3>
                      <p className="text-blue-100">View project docs</p>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </a>
                )}

                {project.githubRepo && (
                  <a
                    href={project.githubRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-700 to-gray-900 p-8 text-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
                  >
                    <div className="relative z-10">
                      <Github className="w-8 h-8 mb-4" />
                      <h3 className="text-xl font-bold mb-2">GitHub</h3>
                      <p className="text-gray-300">View source code</p>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </a>
                )}

                {project.liveTool && (
                  <a
                    href={project.liveTool}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-500 to-teal-600 p-8 text-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
                  >
                    <div className="relative z-10">
                      <ExternalLink className="w-8 h-8 mb-4" />
                      <h3 className="text-xl font-bold mb-2">Live Tool</h3>
                      <p className="text-cyan-100">Try the automation</p>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-600 to-teal-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </a>
                )}
              </div>
            </div>

            {/* Back to Portfolio CTA */}
            <div className={`transition-all duration-600 delay-1000 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-600 via-teal-600 to-blue-600 p-12 text-center text-white">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-700 via-teal-700 to-blue-700 opacity-0 hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10 space-y-6">
                  <h3 className="text-2xl md:text-3xl font-bold">
                    Interested in AI workflow automation?
                  </h3>
                  <p className="text-lg md:text-xl text-cyan-100 max-w-2xl mx-auto leading-relaxed">
                    I help designers and creative professionals implement AI-powered automation to increase productivity and focus on high-value creative work.
                  </p>
                  <button
                    onClick={onClose}
                    className="inline-flex items-center gap-3 bg-white text-cyan-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-cyan-50 hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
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