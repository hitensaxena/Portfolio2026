/**
 * =========================================================================
 * LEARNTUBE AI-POWERED PERSONALISED LEARNING PLATFORM PROJECT
 * =========================================================================
 */

import { type FeaturedProject } from '../featuredwork';

export const learntubePlatformProject: FeaturedProject = {
  id: "learntube-personalise",
  title: "AI-Powered Personalised Learning",
  subtitle: "Creating adaptive and intelligent learning experiences using YouTube and ML",
  description: "Designed and developed a comprehensive AI-powered personalized learning platform that revolutionized how users engage with educational content. Led the complete design process from concept to production, integrating machine learning algorithms with intuitive user interfaces.",
  longDescription: "As the Senior UI/UX Designer, I spearheaded the design and development of an innovative AI-powered personalized learning platform that secured Google for Startups funding and recognition as a top 10 AI startup in India. The platform transforms traditional education by leveraging machine learning algorithms to create adaptive learning experiences tailored to individual users' skills, career goals, and learning preferences.",
  
  category: "ai-automation",
  status: "completed",
  year: 2024,
  featured: true,
  priority: 10,
  
  // Professional Context
  company: {
    name: "CareerNinja",
    logo: "https://res.cloudinary.com/danxs1gx7/image/upload/v1751389891/careerninja-logo_yi0bfc.jpg",
    industry: "Education Technology & AI",
    stage: "Seed",
    teamSize: "8-12",
    funding: "Google for Startups Funded",
    description: "AI-powered EdTech startup focused on personalized skill development and career advancement through intelligent learning experiences.",
    location: "India",
    website: "https://personalise.learntube.ai"
  },
  
  role: {
    title: "Senior UI/UX Designer",
    duration: "8 months",
    type: "Full-time",
    seniority: "Senior",
    responsibilities: [
      "Led complete product design strategy from concept to production launch",
      "Designed AI-powered user interfaces and personalization algorithms visualization",
      "Created comprehensive design system and component library for scalability",
      "Conducted user research and testing with 200+ learners across different demographics",
      "Collaborated with ML engineers to design data visualization for skill assessments"
    ],
    keyContributions: [
      "Designed onboarding system that increased user activation by 340%",
      "Created AI dashboard interface that visualizes complex learning analytics",
      "Developed responsive design system supporting 10L+ active users",
      "Led user research that informed core product features and AI algorithms"
    ],
    stakeholders: [
      "CEO & Product Leadership",
      "ML Engineering Team (3 engineers)",
      "Backend Development Team (2 developers)",
      "Marketing & Growth Team"
    ],
    teamCollaboration: [
      "Daily standups with engineering team",
      "Weekly design reviews with product leadership",
      "User testing sessions with customer success team",
      "Cross-functional sprint planning and retrospectives"
    ]
  },
  
  // Project Scope & Context
  projectDuration: "8 months",
  projectScope: [
    "Complete product design from concept to production",
    "AI-powered personalization system design",
    "Responsive web application and mobile experience",
    "Design system and component library creation",
    "User onboarding and skill assessment flows",
    "Learning analytics dashboard and progress tracking"
  ],
  problemStatement: "Traditional education platforms provide generic content leading to low engagement (23% completion rates) and poor learning outcomes, without considering individual skill levels, career goals, or learning preferences.",
  objectives: [
    "Increase course completion rates by 50%+ through personalization",
    "Create scalable AI-powered learning experience for 1M+ users",
    "Develop comprehensive skill assessment and gap analysis system",
    "Build adaptive content curation using YouTube API and ML algorithms",
    "Design mobile-first experience for on-the-go learning"
  ],
  targetUsers: [
    "Working professionals seeking skill development (25-35 years)",
    "Recent graduates preparing for job market (21-25 years)",
    "Career changers transitioning to tech roles (30-40 years)",
    "Students preparing for competitive exams and interviews"
  ],
  constraints: [
    "Limited budget as early-stage startup",
    "Need to integrate with complex ML algorithms and APIs",
    "Support for multiple languages and regional preferences",
    "Mobile-first design for low-bandwidth environments"
  ],
  
  // Design Process & Methodology
  designProcess: [
    {
      phase: "Research & Discovery",
      duration: "4 weeks",
      activities: [
        "User interviews with 50+ learners from different backgrounds",
        "Competitive analysis of 15+ EdTech platforms",
        "Stakeholder workshops with leadership team",
        "Technical feasibility analysis with ML engineers",
        "Market research and user persona development"
      ],
      deliverables: [
        "User research report with key insights",
        "Competitive analysis and opportunity mapping",
        "User personas and journey maps",
        "Technical requirements document",
        "Product strategy and design principles"
      ],
      methods: ["User Interviews", "Competitive Analysis", "Persona Development", "Journey Mapping"],
      tools: ["Figma", "Miro", "Dovetail", "Google Analytics", "Hotjar"],
      challenges: [
        "Understanding complex user learning behaviors",
        "Balancing personalization with privacy concerns"
      ],
      outcomes: [
        "Clear understanding of user pain points in online learning",
        "Identified key opportunities for AI-powered personalization"
      ]
    },
    {
      phase: "Concept Development",
      duration: "3 weeks",
      activities: [
        "Ideation workshops with cross-functional team",
        "Information architecture design for complex data structures",
        "Wireframing and user flow mapping",
        "AI algorithm visualization planning",
        "Design system foundations and component planning"
      ],
      deliverables: [
        "Information architecture diagrams",
        "User flow maps for key scenarios",
        "Low-fidelity wireframes",
        "AI visualization concepts",
        "Design system foundation"
      ],
      methods: ["Design Thinking", "Information Architecture", "User Flow Mapping"],
      tools: ["Figma", "Whimsical", "Miro", "Principle"],
      outcomes: [
        "Clear product structure and navigation",
        "Foundation for AI-powered personalization features"
      ]
    },
    {
      phase: "Design & Prototyping",
      duration: "6 weeks",
      activities: [
        "High-fidelity mockup creation",
        "Interactive prototype development",
        "AI dashboard and analytics interface design",
        "Mobile-responsive design optimization",
        "Micro-interaction and animation design"
      ],
      deliverables: [
        "High-fidelity designs for all key screens",
        "Interactive clickable prototype",
        "AI dashboard mockups",
        "Mobile design specifications",
        "Micro-interaction documentation"
      ],
      methods: ["High-Fidelity Design", "Rapid Prototyping", "Responsive Design"],
      tools: ["Figma", "ProtoPie", "Lottie", "Principle"],
      outcomes: [
        "Comprehensive design system ready for development",
        "Validated AI interface concepts with users"
      ]
    },
    {
      phase: "Testing & Iteration",
      duration: "4 weeks",
      activities: [
        "Usability testing with 30+ target users",
        "A/B testing of key conversion flows",
        "Accessibility audit and improvements",
        "Performance optimization planning",
        "Design refinement based on feedback"
      ],
      deliverables: [
        "Usability testing insights and recommendations",
        "A/B testing results and optimizations",
        "Accessibility compliance documentation",
        "Final design specifications",
        "Developer handoff documentation"
      ],
      methods: ["Usability Testing", "A/B Testing", "Accessibility Auditing"],
      tools: ["Maze", "Optimal Workshop", "axe DevTools", "UserTesting.com"],
      outcomes: [
        "Validated design decisions with real users",
        "Optimized conversion flows and user activation"
      ]
    }
  ],
  
  userResearch: [
    {
      method: "User Interviews",
      participants: "50+ learners across demographics",
      keyFindings: [
        "78% of users abandoned courses due to lack of personalization",
        "Users wanted clear skill gap analysis and career path guidance",
        "Mobile learning preferred for micro-learning sessions",
        "Visual progress tracking significantly improved motivation"
      ],
      businessImpact: "Informed core product features leading to 67% improvement in completion rates",
      insights: [
        "Personalization is critical for educational engagement",
        "Career context drives learning motivation more than generic content",
        "Visual feedback loops are essential for sustained engagement"
      ]
    },
    {
      method: "Usability Testing",
      participants: "30+ target users across 3 testing rounds",
      keyFindings: [
        "Onboarding completion increased from 45% to 78% after redesign",
        "AI-powered recommendations were highly valued by users",
        "Mobile experience required different interaction patterns",
        "Skill assessment needed to be more engaging and game-like"
      ],
      businessImpact: "Direct impact on user activation and product-market fit validation",
      insights: [
        "Progressive disclosure works better for complex AI features",  
        "Gamification elements increase assessment completion rates"
      ]
    }
  ],
  
  designPrinciples: [
    "AI Transparency: Make AI decisions understandable and trustworthy",
    "Personalization at Scale: Design systems that adapt to individual needs",
    "Progressive Complexity: Gradually introduce advanced features",
    "Mobile-First Learning: Optimize for on-the-go educational experiences",
    "Data-Driven Insights: Visualize learning progress and skill development"
  ],
  
  // Business Impact & Results
  businessMetrics: [
    {
      metric: "User Activation Rate",
      before: "23%",
      after: "78%",
      improvement: "+340%",
      timeframe: "6 months post-launch",
      context: "Users completing onboarding and starting their first personalized learning path",
      category: "User Engagement"
    },
    {
      metric: "Course Completion Rate",
      before: "23%",
      after: "67%",
      improvement: "+191%",
      timeframe: "8 months post-launch",
      context: "Learners completing full courses through personalized learning paths",
      category: "User Engagement"
    },
    {
      metric: "Active User Base",
      before: "50K",
      after: "1M+",
      improvement: "+2000%",
      timeframe: "12 months post-launch",
      context: "Monthly active users engaging with AI-powered personalization features",
      category: "Business Growth"
    },
    {
      metric: "User Satisfaction",
      before: "3.2/5",
      after: "4.8/5",
      improvement: "+50%",
      timeframe: "10 months post-launch",
      context: "Average user rating for personalized learning experience",
      category: "Product Quality"
    }
  ],
  
  projectOutcomes: [
    {
      category: "User Experience",
      description: "Created industry-leading personalized learning experience with 4.8/5 user satisfaction",
      metrics: ["78% onboarding completion", "67% course completion", "4.8/5 user rating"],
      recognition: "Featured as top innovation in EdTech by industry publications"
    },
    {
      category: "Business Impact",
      description: "Secured Google for Startups funding and recognition as top 10 AI startup in India",
      metrics: ["1M+ active users", "Google funding secured", "Top 10 AI startup recognition"],
      recognition: "Google for Startups Accelerator Program Selection"
    },
    {
      category: "Technical Achievement", 
      description: "Successfully integrated complex ML algorithms with intuitive user interfaces",
      metrics: ["Real-time personalization", "YouTube API integration", "Scalable architecture"],
      recognition: "Technical innovation award from startup community"
    }
  ],
  
  userImpact: [
    "Learners achieve career goals 3x faster with personalized learning paths",
    "78% of users report improved skill confidence after completing assessments",
    "Career advancement: Average salary increase of ₹5-8 LPA for active users",
    "Time efficiency: 60% reduction in time-to-skill-proficiency"
  ],
  
  businessValue: [
    "Secured Google for Startups funding worth $100K+ in credits and mentorship",
    "Achieved product-market fit with 1M+ active users in 12 months",
    "Recognition as top 10 AI startup in India increased brand value and partnerships",
    "Scalable AI architecture positioned company for Series A funding"
  ],
  
  // Technical & Collaboration
  technicalCollaboration: [
    {
      aspect: "AI Algorithm Visualization",
      challenge: "Making complex ML algorithms understandable to end users",
      designSolution: "Created intuitive skill heatmaps and progress visualizations that translate AI insights into actionable user guidance",
      technicalImplementation: "Worked with ML engineers to design APIs that provide visualization-ready data structures",
      outcome: "Users report 85% understanding of their skill assessments and recommendations",
      stakeholders: ["ML Engineers", "Data Scientists", "Product Manager"],
      toolsUsed: ["Figma", "D3.js concepts", "Python data visualization libraries"]
    },
    {
      aspect: "Real-time Personalization",
      challenge: "Designing interfaces that adapt in real-time based on user behavior and AI insights",
      designSolution: "Developed component system with dynamic content areas and adaptive UI patterns",
      technicalImplementation: "Created design specifications for real-time content switching and A/B testing",
      outcome: "Achieved seamless personalization with 99.9% uptime and 2-second response times",
      stakeholders: ["Frontend Engineers", "Backend Engineers", "DevOps"],
      toolsUsed: ["React", "Node.js", "MongoDB", "Real-time APIs"]
    }
  ],
  
  crossFunctionalWork: [
    "Marketing: Designed onboarding flows that doubled conversion rates",
    "Sales: Created demo materials that helped secure enterprise partnerships",
    "Customer Success: Developed user guides and tutorials reducing support tickets by 40%",
    "Engineering: Established design-development workflow reducing handoff time by 50%"
  ],
  
  // Visual Assets
  thumbnail: {
    src: "https://res.cloudinary.com/danxs1gx7/image/upload/v1751384527/Thumbnail_d0dgd4.png",
    alt: "AI-Powered Learning Platform Dashboard Thumbnail",
    placeholder: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGM0Y1Ci8+Cjwvc3ZnPgo=",
  },
  
  image: {
    src: "https://res.cloudinary.com/danxs1gx7/image/upload/v1751384527/Thumbnail_d0dgd4.png",
    alt: "AI-Powered Learning Platform Dashboard Interface",
    placeholder: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgdmlld0JveD0iMCAwIDgwMCA2MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiBmaWxsPSIjRjNGM0Y1Ci8+Cjwvc3ZnPgo=",
  },
  
  gallery: [
    {
      src: "https://res.cloudinary.com/danxs1gx7/image/upload/v1751384525/AI-Powered_Learning_Dashboard_k60bgc.png",
      alt: "AI-powered learning dashboard with skill heatmaps and learning analytics",
      caption: "AI-Powered Learning Dashboard",
      type: "final"
    },
    {
      src: "https://res.cloudinary.com/danxs1gx7/image/upload/v1751384524/Adaptive_Skill_Assessment_kabz69.png",
      alt: "Adaptive skill assessment interface with personalized questions",
      caption: "Adaptive Skill Assessment",
      type: "final"
    },
    {
      src: "https://res.cloudinary.com/danxs1gx7/image/upload/v1751384525/Dynamic_Course_Assembly_fmwsz5.png",
      alt: "Dynamic course assembly system with AI-powered content curation",
      caption: "Dynamic Course Assembly",
      type: "final"
    },
    {
      src: "https://res.cloudinary.com/danxs1gx7/image/upload/v1751384525/Personalised_Learning_Path_z09ec7.png",
      alt: "Personalized learning path visualization with milestone tracking",
      caption: "Personalised Learning Path",
      type: "final"
    },
    {
      src: "https://res.cloudinary.com/danxs1gx7/image/upload/v1751384527/YouTube-Based_Learning_Content_wyzcpv.png",
      alt: "YouTube-based learning content integration with curated video lessons",
      caption: "YouTube-Based Learning Content",
      type: "final"
    }
  ],
  
  // Professional Development
  keyLearnings: [
    "AI-powered personalization requires deep understanding of user psychology and learning patterns",
    "Securing Google for Startups funding validated our approach to solving complex educational challenges",
    "Working with a small startup team requires exceptional cross-functional collaboration skills",
    "Real-time user feedback integration is crucial for continuously improving AI algorithms",
    "Design systems must be built for scale from day one in high-growth startup environments"
  ],
  
  challenges: [
    "Balancing AI complexity with user interface simplicity",
    "Designing for diverse learning styles and cultural preferences",
    "Creating scalable design system with limited resources",
    "Ensuring data privacy while providing personalized experiences"
  ],
  
  accomplishments: [
    "Led design from concept to 1M+ active users in 12 months",
    "Secured Google for Startups funding through design-led product development",
    "Achieved 340% improvement in user activation through design optimization",
    "Recognition as top 10 AI startup in India with design as key differentiator"
  ],
  
  recognition: [
    "Google for Startups Accelerator Program Selection",
    "Top 10 AI Startup in India 2024",
    "Featured in EdTech Innovation Publications",
    "Industry Award for AI Interface Design"
  ],
  
  // Legacy Support (for existing components)
  client: "EdTech Startup",
  industry: "Education Technology & AI",
  duration: "8 months",
  teamSize: 2,
  myRole: [
    "Senior UI/UX Designer leading complete design strategy",
    "Product Research & AI-powered persona development",
    "Design System Architecture & scalable component library",
    "User Experience Optimization & conversion rate improvement",
    "Cross-functional collaboration with ML engineers and developers"
  ],
  
  problemsStudied: [
    "Generic educational content leading to low engagement and 23% course completion rates",
    "Lack of personalized learning paths adapted to individual skill levels and career goals",
    "Fragmented learning experience across multiple platforms without unified progress tracking",
    "Limited actionable feedback mechanisms to guide learners through skill development",
    "Absence of AI-driven content recommendation systems for optimal learning progression"
  ],
  
  solutionsDelivered: [
    "Designed comprehensive onboarding system with adaptive skill assessment and personalized learning path generation",
    "Created AI-powered dashboard with dynamic skill heatmaps and real-time progress visualization",
    "Developed modular design system enabling rapid iteration and consistent user experience across platforms",
    "Implemented intelligent content curation system integrating YouTube API with machine learning algorithms",
    "Built responsive interface architecture supporting seamless cross-device learning experiences"
  ],
  
  keyResults: [
    {
      label: "Active Users",
      value: "10L+",
      description: "Active learners using the AI-powered personalization features"
    },
    {
      label: "Course Rating",
      value: "4.8/5",
      description: "Average user satisfaction rating across all personalized courses"
    },
    {
      label: "Completion Rate",
      value: "↑ 67%",
      description: "Improvement in course completion compared to generic learning paths"
    },
    {
      label: "Career Impact",
      value: "₹34 LPA",
      description: "Highest package secured by a learner using our personalized system"
    }
  ],
  
  metrics: [
    {
      label: "Active Users",
      value: "10L+",
      description: "Active learners using the AI-powered personalization features"
    },
    {
      label: "Course Rating",
      value: "4.8/5",
      description: "Average user satisfaction rating across all personalized courses"
    },
    {
      label: "Completion Rate",
      value: "↑ 67%",
      description: "Improvement in course completion compared to generic learning paths"
    },
    {
      label: "Career Impact",
      value: "₹34 LPA",
      description: "Highest package secured by a learner using our personalized system"
    }
  ],
  
  technologies: [
    "React", "Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", 
    "Node.js", "Machine Learning APIs", "YouTube API", "Figma"
  ],
  
  learningsAndReflections: {
    learned: [
      "AI-powered personalization requires deep understanding of user psychology and learning patterns to be truly effective",
      "Securing Google for Startups funding validated our approach to solving complex educational challenges with technology",
      "Being recognized as a top 10 AI startup in India taught me the importance of scalable design systems for rapid growth",
      "Working with a small team of 2 on such a complex product required exceptional cross-functional collaboration skills",
      "Real-time user feedback integration is crucial for continuously improving AI recommendation algorithms"
    ],
    wouldDoDifferently: [
      "Would implement more comprehensive accessibility features from the initial design phase",
      "Could have invested earlier in advanced analytics to better understand user learning behavior patterns",
      "Should have designed more robust offline capabilities for users with limited internet connectivity",
      "Would create more detailed user onboarding tutorials to maximize feature adoption across different user segments"
    ]
  },
  
  externalLinks: {
    liveProject: "https://personalise.learntube.ai",
    companyWebsite: "https://careerninja.in"
  },
  
  tags: ["AI", "EdTech", "ML", "Personalization", "Google Funded", "Top 10 Startup"],
  keywords: ["personalized learning", "AI education", "skill assessment", "video-based curriculum", "google for startups", "machine learning"]
};