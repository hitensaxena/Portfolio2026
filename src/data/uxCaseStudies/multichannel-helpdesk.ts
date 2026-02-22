/**
 * =========================================================================
 * MULTICHANNEL HELPDESK - UX CASE STUDY
 * =========================================================================
 * Richpanel Unified Inbox Project
 */

import { UXCaseStudy } from '../portfolioTypes';

export const multichannelHelpdeskCaseStudy: UXCaseStudy = {
  id: 'multichannel-helpdesk',
  client: 'Richpanel',
  title: 'Multichannel Helpdesk',
  subtitle: 'Unifying customer conversations across 8+ communication channels',
  year: 2023,
  status: 'completed',
  duration: '5 months',
  teamSize: 10,
  methodology: 'Design Thinking + Agile Development',
  
  overview:
    'Designed a unified inbox experience that consolidates customer conversations from email, chat, social media, and messaging apps into a single, efficient agent workspace. Focus on reducing context switching and improving response times across all channels.',
  
  problem: [
    'Support agents juggled 6+ separate tools causing 40% productivity loss',
    'Customer context was lost when conversations moved between channels',
    'Response times varied dramatically by channel (email: 24hrs, chat: 2mins)',
    'No unified reporting made it impossible to track true customer satisfaction',
  ],

  userPersonas: [
    {
      id: 'support-agent',
      name: 'Jessica Kumar',
      role: 'Customer Support Agent',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b17c?w=150&h=150&fit=crop&crop=face',
      demographics: {
        age: '24-32',
        location: 'Remote/Global',
        occupation: 'Customer Support Specialist',
        techSavviness: 'Medium'
      },
      goals: [
        'Handle customer inquiries efficiently across all channels',
        'Maintain context when customers switch between channels',
        'Meet response time SLAs consistently'
      ],
      frustrations: [
        'Constantly switching between multiple support tools',
        'Losing track of customer history across channels',
        'Inconsistent interface designs slowing down workflow'
      ],
      motivations: [
        'Providing excellent customer service',
        'Meeting performance metrics and targets',
        'Reducing stress from tool complexity'
      ],
      behaviors: [
        'Works with multiple monitors to manage different tools',
        'Keeps detailed notes to track customer interactions',
        'Prioritizes urgent issues but struggles with channel priorities'
      ],
      quote: "I spend more time switching between tools than actually helping customers."
    },
    {
      id: 'support-manager',
      name: 'David Thompson',
      role: 'Customer Support Manager',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      demographics: {
        age: '35-45',
        location: 'United States',
        occupation: 'Customer Support Team Lead',
        techSavviness: 'High'
      },
      goals: [
        'Optimize team productivity and response times',
        'Get comprehensive analytics across all channels',
        'Ensure consistent service quality across channels'
      ],
      frustrations: [
        'Fragmented reporting making performance analysis difficult',
        'Agents struggling with tool complexity affecting team morale',
        'Inability to balance workload across different channels'
      ],
      motivations: [
        'Improving team efficiency and job satisfaction',
        'Meeting company SLA commitments',
        'Demonstrating ROI of support operations'
      ],
      behaviors: [
        'Reviews performance metrics daily across multiple dashboards',
        'Conducts regular team training on new tools and processes',
        'Advocates for tools that improve agent experience'
      ],
      quote: "We need visibility into our operations, not more complexity."
    }
  ],

  userJourney: [
    {
      stage: 'Shift Start',
      touchpoints: ['Login dashboard', 'Queue assignment', 'Tool setup'],
      userActions: ['Reviews daily assignments', 'Opens multiple tools', 'Checks priority queues'],
      thoughts: ['What\'s the priority today?', 'Which tool for which customer?'],
      emotions: 'neutral',
      painPoints: ['Multiple logins', 'Scattered information', 'No unified view'],
      opportunities: ['Single dashboard', 'Unified login', 'Clear priorities']
    },
    {
      stage: 'Customer Interaction',
      touchpoints: ['Various channels', 'Customer history', 'Knowledge base'],
      userActions: ['Responds to customer', 'Searches for context', 'Updates records'],
      thoughts: ['Do I have all the context?', 'What was their last interaction?'],
      emotions: 'frustrated',
      painPoints: ['Context switching', 'Incomplete history', 'Slow lookups'],
      opportunities: ['Unified customer view', 'Conversation threading', 'Quick context']
    },
    {
      stage: 'Issue Resolution',
      touchpoints: ['Solution resources', 'Escalation tools', 'Follow-up systems'],
      userActions: ['Provides solution', 'Documents resolution', 'Schedules follow-up'],
      thoughts: ['Is this resolved completely?', 'Will they contact us again?'],
      emotions: 'satisfied',
      painPoints: ['Manual documentation', 'Unclear resolution tracking'],
      opportunities: ['Auto-documentation', 'Resolution tracking', 'Proactive follow-up']
    },
    {
      stage: 'Performance Review',
      touchpoints: ['Analytics dashboards', 'Team meetings', 'Feedback systems'],
      userActions: ['Reviews metrics', 'Discusses performance', 'Plans improvements'],
      thoughts: ['How did I perform?', 'What can I improve?'],
      emotions: 'neutral',
      painPoints: ['Fragmented metrics', 'Delayed feedback'],
      opportunities: ['Real-time feedback', 'Unified analytics', 'Actionable insights']
    }
  ],

  designProcess: [
    {
      phase: 'Research & Analysis',
      description: 'Understanding agent workflows and multichannel complexity',
      deliverables: ['Workflow analysis', 'Channel audit', 'Performance baseline'],
      duration: '3 weeks',
      keyActivities: ['Agent shadowing', 'System integration analysis', 'Competitive research']
    },
    {
      phase: 'Information Architecture',
      description: 'Designing unified data structure and navigation patterns',
      deliverables: ['Data model design', 'Navigation system', 'Integration specs'],
      duration: '4 weeks',
      keyActivities: ['Card sorting', 'System mapping', 'API design collaboration']
    },
    {
      phase: 'Interface Design',
      description: 'Creating unified agent workspace and customer views',
      deliverables: ['Agent dashboard', 'Conversation interface', 'Analytics views'],
      duration: '6 weeks',  
      keyActivities: ['Wireframing', 'Prototype development', 'Agent feedback sessions']
    },
    {
      phase: 'Testing & Refinement',
      description: 'Validating workflows and optimizing for efficiency',
      deliverables: ['Usability reports', 'Performance improvements', 'Launch preparation'],
      duration: '4 weeks',
      keyActivities: ['Agent testing', 'Performance optimization', 'Training material creation']
    }
  ],

  researchFindings: [
    {
      category: 'Agent Productivity',
      insight: 'Context switching between tools reduces agent productivity by 40% and increases error rates',
      evidence: 'Time-motion study showed 2.5 hours daily spent on tool navigation vs customer service',
      impact: 'High',
      actionTaken: 'Designed unified workspace with embedded channel views and persistent customer context'
    },
    {
      category: 'Customer Experience Consistency',
      insight: 'Customers expect consistent service quality regardless of communication channel',
      evidence: 'Customer satisfaction varied by 35% between channels despite same issue complexity',
      impact: 'High',
      actionTaken: 'Implemented unified customer profiles and consistent response templates across channels'
    },
    {
      category: 'Performance Visibility',
      insight: 'Managers need real-time visibility into team performance across all channels for effective coaching',
      evidence: 'Weekly performance reviews revealed 2-3 day lag in identifying performance issues',
      impact: 'Medium',
      actionTaken: 'Created real-time analytics dashboard with drill-down capabilities by agent and channel'
    }
  ],

  research: [
    'Shadowed 15 support agents across different shifts and experience levels',
    'Analyzed 6 months of support data across email, chat, social media, and phone channels',
    'Interviewed 8 support managers about workflow and performance challenges',
    'Benchmarked 5 leading helpdesk solutions for multichannel capabilities',
  ],
  
  insights: [
    'Unified customer context is more valuable than feature richness',
    'Agent efficiency improves 60% when channel-switching overhead is eliminated',
    'Real-time coaching opportunities are lost without unified performance visibility',
    'Consistent response quality requires consistent agent experience across channels',
  ],
  
  goals: [
    'Reduce average response time by 45% across all channels',
    'Increase agent productivity by 40% through workflow unification',
    'Achieve 95% customer satisfaction consistency across channels',
    'Enable real-time performance monitoring and coaching',
  ],

  constraints: [
    'Must integrate with 8+ existing communication platforms and APIs',
    'Cannot disrupt current operations during gradual rollout',
    'Limited engineering resources for complex integration work',
    'Need to support multiple languages and time zones'
  ],

  designDecisions: [
    {
      decision: 'Unified inbox with channel-specific context panels',
      rationale: 'Allows agents to handle all channels from one interface while preserving channel-specific functionality',
      alternatives: ['Separate channel tabs', 'Channel-agnostic interface', 'Dashboard overview'],
      impact: 'Reduced tool switching by 75% and improved response consistency',
      validation: 'A/B tested with 20 agents over 4 weeks'
    },
    {
      decision: 'Persistent customer timeline across all interactions',
      rationale: 'Provides complete context regardless of how customer initiated current conversation',
      alternatives: ['Channel-specific history', 'Recent interactions only', 'On-demand history'],
      impact: 'Decreased average resolution time by 35% and improved first-contact resolution by 28%',
      validation: 'Comparative analysis of resolution metrics before and after implementation'
    },
    {
      decision: 'Real-time collaborative workspace with agent presence',
      rationale: 'Enables seamless escalation and knowledge sharing without leaving primary interface',
      alternatives: ['Traditional escalation queue', 'External collaboration tools', 'Async handoff only'],
      impact: 'Reduced escalation resolution time by 50% and improved agent confidence scores',
      validation: 'Agent feedback surveys and escalation time analysis'
    }
  ],
  
  wireframes: [
    'Mapped unified inbox layout accommodating 8 different channel types',
    'Designed responsive customer timeline showing chronological cross-channel interactions',
    'Prototyped real-time collaboration interface for agent-to-agent communication',
    'Created analytics dashboard wireframes for individual and team performance tracking',
  ],
  
  uiDesign: [
    'Developed cohesive design system unifying disparate channel interfaces',
    'Created efficient keyboard shortcuts and workflows for high-volume agents',
    'Designed responsive layout supporting multiple monitor setups and mobile access',
    'Built comprehensive analytics visualizations for performance insights',
  ],

  uiGallery: [
    {
      id: 'unified-inbox',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382230/unified-inbox_mxc8nw.png',
      alt: 'Unified Inbox Interface',
      caption: 'Central workspace consolidating all customer conversations',
      category: 'final-ui'
    },
    {
      id: 'customer-timeline',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382229/customer-timeline_k9pfxd.png',
      alt: 'Customer Timeline View',
      caption: 'Chronological view of all customer interactions across channels',
      category: 'final-ui'
    },
    {
      id: 'agent-dashboard',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382228/agent-dashboard_zxf4ny.png',
      alt: 'Agent Performance Dashboard',
      caption: 'Real-time performance metrics and productivity insights',
      category: 'final-ui'
    },
    {
      id: 'multichannel-workflow',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382231/workflow-diagram_h8mxpy.png',
      alt: 'Multichannel Workflow Design',
      caption: 'Optimized agent workflow reducing channel switching overhead',
      category: 'wireframe'
    }
  ],

  usabilityResults: [
    {
      taskName: 'Handle customer inquiry moving from email to chat',
      successRate: '94%',
      averageTime: '3m 45s',
      errorRate: '6%',
      satisfactionScore: '4.5/5',
      keyFindings: [
        'Unified customer timeline eliminated need to search for previous context',
        'Channel transition was seamless for 90% of agents',
        'Response quality remained consistent across channel switch'
      ]
    },
    {
      taskName: 'Escalate complex issue to specialist with full context',
      successRate: '89%',
      averageTime: '2m 15s',
      errorRate: '11%',
      satisfactionScore: '4.3/5',
      keyFindings: [
        'Context handoff was complete in 85% of escalations',
        'Specialists could immediately understand issue without additional questions',
        'Customer satisfaction with escalated issues improved by 40%'
      ]
    },
    {
      taskName: 'Review daily performance across all channels',
      successRate: '96%',
      averageTime: '4m 30s',
      errorRate: '4%',
      satisfactionScore: '4.6/5',
      keyFindings: [
        'Managers could identify performance patterns 3x faster',
        'Real-time insights enabled immediate coaching opportunities',
        'Team performance discussions became more data-driven and actionable'
      ]
    }
  ],
  
  testing: [
    'Conducted workflow testing with 25 agents across 3 different time zones',
    'A/B tested unified vs separate channel interfaces with 40 agents over 6 weeks',
    'Performance tested system handling 10,000+ concurrent conversations',
    'Accessibility tested interface with agents using assistive technologies',
  ],
  
  results: [
    { metric: 'Response Time', value: '-47%', description: 'Average time to first response across all channels' },
    { metric: 'Agent Productivity', value: '+42%', description: 'Tickets handled per agent per hour' },
    { metric: 'Customer Satisfaction', value: '4.4/5', description: 'Consistent rating across all channels' },
    { metric: 'First Contact Resolution', value: '+31%', description: 'Issues resolved without escalation' },
  ],

  businessImpact: [
    'Reduced operational costs by 35% through improved agent efficiency',
    'Increased customer retention by 18% due to consistent service quality',
    'Decreased training time for new agents by 50% with unified interface',
    'Improved team scalability supporting 3x growth without proportional headcount increase'
  ],

  userImpact: [
    'Agents report 60% reduction in daily frustration from tool complexity',
    'Customer issues resolved 47% faster on average across all channels',
    'Support quality consistency improved by 35% between different channels',
    'Agent job satisfaction increased significantly due to workflow efficiency'
  ],

  challenges: [
    'Integrating 8+ different APIs with varying data structures and rate limits',
    'Maintaining performance with real-time updates across high-volume conversations',
    'Training agents to adopt unified workflows after years of channel-specific habits',
    'Ensuring system reliability when consolidating previously separate systems'
  ],

  nextSteps: [
    'Implement AI-powered conversation routing and priority scoring',
    'Add predictive analytics for proactive issue identification',
    'Develop mobile-first agent interface for field support scenarios',
    'Create advanced automation rules for common multichannel scenarios'
  ],
  
  role: [
    'Lead UX Designer for unified agent experience',
    'User research with support agents and managers',
    'Information architecture for multichannel data consolidation',
    'Interface design for high-efficiency agent workflows',
    'Usability testing and performance optimization',
  ],
  
  tools: [
    'Figma',
    'Miro',
    'Fullstory',
    'Hotjar',
    'Slack (for agent feedback)',
  ],
  
  learnings:
    'Unifying disparate systems requires understanding not just user needs but also technical constraints. The most elegant design is worthless if it cannot handle real-world data volume and API limitations. Early technical validation saved months of redesign work.',
  
  thumbnail: {
    src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382232/multichannel-thumbnail_vbx9pm.png',
    alt: 'Multichannel Helpdesk Interface',
    placeholder: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGM0Y1Ci8+Cjwvc3ZnPgo='
  },
  
  images: [
    { src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382230/unified-inbox_mxc8nw.png', alt: 'Unified Inbox', caption: 'Centralized workspace consolidating customer conversations from 8+ channels' },
    { src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382229/customer-timeline_k9pfxd.png', alt: 'Customer Timeline', caption: 'Complete interaction history across all channels for full customer context' },
    { src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382228/agent-dashboard_zxf4ny.png', alt: 'Agent Dashboard', caption: 'Real-time performance metrics and productivity insights for agents and managers' },
    { src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382231/workflow-diagram_h8mxpy.png', alt: 'Workflow Optimization', caption: 'Streamlined agent workflow eliminating channel switching overhead' },
    { src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382233/collaboration-tools_qw8nfx.png', alt: 'Agent Collaboration', caption: 'Real-time collaboration features for seamless escalation and knowledge sharing' },
  ],
  
  externalLinks: {
    live: 'https://richpanel.com/multichannel-helpdesk',
    figma: 'https://figma.com/richpanel-multichannel-design',
    blog: 'https://richpanel.com/blog/multichannel-helpdesk-design',
  },
};