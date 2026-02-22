// =========================================================================
// 🎯 PORTFOLIO DATA TYPES
// =========================================================================
// TypeScript interfaces for category-specific portfolio content

// User Persona Interface
export interface UserPersona {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  demographics: {
    age: string;
    location: string;
    occupation: string;
    techSavviness: 'Low' | 'Medium' | 'High';
  };
  goals: string[];
  frustrations: string[];
  motivations: string[];
  behaviors: string[];
  quote: string;
}

// User Journey Stage Interface
export interface JourneyStage {
  stage: string;
  touchpoints: string[];
  userActions: string[];
  thoughts: string[];
  emotions: 'frustrated' | 'neutral' | 'satisfied' | 'delighted';
  painPoints: string[];
  opportunities: string[];
}

// Design Process Phase Interface
export interface DesignPhase {
  phase: string;
  description: string;
  deliverables: string[];
  duration: string;
  keyActivities: string[];
}

// Research Finding Interface
export interface ResearchFinding {
  category: string;
  insight: string;
  evidence: string;
  impact: 'High' | 'Medium' | 'Low';
  actionTaken: string;
}

// UI Screenshot for Gallery
export interface UIScreenshot {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'wireframe' | 'prototype' | 'final-ui' | 'mobile' | 'desktop' | 'interaction';
  annotations?: string[];
}

// Usability Test Result
export interface UsabilityTestResult {
  taskName: string;
  successRate: string;
  averageTime: string;
  errorRate: string;
  satisfactionScore: string;
  keyFindings: string[];
}

// Design Decision
export interface DesignDecision {
  decision: string;
  rationale: string;
  alternatives: string[];
  impact: string;
  validation: string;
}

// AI Tool Usage for Frontend Projects
export interface AIToolUsage {
  tool: string;
  purpose: string;
  workflow: string;
  outcome: string;
  efficiency?: string;
}

// Design-to-Code Process
export interface DesignToCodeProcess {
  designSource: string; // Figma, Sketch, XD, hand-drawn, etc.
  designSystemUsed?: string;
  componentApproach: string;
  codeGenerationTools?: string[];
  iterationCycles: number;
  designFidelity: 'Low' | 'Medium' | 'High' | 'Pixel-Perfect';
  collaboration?: string;
}

// UX/UI Design Focus Areas for Frontend Projects
export interface UXUIFocus {
  userResearch?: string[];
  designPrinciples: string[];
  accessibilityFeatures: string[];
  userTestingApproach?: string;
  designValidation?: string[];
  userFeedbackIncorporated?: string[];
}

// Visual Design System Details
export interface VisualDesignSystem {
  colorPalette: {
    primary: string;
    secondary?: string;
    approach: string;
  };
  typography: {
    primary: string;
    system: string;
    approach: string;
  };
  spacing: string;
  breakpoints?: string[];
  designTokens?: boolean;
  componentLibrary?: string;
}

// Frontend Development Metrics
export interface FrontendMetrics {
  buildTime?: string;
  bundleSize?: string;
  codeQuality?: {
    linesOfCode?: string;
    componentReusability?: string;
    maintainabilityScore?: string;
  };
  lighthouse?: {
    performance: number;
    accessibility: number;
    bestPractices: number;
    seo: number;
  };
  webVitals?: {
    metric: string;
    value: string;
    description: string;
  }[];
}

// Creative Design Process for Design Projects
export interface CreativeDesignProcess {
  briefAndObjectives: string;
  ideationApproach: string;
  conceptDevelopment: string;
  iterationCycles: number;
  feedbackIntegration: string;
  finalExecution: string;
}

// Creative Brief and Objectives
export interface CreativeBrief {
  clientType: 'startup' | 'enterprise' | 'agency' | 'personal' | 'freelance' | 'non-profit';
  projectGoals: string[];
  targetAudience: string;
  brandPersonality?: string[];
  competitors?: string[];
  constraints?: string[];
  successMetrics?: string[];
}

// Visual Design Elements for Creative Projects
export interface CreativeVisualElements {
  colorPalette: {
    primary: string;
    secondary?: string;
    accent?: string;
    approach: string;
    inspiration?: string;
  };
  typography: {
    primaryFont: string;
    secondaryFont?: string;
    approach: string;
    reasoning?: string;
  };
  visualStyle: {
    mood: string;
    aestheticDirection: string;
    influences?: string[];
  };
  layouts?: {
    approach: string;
    gridSystem?: string;
    compositionalRules?: string[];
  };
}

