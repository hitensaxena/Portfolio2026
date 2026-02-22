/**
 * =========================================================================
 * AI LEARNING PLATFORM - UX CASE STUDY
 * =========================================================================
 * CareerNinja / Learntube Project
 */

import { UXCaseStudy } from '../portfolioTypes';

export const aiLearningPlatformCaseStudy: UXCaseStudy = {
  id: 'ai-learning-platform',
  client: 'Learntube (CareerNinja)',
  title: 'AI‑Powered Learning Platform',
  subtitle: 'Personalising YouTube‑sourced micro‑learning for 50 K+ users',
  year: 2024,
  status: 'completed',
  duration: '6 months',
  teamSize: 12,
  methodology: 'Design Thinking + Lean UX',
  
  overview:
    'Redesigned the core experience of an ML‑driven learning product that recommends bite‑sized lessons from YouTube content. Focus was on explainable AI, adaptive progress tracking, and a design system shared across web & mobile.',
  
  problem: [
    'Users struggled to trust opaque AI recommendations – only 38% clicked suggested lessons',
    'Fragmented UI patterns across six micro‑features caused 25% journey drop‑offs',
    'Mobile users (60% traffic) found progress tracking confusing and inconsistent',
    'Lack of accessibility considerations left colour‑blind users behind',
  ],

  userPersonas: [
    {
      id: 'working-professional',
      name: 'Priya Sharma',
      role: 'Working Professional',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b17c?w=150&h=150&fit=crop&crop=face',
      demographics: {
        age: '28-35',
        location: 'Bangalore, India',
        occupation: 'Software Developer',
        techSavviness: 'High'
      },
      goals: [
        'Learn new skills during commute and lunch breaks',
        'Get certified in emerging technologies for career growth',
        'Track learning progress to stay motivated'
      ],
      frustrations: [
        'Limited time for long-form courses',
        'Difficulty finding quality content relevant to Indian job market',
        'Losing track of learning progress across devices'
      ],
      motivations: [
        'Career advancement and salary increase',
        'Staying relevant in rapidly changing tech landscape',
        'Building portfolio of verified skills'
      ],
      behaviors: [
        'Learns primarily on mobile during commute',
        'Prefers bite-sized content (5-15 minutes)',
        'Values practical, project-based learning'
      ],
      quote: "I need learning that fits my schedule, not the other way around."
    },
    {
      id: 'college-student',
      name: 'Arjun Patel',
      role: 'College Student',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      demographics: {
        age: '18-22',
        location: 'Mumbai, India',
        occupation: 'Computer Science Student',
        techSavviness: 'High'
      },
      goals: [
        'Supplement college curriculum with practical skills',
        'Build impressive portfolio for job interviews',
        'Learn from industry experts and real-world projects'
      ],
      frustrations: [
        'Expensive premium courses beyond student budget',
        'Academic content disconnected from industry needs',
        'Difficulty validating learning with employers'
      ],
      motivations: [
        'Landing dream job at top tech companies',
        'Building side projects and startups',
        'Competing with peers in hackathons'
      ],
      behaviors: [
        'Studies in long sessions during weekends',
        'Prefers video content with code examples',
        'Active in online developer communities'
      ],
      quote: "I want to learn what actually matters in the real world, not just theory."
    },
    {
      id: 'career-switcher',
      name: 'Meera Reddy',
      role: 'Career Switcher',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      demographics: {
        age: '32-40',
        location: 'Hyderabad, India',
        occupation: 'Marketing Manager → UX Designer',
        techSavviness: 'Medium'
      },
      goals: [
        'Transition from marketing to UX design role',
        'Build credible portfolio with real projects',
        'Network with design professionals and mentors'
      ],
      frustrations: [
        'Overwhelming amount of conflicting advice online',
        'Imposter syndrome when learning technical skills',
        'Balancing learning with full-time job responsibilities'
      ],
      motivations: [
        'Finding more meaningful and creative work',
        'Better work-life balance in new field',
        'Higher earning potential in tech'
      ],
      behaviors: [
        'Studies early mornings before work',
        'Seeks structured learning paths with clear outcomes',
        'Values community support and mentorship'
      ],
      quote: "I need a clear roadmap to make this career change successful."
    }
  ],

  userJourney: [
    {
      stage: 'Discovery',
      touchpoints: ['Google search', 'Social media ads', 'Friend referral'],
      userActions: ['Searches for skill-based courses', 'Reads reviews', 'Compares platforms'],
      thoughts: ['Is this worth my time?', 'Will this actually help my career?'],
      emotions: 'neutral',
      painPoints: ['Too many options', 'Unclear value proposition'],
      opportunities: ['Clear skill outcomes', 'Social proof', 'Free trial']
    },
    {
      stage: 'Onboarding',
      touchpoints: ['Skill assessment', 'Goal setting', 'Learning path creation'],
      userActions: ['Takes skill test', 'Selects learning goals', 'Explores recommendations'],
      thoughts: ['This seems personalized', 'How accurate is this assessment?'],
      emotions: 'satisfied',
      painPoints: ['Long assessment process', 'Confusing AI explanations'],
      opportunities: ['Quick wins', 'Progress visualization', 'AI transparency']
    },
    {
      stage: 'Learning',
      touchpoints: ['Video lessons', 'Practice exercises', 'Progress tracking'],
      userActions: ['Watches videos', 'Takes notes', 'Completes assignments'],
      thoughts: ['Am I making progress?', 'Is this the right pace?'],
      emotions: 'frustrated',
      painPoints: ['Hard to track progress', 'Inconsistent quality', 'No feedback'],
      opportunities: ['Smart recommendations', 'Adaptive pacing', 'Peer interaction']
    },
    {
      stage: 'Completion',
      touchpoints: ['Certification', 'Portfolio projects', 'Job application'],
      userActions: ['Downloads certificate', 'Shares achievement', 'Applies knowledge'],
      thoughts: ['How do I prove this to employers?', 'What should I learn next?'],
      emotions: 'delighted',
      painPoints: ['Certificate credibility', 'Next steps unclear'],
      opportunities: ['Industry recognition', 'Career guidance', 'Advanced paths']
    }
  ],

  designProcess: [
    {
      phase: 'Research & Discovery',
      description: 'Understanding user needs, market landscape, and technical constraints',
      deliverables: ['User interviews', 'Competitive analysis', 'Technical feasibility study'],
      duration: '3 weeks',
      keyActivities: ['40 user interviews', 'Journey mapping', 'Stakeholder workshops']
    },
    {
      phase: 'Ideation & Concept',
      description: 'Generating solutions and defining design principles',
      deliverables: ['Design principles', 'Information architecture', 'User flows'],
      duration: '2 weeks',
      keyActivities: ['Design studio sessions', 'Card sorting', 'Concept validation']
    },
    {
      phase: 'Design & Prototyping',
      description: 'Creating wireframes, visual designs, and interactive prototypes',
      deliverables: ['Design system', 'High-fidelity mockups', 'Interactive prototypes'],
      duration: '8 weeks',
      keyActivities: ['Component design', 'Accessibility testing', 'Stakeholder reviews']
    },
    {
      phase: 'Testing & Iteration',
      description: 'Validating designs with users and iterating based on feedback',
      deliverables: ['Usability reports', 'Design updates', 'Final specifications'],
      duration: '4 weeks',
      keyActivities: ['Moderated testing', 'A/B experiments', 'Final refinements']
    }
  ],

  researchFindings: [
    {
      category: 'Trust & AI Explainability',
      insight: 'Users need to understand why content is recommended to trust AI suggestions',
      evidence: 'Only 38% clicked AI recommendations without explanation vs 67% with rationale',
      impact: 'High',
      actionTaken: 'Added "Why this?" tooltips and recommendation confidence scores'
    },
    {
      category: 'Mobile Experience',
      insight: 'Mobile users expect offline capability and thumb-friendly navigation',
      evidence: '60% of users accessed platform on mobile, 40% in low-connectivity areas',
      impact: 'High',
      actionTaken: 'Implemented offline video downloads and bottom navigation redesign'
    },
    {
      category: 'Progress Motivation',
      insight: 'Visual milestone tracking increases engagement more than generic streaks',
      evidence: 'Skill-specific progress increased 7-day retention by 23%',
      impact: 'Medium',
      actionTaken: 'Redesigned progress system with skill trees and achievement badges'
    }
  ],

  research: [
    'Interviewed 40 learners across 5 persona archetypes',
    'Shadowed 10 power‑users to map real study routines',
    'Analysed 4 competitor adaptive‑learning products',
    'Facilitated AI explainability workshop with ML & pedagogy teams',
  ],
  
  insights: [
    'Trust grows when learners understand *why* content is recommended',
    'Gamified progress boosts daily retention but must avoid cognitive overload',
    'Users equate \"mobile‑first\" with offline availability and thumb‑friendly controls',
    'Clear milestone visuals motivate completion more than generic streaks',
  ],
  
  goals: [
    'Increase recommendation click‑through to 55%',
    'Achieve WCAG 2.1 AA compliance',
    'Unify UI patterns inside a single design system',
    'Lift 7‑day retention by 20% for mobile learners',
  ],

  constraints: [
    'Legacy codebase limiting rapid UI changes',
    'Limited engineering resources for mobile app',
    'Need to maintain backward compatibility',
    'Strict 6-month timeline for market launch'
  ],

  designDecisions: [
    {
      decision: 'Bottom navigation for mobile instead of hamburger menu',
      rationale: 'Thumb-friendly access to core features increases engagement',
      alternatives: ['Hamburger menu', 'Top tabs', 'Floating action button'],
      impact: 'Improved mobile navigation completion by 34%',
      validation: 'A/B tested with 500 mobile users over 2 weeks'
    },
    {
      decision: 'AI recommendation confidence scores (1-5 stars)',
      rationale: 'Users trust recommendations more when they understand AI confidence',
      alternatives: ['No indicators', 'Percentage scores', 'Simple high/low labels'],
      impact: 'Increased recommendation click-through by 29%',
      validation: 'User interviews and clickthrough analytics'
    },
    {
      decision: 'Skill tree visualization for progress tracking',
      rationale: 'Gamified progression resonates with our target demographic',
      alternatives: ['Linear progress bars', 'Circular progress rings', 'List-based tracking'],
      impact: 'Boosted 7-day retention by 23% for mobile users',
      validation: 'Cohort analysis and user feedback surveys'
    }
  ],
  
  wireframes: [
    'Sketched 120+ screens exploring carousel vs list recommendation formats',
    'Mapped adaptive roadmap flow with milestone and certificate states',
    'Prototyped self‑explanatory tooltips for AI rationale',
    'Ran card‑sorting to refine information hierarchy',
  ],
  
  uiDesign: [
    'Developed vibrant yet accessible colour palette tested for 8 vision profiles',
    'Built 400+ component design system with auto‑layout & variants',
    'Introduced dynamic progress ring animation aligned to learning milestones',
    'Created iconography depicting skill levels & AI confidence score',
  ],

  uiGallery: [
    {
      id: 'skill-selection-wireframe',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382217/skill-selection_hljukw.png',
      alt: 'Skill Selection Wireframe',
      caption: 'Early wireframe exploring skill selection with AI recommendations',
      category: 'wireframe'
    },
    {
      id: 'skill-selection-final',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382217/skill-selection_hljukw.png',
      alt: 'Skill Selection Final Design',
      caption: 'Final skill selection interface with confidence indicators',
      category: 'final-ui',
      annotations: ['AI confidence stars', 'Category filters', 'Search functionality']
    },
    {
      id: 'mobile-navigation',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382217/skill-level_scdce4.png',
      alt: 'Mobile Navigation Pattern',
      caption: 'Thumb-friendly bottom navigation design',
      category: 'mobile',
      annotations: ['Bottom tab bar', 'Active state indicators', 'Accessibility labels']
    },
    {
      id: 'progress-tracking',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382218/learning-path_tndxsn.png',
      alt: 'Progress Tracking System',
      caption: 'Skill tree visualization with milestone tracking',
      category: 'final-ui',
      annotations: ['Skill nodes', 'Progress indicators', 'Achievement badges']
    },
    {
      id: 'ai-explanations',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382217/skill-analysis_tdvsmo.png',
      alt: 'AI Explanation Interface',
      caption: 'Transparent AI recommendations with explanatory tooltips',
      category: 'interaction',
      annotations: ['Why this? tooltips', 'Confidence scores', 'Alternative suggestions']
    },
    {
      id: 'content-player',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382210/content-player_rpnpuc.png',
      alt: 'Video Content Player',
      caption: 'Redesigned content player with smart recommendations',
      category: 'final-ui',
      annotations: ['Playback controls', 'Note-taking', 'Related content']
    }
  ],

  usabilityResults: [
    {
      taskName: 'Find and start a recommended Python course',
      successRate: '94%',
      averageTime: '2m 15s',
      errorRate: '6%',
      satisfactionScore: '4.3/5',
      keyFindings: [
        'AI explanations increased task confidence by 40%',
        'Most users ignored advanced filters in favor of recommendations',
        'Mobile users completed 15% faster than desktop users'
      ]
    },
    {
      taskName: 'Track learning progress and set next milestone',
      successRate: '87%',
      averageTime: '1m 45s',
      errorRate: '13%',
      satisfactionScore: '4.1/5',
      keyFindings: [
        'Skill tree visualization was intuitive for 85% of users',
        'Achievement badges motivated continued engagement',
        'Some confusion around prerequisite connections'
      ]
    },
    {
      taskName: 'Download course for offline viewing',
      successRate: '91%',
      averageTime: '45s',
      errorRate: '9%',
      satisfactionScore: '4.5/5',
      keyFindings: [
        'Download button placement was easily discoverable',
        'Users appreciated storage space indicators',
        'Offline sync status could be clearer'
      ]
    }
  ],
  
  testing: [
    'Five rounds of remote unmoderated tests (Maze) with 60 participants',
    'A/B tested trust banner copy v1 vs v3 – v3 improved CTR by +22%',
    'Manual screen‑reader audits using VoiceOver & TalkBack',
    'Instrumented analytics dashboards in Mixpanel for live cohorts',
  ],
  
  results: [
    { metric: 'Recommendation CTR', value: '+44%', description: '38% → 55% post‑launch' },
    { metric: '7‑Day Retention', value: '+23%', description: 'Mobile learner cohort' },
    { metric: 'Accessibility Score', value: '97/100', description: 'WCAG AA compliance' },
    { metric: 'NPS', value: '+11', description: 'Net Promoter Score increase' },
  ],

  businessImpact: [
    'Reduced customer acquisition cost by 28% through improved conversion',
    'Increased monthly active users by 34% within 3 months of launch',
    'Premium subscription conversion improved by 19%',
    'Support ticket volume decreased by 22% due to clearer UX'
  ],

  userImpact: [
    'Learning completion rates increased by 31% across all user segments',
    'User-reported confidence in skill acquisition improved by 45%',
    'Time to first meaningful learning outcome reduced from 3.2 to 2.1 hours',
    'Accessibility improvements benefited 12% of user base with disabilities'
  ],

  challenges: [
    'Balancing AI transparency with interface simplicity',
    'Managing stakeholder expectations around technical feasibility',
    'Ensuring design system adoption across multiple product teams',
    'Maintaining performance with rich visual progress animations'
  ],

  nextSteps: [
    'Implement personalized learning path recommendations',
    'Add social learning features and peer collaboration',
    'Expand offline capabilities for emerging market users',
    'Integrate with professional certification programs'
  ],
  
  role: [
    'Product design lead owning strategy to execution',
    'User research & synthesis',
    'Design system architecture',
    'High‑fidelity UI & micro‑interaction design',
    'Usability & A/B testing orchestration',
  ],
  
  tools: [
    'Figma',
    'Maze',
    'Mixpanel',
    'Principle',
    'Notion',
  ],
  
  learnings:
    'Explainability transforms AI scepticism into adoption. Pairing progressive disclosure with social proof (lesson ratings) significantly increased trust. Early engineering involvement de‑risked complex adaptive UI states.',
  
  thumbnail: {
    src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382232/Thumbnail_jrcpsm.png',
    alt: 'AI Learning Platform Interface',
    placeholder: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGM0Y1Ii8+Cjwvc3ZnPgo='
  },
  
  images: [
    { src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382217/skill-selection_hljukw.png', alt: 'Skill Selection Interface', caption: 'AI-powered skill selection with personalized recommendations' },
    { src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382217/skill-level_scdce4.png', alt: 'Skill Level Assessment', caption: 'Interactive skill level assessment for personalized learning paths' },
    { src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382216/skill-test_jdxt3i.png', alt: 'Skill Test Interface', caption: 'Adaptive skill testing with real-time feedback mechanisms' },
    { src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382217/skill-analysis_tdvsmo.png', alt: 'Skill Analysis Dashboard', caption: 'Comprehensive skill analysis with AI insights and progress tracking' },
    { src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382218/learning-path_tndxsn.png', alt: 'Personalized Learning Path', caption: 'AI-generated learning paths with milestone-based progression' },
    { src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382219/purchase-plan_h3gec3.png', alt: 'Purchase Plan Interface', caption: 'Transparent pricing with trust-building elements and clear value proposition' },
    { src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382210/content-player_rpnpuc.png', alt: 'Course Content Player', caption: 'Interactive content player with AI-powered recommendations and progress tracking' },
  ],
  
  externalLinks: {
    figma: 'https://www.figma.com/design/EzK7uVS684eWCnSpgbqk2B/Personalised-Course?node-id=1-6&t=dnxuaq9ZEiWKxoeq-1',
    prototype: 'https://ankle-robin-20715757.figma.site',
    caseStudyPDF: 'https://portfolio.com/case-studies/ai-learning-platform.pdf',
  },
};