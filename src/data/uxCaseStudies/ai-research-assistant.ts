/**
 * =========================================================================
 * AI RESEARCH ASSISTANT MVP - UX CASE STUDY
 * =========================================================================
 * Stealth-mode Startup Project
 */

import { UXCaseStudy } from '../portfolioTypes';

export const aiResearchAssistantCaseStudy: UXCaseStudy = {
  id: 'ai-research-assistant',
  client: 'Stealth‑mode Startup',
  title: 'AI Research Assistant MVP',
  subtitle: 'Cutting literature synthesis time by 60% for climate researchers',
  year: 2025,
  status: 'in-progress',
  duration: '5 months',
  teamSize: 3,
  methodology: 'Lean UX + Technical Prototyping',
  
  overview:
    'Ideated, designed, and prototyped a Gemini‑powered tool that ingests papers & web articles, generates structured insights, and visualises argument maps to accelerate climate change research.',
  
  problem: [
    'Researchers spent >4 hrs daily summarising and tagging new papers',
    'Existing reference managers lack deep semantic linking & visualisation',
    'Context switching between PubMed, Google Scholar, and notes hindered flow',
    'Manual synthesis led to duplicate work in multi‑disciplinary teams',
  ],

  userPersonas: [
    {
      id: 'climate-researcher',
      name: 'Dr. Elena Vasquez',
      role: 'Climate Research Scientist',
      avatar: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=150&h=150&fit=crop&crop=face',
      demographics: {
        age: '32-45',
        location: 'Global (Remote)',
        occupation: 'Senior Research Scientist',
        techSavviness: 'High'
      },
      goals: [
        'Synthesize research across multiple climate domains',
        'Identify knowledge gaps and research opportunities',
        'Collaborate effectively with interdisciplinary teams'
      ],
      frustrations: [
        'Information overload from multiple research streams',
        'Time-consuming manual literature review process',
        'Difficulty tracking connections between related studies'
      ],
      motivations: [
        'Contributing to climate change solutions',
        'Publishing high-impact research',
        'Building comprehensive understanding across domains'
      ],
      behaviors: [
        'Reads 20-30 papers per week across disciplines',
        'Maintains detailed notes and citation databases',
        'Collaborates with researchers globally'
      ],
      quote: "I need to connect insights across domains faster than manually reading everything."
    },
    {
      id: 'policy-analyst',
      name: 'David Kim',
      role: 'Environmental Policy Analyst',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      demographics: {
        age: '28-38',
        location: 'Washington DC, USA',
        occupation: 'Government Policy Analyst',
        techSavviness: 'Medium'
      },
      goals: [
        'Stay current with latest research for policy recommendations',
        'Find evidence-based support for policy positions',
        'Understand complex research in accessible language'
      ],
      frustrations: [
        'Academic papers too technical for policy context',
        'Difficulty finding relevant research quickly',
        'Need to verify claims with credible sources'
      ],
      motivations: [
        'Creating effective environmental policies',
        'Translating research into actionable insights',
        'Building evidence-based policy arguments'
      ],
      behaviors: [
        'Skims abstracts and conclusions primarily',
        'Needs quick access to key findings',
        'Values clear, concise summaries'
      ],
      quote: "I need research insights in policy-relevant language, backed by credible sources."
    }
  ],

  userJourney: [
    {
      stage: 'Research Planning',
      touchpoints: ['Research databases', 'Grant proposals', 'Literature gaps'],
      userActions: ['Defines research questions', 'Searches for relevant papers', 'Sets up alerts'],
      thoughts: ['What\'s the current state of knowledge?', 'Where are the gaps?'],
      emotions: 'frustrated',
      painPoints: ['Information scattered across platforms', 'Manual search processes'],
      opportunities: ['Unified search interface', 'AI-powered gap identification']
    },
    {
      stage: 'Literature Discovery',
      touchpoints: ['Academic databases', 'PDF repositories', 'Citation networks'],
      userActions: ['Downloads papers', 'Reviews abstracts', 'Follows citations'],
      thoughts: ['Is this relevant?', 'How does this connect to other work?'],
      emotions: 'neutral',
      painPoints: ['Time-consuming screening', 'Missing connections'],
      opportunities: ['Smart relevance scoring', 'Visual connection mapping']
    },
    {
      stage: 'Synthesis & Analysis',
      touchpoints: ['Note-taking apps', 'Reference managers', 'Analysis tools'],
      userActions: ['Extracts key insights', 'Identifies patterns', 'Creates summaries'],
      thoughts: ['What are the main themes?', 'How do findings relate?'],
      emotions: 'satisfied',
      painPoints: ['Manual synthesis', 'Context switching'],
      opportunities: ['AI-powered synthesis', 'Integrated workspace']
    },
    {
      stage: 'Collaboration & Output',
      touchpoints: ['Writing tools', 'Collaboration platforms', 'Publishing venues'],
      userActions: ['Shares insights', 'Writes papers', 'Presents findings'],
      thoughts: ['How to communicate this clearly?', 'Who else needs to see this?'],
      emotions: 'delighted',
      painPoints: ['Knowledge silos', 'Citation management'],
      opportunities: ['Collaborative features', 'Export capabilities']
    }
  ],

  designProcess: [
    {
      phase: 'User Research & Domain Analysis',
      description: 'Understanding research workflows and domain-specific needs',
      deliverables: ['Researcher interviews', 'Workflow analysis', 'Domain mapping'],
      duration: '2 weeks',
      keyActivities: ['8 researcher interviews', 'Workflow shadowing', 'Academic tool analysis']
    },
    {
      phase: 'Technical Feasibility & Prototyping',
      description: 'Exploring AI capabilities and technical constraints',
      deliverables: ['AI capability assessment', 'Technical prototypes', 'Performance benchmarks'],
      duration: '3 weeks',
      keyActivities: ['LLM testing', 'Database design', 'Performance optimization']
    },
    {
      phase: 'Interface Design & Information Architecture',
      description: 'Designing research-focused interface patterns',
      deliverables: ['Information architecture', 'Interface components', 'Interaction patterns'],
      duration: '4 weeks',
      keyActivities: ['Component design', 'Flow optimization', 'Accessibility testing']
    },
    {
      phase: 'User Testing & Iteration',
      description: 'Validating research workflows with target users',
      deliverables: ['Usability reports', 'Feature refinements', 'Launch preparation'],
      duration: '3 weeks',
      keyActivities: ['Researcher testing', 'Performance optimization', 'Documentation']
    }
  ],

  researchFindings: [
    {
      category: 'Research Workflow',
      insight: 'Researchers need seamless switching between overview and detail views',
      evidence: 'Users switched between summary and full paper 15+ times per session',
      impact: 'High',
      actionTaken: 'Implemented three-panel layout with synchronized navigation'
    },
    {
      category: 'AI Trust & Transparency',
      insight: 'Citation accuracy is critical for academic credibility',
      evidence: '92% of researchers required exact page numbers and quotes',
      impact: 'High',
      actionTaken: 'Added precise citation tracking with direct PDF links'
    },
    {
      category: 'Visualization & Understanding',
      insight: 'Visual concept maps help identify research patterns and gaps',
      evidence: 'Concept graphs increased insight discovery by 67%',
      impact: 'Medium',
      actionTaken: 'Developed interactive concept network visualization'
    }
  ],
  
  research: [
    'One‑week diary study with 8 environmental scientists',
    'Jobs‑to‑be‑Done interviews with 6 policy analysts',
    'Tech feasibility workshop on Gemini 1.5 Pro & vector databases',
    'Market scan of 10 AI note‑taking competitors',
  ],
  
  insights: [
    'Graph visualisation of concepts enhances recall and collaboration',
    'Explainable citations are critical for academic trust',
    'Automated tag suggestions must be editable in‑line to fit varied taxonomies',
    'Offline PDF ingestion vital for field researchers with patchy internet',
  ],
  
  goals: [
    'Reduce synthesis time by ≥50%',
    'Achieve SUS score ≥80 in closed beta',
    'Support team workspaces with comment threads',
    'Enable export to popular citation formats (BibTeX, CSL‑JSON)',
  ],

  constraints: [
    'Academic PDF copyright restrictions for automated processing',
    'Large language model API costs for extensive document analysis',
    'Offline functionality requirements for field researchers',
    'Integration with existing reference management workflows'
  ],

  designDecisions: [
    {
      decision: 'Three-panel layout (document, outline, concept graph)',
      rationale: 'Enables rapid context switching without losing document position',
      alternatives: ['Tabbed interface', 'Single-panel focus', 'Modal overlays'],
      impact: 'Reduced task completion time by 35%',
      validation: 'Task-based usability testing with 12 researchers'
    },
    {
      decision: 'Inline citation editing with AI suggestions',
      rationale: 'Maintains researcher control while providing AI assistance',
      alternatives: ['Fully automated citations', 'Manual citation only', 'Batch editing'],
      impact: 'Improved citation accuracy satisfaction to 94%',
      validation: 'Citation accuracy testing and user feedback'
    }
  ],
  
  wireframes: [
    'Whiteboard flows mapping ingest → synthesize → visualise',
    'Low‑fi sidebar concepts for citation & tag editing',
    'Graph‑based home dashboard widgets',
    'Onboarding wizard showcasing AI capabilities and privacy',
  ],
  
  uiDesign: [
    'Neutral science‑oriented palette with accent for keyword highlights',
    'Three‑panel layout (document, outline, concept‑graph)',
    'Keyboard‑centric command palette inspired by Superhuman',
    'SVG icon set representing climate domains',
  ],

  uiGallery: [
    // Main Image Gallery - Primary Features
    {
      id: 'instant-comprehension',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575232/First-Instant_Comprehension_iejjtj.png',
      alt: 'Instant Comprehension Feature',
      caption: 'AI-powered instant document comprehension and key insights extraction',
      category: 'key-features',
      annotations: ['AI Analysis', 'Key Insights', 'Document Processing']
    },
    {
      id: 'interactive-qna',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575235/Second_-_Interactive_QnA_vwydjx.png',
      alt: 'Interactive Q&A Interface',
      caption: 'Natural language questioning system for research documents',
      category: 'key-features',
      annotations: ['Q&A Interface', 'Natural Language', 'Research Queries']
    },
    {
      id: 'effortless-comparison',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575239/Third_-_Effortless_Comparison_hahjox.png',
      alt: 'Effortless Document Comparison',
      caption: 'Side-by-side comparison of research papers with AI-highlighted differences',
      category: 'key-features',
      annotations: ['Document Comparison', 'AI Highlighting', 'Research Analysis']
    },
    {
      id: 'methodology-blueprint',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575236/Fourth_-_Methodology_Blueprint_hgwpoj.png',
      alt: 'Methodology Blueprint Visualization',
      caption: 'Visual methodology extraction and research framework mapping',
      category: 'key-features',
      annotations: ['Methodology Mapping', 'Research Framework', 'Visual Analysis']
    },

    // Wireframes Section
    {
      id: 'wireframe-landing',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575258/First-_Landing_Home_Page_h1bbx7.png',
      alt: 'Landing Page Wireframe',
      caption: 'Initial wireframe concept for the landing page structure',
      category: 'wireframes',
      annotations: ['Landing Layout', 'User Flow', 'Navigation Structure']
    },
    {
      id: 'wireframe-upload',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575263/Second-Upload_Add-Sources_Flow_wdmbro.png',
      alt: 'Upload/Add Data Sources Wireframe',
      caption: 'Document upload and data source integration workflow',
      category: 'wireframes',
      annotations: ['Upload Flow', 'Data Sources', 'Integration Points']
    },
    {
      id: 'wireframe-dashboard',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575265/Third_-_Dashboard_Project_List_View_xckgdy.png',
      alt: 'Dashboard Project List Wireframe',
      caption: 'Project organization and dashboard layout concepts',
      category: 'wireframes',
      annotations: ['Project Layout', 'Dashboard Design', 'List Organization']
    },
    {
      id: 'wireframe-document-view',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575261/Fourth-Document_View_AITools_Panel_asfa6p.png',
      alt: 'Document View + AI Tools Panel Wireframe',
      caption: 'Document reader with integrated AI analysis tools',
      category: 'wireframes',
      annotations: ['Document Reader', 'AI Tools Panel', 'Integrated Experience']
    },
    {
      id: 'wireframe-comparison',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575259/Fourth-Comparsion_Interface_ym00bt.png',
      alt: 'Comparison Interface Wireframe',
      caption: 'Multi-document comparison and analysis interface',
      category: 'wireframes',
      annotations: ['Comparison Layout', 'Multi-document', 'Analysis Interface']
    },

    // Landing Page Designs
    {
      id: 'landing-light',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575160/Landing_Page_Light_Mode_sqojfm.png',
      alt: 'Landing Page Light Mode',
      caption: 'Clean, professional landing page design in light theme',
      category: 'landing-page',
      annotations: ['Light Theme', 'Professional Design', 'User Onboarding']
    },
    {
      id: 'landing-dark',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575159/Landing_Page_Dark_Mode_ysjrtp.png',
      alt: 'Landing Page Dark Mode',
      caption: 'Eye-friendly dark mode version optimized for researchers',
      category: 'landing-page',
      annotations: ['Dark Theme', 'Eye-friendly', 'Research Optimized']
    },
    {
      id: 'login-light',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575163/Login_Light_Mode_rpcsdg.png',
      alt: 'Login Interface Light Mode',
      caption: 'Streamlined authentication interface with academic focus',
      category: 'landing-page',
      annotations: ['Authentication', 'Academic Focus', 'Streamlined Design']
    },
    {
      id: 'login-dark',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575161/Login_Dark_Mode_iqah4z.png',
      alt: 'Login Interface Dark Mode',
      caption: 'Dark theme login interface for extended research sessions',
      category: 'landing-page',
      annotations: ['Dark Login', 'Extended Sessions', 'Research Focus']
    },
    {
      id: 'signup-light',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575157/Create_Account_Light_Mode_mranfe.png',
      alt: 'Create Account Light Mode',
      caption: 'User registration flow designed for academic researchers',
      category: 'landing-page',
      annotations: ['Registration Flow', 'Academic Users', 'Account Creation']
    },
    {
      id: 'signup-dark',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575156/Create_Account_Dark_Mode_lkmyvd.png',
      alt: 'Create Account Dark Mode',
      caption: 'Dark theme registration interface with accessibility focus',
      category: 'landing-page',
      annotations: ['Dark Registration', 'Accessibility', 'User Onboarding']
    },

    // Add Sources Flow
    {
      id: 'choose-source',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751574737/Choose_Source_hou7j1.png',
      alt: 'Choose Data Source Interface',
      caption: 'Multiple data source selection with clear categorization',
      category: 'add-sources',
      annotations: ['Source Selection', 'Categorization', 'Multiple Options']
    },
    {
      id: 'provide-website',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751574738/Provide_Website_f6jv1b.png',
      alt: 'Website URL Input Interface',
      caption: 'Web source integration with validation and preview',
      category: 'add-sources',
      annotations: ['URL Input', 'Validation', 'Preview System']
    },

    // Dashboard Designs
    {
      id: 'dashboard-ftue',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751574759/First_Time_User_Experience_i8xxat.png',
      alt: 'First Time User Experience',
      caption: 'Onboarding dashboard with guidance for new researchers',
      category: 'dashboard',
      annotations: ['FTUE Design', 'User Guidance', 'Onboarding Flow']
    },
    {
      id: 'dashboard-populated',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751574757/Dashboard_ubsdwc.png',
      alt: 'Populated Dashboard View',
      caption: 'Active dashboard with research projects and AI insights',
      category: 'dashboard',
      annotations: ['Active Dashboard', 'Research Projects', 'AI Insights']
    },

    // Feature Detail Cards
    {
      id: 'feature-summarise',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575139/Summarise_hslftx.png',
      alt: 'Summarise Feature Card',
      caption: 'AI-powered document summarization feature showcase',
      category: 'feature-cards',
      annotations: ['Summarization', 'AI Feature', 'Document Processing']
    },
    {
      id: 'feature-paperscout',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575138/PaperScout_iydqa0.png',
      alt: 'PaperScout Feature Card',
      caption: 'Intelligent paper discovery and recommendation system',
      category: 'feature-cards',
      annotations: ['Paper Discovery', 'Recommendations', 'Intelligence System']
    },
    {
      id: 'feature-infospotter',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575137/InfoSpotter_nwybww.png',
      alt: 'InfoSpotter Feature Card',
      caption: 'Key information extraction and highlighting tool',
      category: 'feature-cards',
      annotations: ['Information Extraction', 'Highlighting', 'Key Insights']
    },
    {
      id: 'feature-asklens',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575137/AskLens_mhxoyp.png',
      alt: 'AskLens Feature Card',
      caption: 'Interactive questioning system for document analysis',
      category: 'feature-cards',
      annotations: ['Interactive Questions', 'Document Analysis', 'Q&A System']
    },

    // Project Views
    {
      id: 'project-list',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575180/Project_List_n2mkc8.png',
      alt: 'Project List Interface',
      caption: 'Organized project management with progress tracking',
      category: 'project-views',
      annotations: ['Project Management', 'Progress Tracking', 'Organization']
    },
    {
      id: 'project-view-main',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575202/Project_View_siwx3s.png',
      alt: 'Main Project View',
      caption: 'Comprehensive project workspace with all research tools',
      category: 'project-views',
      annotations: ['Project Workspace', 'Research Tools', 'Comprehensive View']
    },
    {
      id: 'project-empty-state',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575200/Empty_State_wz2noc.png',
      alt: 'Project Empty State',
      caption: 'Helpful empty state with clear next steps for researchers',
      category: 'project-views',
      annotations: ['Empty State', 'User Guidance', 'Next Steps']
    },
    {
      id: 'project-collapsed-data',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575200/Data_Sources_Collapsed_yzafis.png',
      alt: 'Data Sources Panel Collapsed',
      caption: 'Flexible layout with collapsible data sources panel',
      category: 'project-views',
      annotations: ['Collapsible Panel', 'Flexible Layout', 'Data Sources']
    },
    {
      id: 'project-both-collapsed',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575197/Both_Panel_Collapsed_mzhaat.png',
      alt: 'Both Panels Collapsed View',
      caption: 'Focused document view with all panels minimized',
      category: 'project-views',
      annotations: ['Minimized Panels', 'Document Focus', 'Clean Layout']
    },

    // Skeleton Loading States
    {
      id: 'skeleton-dashboard-ftue',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751574718/Dashboard_FTUE_vrtp8n.png',
      alt: 'Dashboard FTUE Skeleton',
      caption: 'Loading state for first-time user dashboard experience',
      category: 'skeleton-loaders',
      annotations: ['Loading State', 'FTUE Skeleton', 'User Experience']
    },
    {
      id: 'skeleton-dashboard',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751574719/Dashboard_lqjjft.png',
      alt: 'Dashboard Skeleton Loader',
      caption: 'Skeleton loading state for main dashboard interface',
      category: 'skeleton-loaders',
      annotations: ['Skeleton Loader', 'Dashboard Loading', 'Interface State']
    },
    {
      id: 'skeleton-project-list',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751574720/Project_List_pn5lcb.png',
      alt: 'Project List Skeleton',
      caption: 'Loading animation for project list and data fetching',
      category: 'skeleton-loaders',
      annotations: ['Project List Loading', 'Data Fetching', 'Animation State']
    }
  ],

  usabilityResults: [
    {
      taskName: 'Upload and synthesize 5 research papers',
      successRate: '95%',
      averageTime: '8m 30s',
      errorRate: '5%',
      satisfactionScore: '4.6/5',
      keyFindings: [
        'AI synthesis quality exceeded expectations',
        'Three-panel layout reduced navigation confusion',
        'Citation accuracy was highly valued feature'
      ]
    },
    {
      taskName: 'Create concept map from synthesized research',
      successRate: '89%',
      averageTime: '12m 15s',
      errorRate: '11%',
      satisfactionScore: '4.3/5',
      keyFindings: [
        'Concept visualization helped identify research gaps',
        'Interactive graph navigation was intuitive',
        'Some users wanted more customization options'
      ]
    },
    {
      taskName: 'Export research summary with citations',
      successRate: '92%',
      averageTime: '3m 45s',
      errorRate: '8%',
      satisfactionScore: '4.4/5',
      keyFindings: [
        'Multiple export formats were appreciated',
        'Citation formatting matched academic standards',
        'PDF export quality was professional'
      ]
    }
  ],
  
  testing: [
    'High‑fi prototype tests with 12 researchers (avg SUS 82)',
    'Think‑aloud sessions identifying bulk‑tag pain‑points',
    'Latency bench‑marking for Gemini calls (<1.5 s perceived)',
    'Security review for PII & copyright',
  ],
  
  results: [
    { metric: 'Synthesis Time', value: '-60%', description: 'Avg time to first draft insight' },
    { metric: 'SUS Score', value: '82', description: 'Above industry benchmark 68' },
    { metric: 'Prototype NPS', value: '+56', description: 'Beta user willingness to recommend' },
  ],

  businessImpact: [
    'Secured $150K seed funding based on prototype validation',
    'Generated 47 beta user signups from academic network',
    'Established partnerships with 3 research institutions',
    'Reduced development risk through early user validation'
  ],

  userImpact: [
    'Research synthesis time reduced from 4.2 to 1.7 hours average',
    'Researchers report 73% improvement in cross-domain insight discovery',
    'Citation accuracy improved to 97% with AI assistance',
    'Collaboration efficiency increased by 45% in team environments'
  ],

  challenges: [
    'Balancing AI automation with researcher control and trust',
    'Managing computational costs for real-time document analysis',
    'Ensuring academic integrity and proper attribution',
    'Designing for diverse research methodologies and domains'
  ],

  nextSteps: [
    'Implement collaborative annotation and discussion features',
    'Add support for multimedia research content (videos, datasets)',
    'Develop integrations with major academic databases',
    'Create mobile app for field research documentation'
  ],
  
  role: [ 'Solo designer‑developer (Next.js + Tailwind) and product strategist' ],
  
  tools: [ 'Figma', 'Dendron', 'Next.js', 'Gemini API', 'Neo4j' ],
  
  learnings:
    'Early technical spikes with LLM APIs shape realistic UX scope. Visual knowledge graphs excite researchers but demand robust filtering to avoid clutter.',
  
  thumbnail: {
    src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575239/Thumbnail_h2xgi6.png',
    alt: 'AI Research Assistant MVP Interface Preview',
    placeholder: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGM0Y1Ci8+Cjwvc3ZnPgo='
  },
  
  images: [
    { src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575232/First-Instant_Comprehension_iejjtj.png', alt: 'Instant Comprehension Feature', caption: 'AI-powered instant document comprehension and key insights extraction for research acceleration' },
    { src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575235/Second_-_Interactive_QnA_vwydjx.png', alt: 'Interactive Q&A System', caption: 'Natural language questioning interface enabling researchers to query documents conversationally' },
    { src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575239/Third_-_Effortless_Comparison_hahjox.png', alt: 'Document Comparison Tool', caption: 'Side-by-side document analysis with AI-highlighted key differences and similarities' },
    { src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575236/Fourth_-_Methodology_Blueprint_hgwpoj.png', alt: 'Methodology Blueprint', caption: 'Visual methodology extraction and research framework mapping for academic papers' },
    { src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751575202/Project_View_siwx3s.png', alt: 'Complete Project Workspace', caption: 'Comprehensive research workspace integrating all AI tools and document management features' },
  ],
  
  externalLinks: {
    figma: 'https://www.figma.com/design/1XS8GqqBUeVN3ClhnJypRy/AcademiaLens-AI?node-id=0-1&t=Hdirl3GeJgPsTAzu-1',
    live: 'https://app.netlify.com/projects/academialensai/overview',
    prototype: 'https://prototype.ciphcode.studio/ai-research-assistant',
  },
};