// Creative Inspiration and Research
export interface CreativeInspiration {
  moodBoard?: string[];
  styleReferences: string[];
  culturalInfluences?: string[];
  trendResearch?: string[];
  competitiveAnalysis?: string[];
}

// Design Iterations and Feedback
export interface DesignIteration {
  version: string;
  changes: string[];
  reasoning: string;
  stakeholderFeedback?: string;
  clientApproval?: 'approved' | 'revision-requested' | 'pending';
}

// Creative Output and Deliverables
export interface CreativeDeliverables {
  primaryAssets: string[];
  additionalFormats?: string[];
  brandGuidelines?: boolean;
  mockupsAndApplications?: string[];
  sourceFiles?: string[];
  usageGuidelines?: string[];
}

// Workflow Automation Interfaces for AI & Automation Projects

// Workflow Analysis for Automation Projects
export interface WorkflowAnalysis {
  currentWorkflow: {
    description: string;
    steps: string[];
    timeSpent: string;
    painPoints: string[];
    manualTasks: string[];
  };
  automatedWorkflow: {
    description: string;
    steps: string[];
    timeSpent: string;
    improvements: string[];
    automatedTasks: string[];
  };
  efficiencyGains: {
    timeSaving: string;
    accuracyImprovement?: string;
    scalabilityBenefit?: string;
    costReduction?: string;
  };
}

// AI Integration Details for Automation Projects
export interface AIIntegration {
  aiTools: {
    tool: string;
    purpose: string;
    integration: string;
    learningCurve: 'Low' | 'Medium' | 'High';
    costBenefit: string;
  }[];
  automationLevel: 'Partial' | 'High' | 'Full';
  humanOversight: {
    required: boolean;
    touchpoints: string[];
    decisionPoints: string[];
  };
  qualityControl: {
    measures: string[];
    validation: string[];
    fallbackProcedures: string[];
  };
}

// Design Workflow Impact for Automation Projects
export interface DesignWorkflowImpact {
  designProcessChanges: string[];
  collaborationImprovements: string[];
  creativityEnhancement: string[];
  clientCommunicationBenefits: string[];
  deliverySpeedUp: string[];
}

// Automation Implementation for Design Projects
export interface AutomationImplementation {
  setupProcess: {
    initialConfiguration: string;
    integrationSteps: string[];
    testingPhase: string;
    rolloutStrategy: string;
  };
  technicalRequirements: {
    tools: string[];
    subscriptions: string[];
    hardwareNeeds?: string[];
    skillsRequired: string[];
  };
  maintenanceNeeds: {
    frequency: string;
    tasks: string[];
    monitoringRequired: string[];
    updateSchedule: string;
  };
}

// ROI Analysis for Automation Projects
export interface AutomationROI {
  timeInvestment: {
    setupTime: string;
    learningTime: string;
    maintenanceTime: string;
  };
  financialImpact: {
    toolCosts: string;
    timeSavings: string;
    opportunityCost: string;
    netBenefit: string;
  };
  productivityMetrics: {
    metric: string;
    beforeValue: string;
    afterValue: string;
    improvement: string;
  }[];
  qualitativebenefits: string[];
}

// Code Experiment Interfaces for Experiments Projects

// Experimental Concept and Hypothesis
export interface ExperimentalConcept {
  hypothesis: string;
  conceptualFramework: string;
  inspiration: string[];
  experimentGoals: string[];
  expectedOutcomes?: string[];
  philosophicalContext?: string;
}

// Technical Implementation Details for Experiments
export interface TechnicalImplementation {
  primaryTechnology: string;
  codeApproach: string;
  architecturalDecisions: string[];
  performanceConsiderations: string[];
  browserCompatibility?: string[];
  optimizationTechniques?: string[];
}

// Creative Coding Techniques
export interface CreativeCodingTechniques {
  codingPatterns: string[];
  algorithmicApproaches: string[];
  visualTechniques: string[];
  interactionMethods: string[];
  generativeElements?: string[];
  mathematicalConcepts?: string[];
}

// Experiment Learning Outcomes
export interface ExperimentLearningOutcomes {
  technicalLearnings: string[];
  designInsights: string[];
  unexpectedDiscoveries: string[];
  limitationsFound: string[];
  futureExploration: string[];
  skillsDeveloped: string[];
}

// Interactive Features for Experiments
export interface InteractiveFeatures {
  userInteractions: string[];
  responsiveElements: string[];
  animationTriggers: string[];
  feedbackMechanisms: string[];
  customizationOptions?: string[];
  accessibilityFeatures?: string[];
}

// Code Quality and Documentation
export interface CodeQualityMetrics {
  codeComplexity: 'Low' | 'Medium' | 'High';
  performanceMetrics?: {
    frameRate?: string;
    loadTime?: string;
    memoryUsage?: string;
    bundleSize?: string;
  };
  browserTesting?: string[];
  documentationQuality: 'Basic' | 'Comprehensive' | 'Extensive';
  codeReusability: 'Low' | 'Medium' | 'High';
}

// Visual and Aesthetic Elements
export interface VisualExperimentElements {
  visualStyle: {
    aestheticDirection: string;
    colorTheory: string;
    compositionPrinciples: string[];
    visualHierarchy: string;
  };
  motionDesign?: {
    animationPrinciples: string[];
    timingFunctions: string[];
    easingCurves: string[];
    choreography: string;
  };
  typographyExploration?: {
    fontChoices: string[];
    typographicTreatment: string;
    readabilityConsiderations: string[];
  };
}

// 1. Enhanced UX/UI Case Study
export interface UXCaseStudy {
  id: string;
  client: string;
  title: string;
  subtitle: string;
  year: number;
  status: 'completed' | 'in-progress' | 'concept';
  
  // Core Case Study Content
  overview: string;
  problem: string[];
  research: string[];
  insights: string[];
  goals: string[];
  
  // Enhanced UX Content
  userPersonas?: UserPersona[];
  userJourney?: JourneyStage[];
  designProcess?: DesignPhase[];
  researchFindings?: ResearchFinding[];
  usabilityResults?: UsabilityTestResult[];
  designDecisions?: DesignDecision[];
  
  // Design Assets
  wireframes?: string[];
  uiDesign: string[];
  uiGallery?: UIScreenshot[]; // New dedicated UI screenshots gallery
  testing: string[];
  
  // Results & Impact
  results: { metric: string; value: string; description?: string }[];
  businessImpact?: string[];
  userImpact?: string[];
  
  // Project Details
  role: string[];
  tools: string[];
  teamSize?: number;
  duration?: string;
  methodology?: string;
  constraints?: string[];
  
  // Learnings & Reflection
  learnings: string;
  challenges?: string[];
  nextSteps?: string[];
  
  // Visual Assets
  thumbnail: { src: string; alt: string; placeholder?: string };
  images: { src: string; alt: string; caption?: string }[];
  
  // External Resources
  externalLinks?: {
    live?: string;
    figma?: string;
    prototype?: string;
    caseStudyPDF?: string;
    blog?: string;
    presentation?: string;
  };
}

// 2. Enhanced Frontend Development Project - Designer-focused with AI assistance
export interface FrontendProject {
  id: string;
  categoryTag: string;
  title: string;
  subtitle: string;
  year: number;
  status: 'completed' | 'in-progress' | 'concept';
  
  // Project Overview
  description: string;
  concept?: string; // High-level concept and inspiration
  
  // Design-First Approach
  designToCodeProcess: DesignToCodeProcess;
  uxuiFocus: UXUIFocus;
  visualDesignSystem: VisualDesignSystem;
  
  // AI Assistance & Tools
  aiToolsUsed: AIToolUsage[];
  designTools: string[];
  developmentTools: string[];
  
  // Features & Functionality
  features: string[];
  userFlows?: string[];
  keyInteractions?: string[];
  
  // Technical Implementation
  techStack: string[];
  architectureDecisions?: string[];
  
  // Challenges & Solutions
  designChallenges: string[];
  technicalChallenges: string[];
  solutions: string[];
  
  // Performance & Quality
  metrics?: FrontendMetrics;
  responsiveDesign: {
    approach: string;
    breakpoints: string[];
    mobileStrategy: string;
  };
  
  // Accessibility & Usability
  accessibilityFeatures: string[];
  usabilityTesting?: string[];
  
  // Testing Strategy
  testingApproach?: string[];
  qualityAssurance?: string[];
  
  // Project Details
  role: string[];
  timeline?: string;
  teamCollaboration?: string;
  
  // Results & Impact
  results?: { metric: string; value: string; description?: string }[];
  userFeedback?: string[];
  lessonsLearned: string;
  
  // Future Enhancements
  roadmap?: string[];
  nextIterations?: string[];
  
  // Visual Assets
  thumbnail: { src: string; alt: string; placeholder?: string };
  screenshots: { src: string; alt: string; caption?: string }[];
  
  // External Links
  liveDemo?: string;
  githubRepo?: string;
  figmaFile?: string;
  prototypeLink?: string;
  designDocumentation?: string;
}

// 3. Enhanced Creative Design Project - Designer-focused with comprehensive creative process
export interface CreativeDesignPost {
  id: string;
  categoryTag: string;
  title: string;
  subtitle: string;
  year: number;
  status: 'completed' | 'in-progress' | 'concept';
  
  // Project Overview
  description: string;
  concept?: string; // Creative concept and artistic vision
  
  // Creative Brief and Strategy
  creativeBrief: CreativeBrief;
  creativeStrategy?: string;
  
  // Design Process
  designProcess: CreativeDesignProcess;
  inspiration?: CreativeInspiration;
  
  // Visual Design Elements
  visualElements: CreativeVisualElements;
  
  // Design Development
  designIterations?: DesignIteration[];
  designChallenges?: string[];
  creativeSolutions?: string[];
  
  // Tools and Techniques
  designTools: string[];
  techniques?: string[];
  specialMethods?: string[];
  
  // Creative Output
  deliverables: CreativeDeliverables;
  applications?: string[]; // How the design was applied/used
  
  // Project Context
  role: string[];
  timeline?: string;
  teamCollaboration?: string;
  clientCollaboration?: string;
  
  // Creative Impact
  results?: { metric: string; value: string; description?: string }[];
  creativeImpact?: string[];
  clientFeedback?: string[];
  recognition?: string[]; // Awards, features, etc.
  
  // Learnings and Reflection
  lessonsLearned?: string;
  challenges?: string[];
  creativeGrowth?: string[];
  
  // Future Applications
  potentialUses?: string[];
  variations?: string[];
  
  // Visual Assets
  thumbnail: { src: string; alt: string; placeholder?: string };
  images: { src: string; alt: string; caption?: string }[];
  processImages?: { src: string; alt: string; caption?: string; stage: string }[];
  
  // External Links
  externalLink: {
    label: string;
    url: string;
  };
  additionalLinks?: {
    dribbble?: string;
    behance?: string;
    vimeo?: string;
    youtube?: string;
    instagram?: string;
    pinterest?: string;
    portfolio?: string;
  };
  
  // Legacy fields for backward compatibility
  toolsUsed?: string[]; // Deprecated: use designTools instead
  designNotes?: string; // Deprecated: use concept instead
}

// 4. Enhanced AI & Automation Project - Designer-focused workflow automation
export interface AutomationProject {
  id: string;
  categoryTag: string;
  title: string;
  subtitle: string;
  year: number;
  status: 'completed' | 'in-progress' | 'concept';
  
  // Project Overview
  description: string;
  concept?: string; // High-level automation concept and vision
  
  // Workflow Analysis
  workflowAnalysis: WorkflowAnalysis;
  
  // AI Integration
  aiIntegration: AIIntegration;
  
  // Design Process Impact
  designWorkflowImpact: DesignWorkflowImpact;
  
  // Implementation Details
  automationImplementation: AutomationImplementation;
  
  // Tools and Technologies
  toolsAndPlatforms: string[];
  aiToolsUsed: {
    tool: string;
    purpose: string;
    workflow: string;
    outcome: string;
    costBenefit?: string;
  }[];
  
  // Project Challenges and Solutions
  challenges: string[];
  solutions: string[];
  lessonsLearned: string;
  
  // ROI and Impact Analysis
  roiAnalysis: AutomationROI;
  
  // Project Context
  role: string[];
  timeline?: string;
  teamCollaboration?: string;
  clientImpact?: string[];
  
  // Results and Metrics
  results: { metric: string; value: string; description?: string }[];
  businessImpact?: string[];
  personalProductivityGains?: string[];
  
  // Future Development
  roadmap?: string[];
  scalabilityPotential?: string[];
  
  // Visual Assets
  thumbnail: { src: string; alt: string; placeholder?: string };
  screenshots?: { src: string; alt: string; caption?: string }[];
  workflowDiagrams?: { src: string; alt: string; caption?: string; type: 'before' | 'after' | 'process' }[];
  
  // External Resources
  liveTool?: string;
  githubRepo?: string;
  documentation?: string;
  notionTemplate?: string;
  tutorialVideo?: string;
  
  // Legacy fields for backward compatibility
  problemsSolved?: string[]; // Deprecated: use workflowAnalysis.currentWorkflow.painPoints
  strategy?: string[]; // Deprecated: use solutions
  humanInLoopNotes?: string; // Deprecated: use aiIntegration.humanOversight
  techStack?: string[]; // Deprecated: use toolsAndPlatforms
  features?: string[]; // Deprecated: use automationImplementation or designWorkflowImpact
}

// 5. Enhanced Code Experiment - Creative coding and UI/UX exploration
export interface Experiment {
  id: string;
  title: string;
  subtitle: string;
  year: number;
  status: 'completed' | 'in-progress' | 'concept';
  
  // Experiment Overview
  description: string;
  concept?: string; // High-level experimental concept and creative vision
  
  // Experimental Framework
  experimentalConcept: ExperimentalConcept;
  
  // Technical Implementation
  technicalImplementation: TechnicalImplementation;
  
  // Creative Coding Approach
  creativeCodingTechniques: CreativeCodingTechniques;
  
  // Interactive Elements
  interactiveFeatures: InteractiveFeatures;
  
  // Visual and Aesthetic Design
  visualElements: VisualExperimentElements;
  
  // Code Quality and Performance
  codeQuality: CodeQualityMetrics;
  
  // Learning and Discovery
  learningOutcomes: ExperimentLearningOutcomes;
  
  // Project Context
  role: string[];
  timeline?: string;
  developmentApproach?: string;
  
  // Technical Details
  technologies: string[];
  libraries?: string[];
  frameworks?: string[];
  developmentTools: string[];
  
  // Experiment Results
  outcomes?: string[];
  performanceMetrics?: string[];
  userFeedback?: string[];
  iterationNotes?: string[];
  
  // Creative Insights
  designLearnings?: string[];
  aestheticDiscoveries?: string[];
  interactionInsights?: string[];
  
  // Future Development
  potentialImprovements?: string[];
  scalabilityConsiderations?: string[];
  realWorldApplications?: string[];
  futureExperiments?: string[];
  
  // Visual Assets
  thumbnail: { src: string; alt: string; placeholder?: string };
  screenshots?: { src: string; alt: string; caption?: string }[];
  interactionDemos?: { src: string; alt: string; caption?: string; type: 'static' | 'animated' | 'interactive' }[];
  codeSnippets?: { language: string; code: string; description: string; fileName?: string }[];
  
  // External Resources and Demos
  codepenEmbedUrl?: string;
  liveDemoUrl?: string;
  githubRepo?: string;
  codepenUrl?: string;
  codesandboxUrl?: string;
  figmaPrototype?: string;
  
  // External Links Structure
  externalLink: {
    label: string;
    url: string;
  };
  additionalLinks?: {
    github?: string;
    codepen?: string;
    codesandbox?: string;
    figma?: string;
    liveDemo?: string;
    documentation?: string;
  };
  
  // Metadata and Classification
  tags?: string[];
  categories?: ('animation' | 'visualization' | 'interaction' | 'generative-art' | 'ui-exploration' | 'concept' | 'prototype')[];
  complexity: 'Simple' | 'Moderate' | 'Complex' | 'Advanced';
  experimentType: 'Technical' | 'Creative' | 'Conceptual' | 'Interactive' | 'Visual' | 'Performance';
  
  // Legacy fields for backward compatibility
  notes?: string; // Deprecated: use concept and learningOutcomes instead
}

// Unified Type
export type PortfolioEntry =
  | { type: 'ux-case-study'; data: UXCaseStudy }
  | { type: 'frontend-project'; data: FrontendProject }
  | { type: 'creative-design'; data: CreativeDesignPost }
  | { type: 'automation'; data: AutomationProject }
  | { type: 'experiment'; data: Experiment };

// Portfolio Category Configuration
export interface PortfolioCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  gradient: string;
  textColor: string;
  count: number;
}