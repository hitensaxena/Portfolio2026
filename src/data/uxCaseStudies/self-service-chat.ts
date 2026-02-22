/**
 * =========================================================================
 * SELF-SERVICE CHAT PORTAL - UX CASE STUDY
 * =========================================================================
 * Richpanel Project
 */

import { UXCaseStudy } from '../portfolioTypes';

export const selfServiceChatCaseStudy: UXCaseStudy = {
  id: 'self-service-chat',
  client: 'Richpanel',
  title: 'Self‑Service Chat Portal',
  subtitle: 'Automating 70% of support tickets for e‑commerce merchants',
  year: 2022,
  status: 'completed',
  duration: '4 months',
  teamSize: 8,
  methodology: 'Agile UX with Customer Development',
  
  overview:
    'Designed a conversational self‑service layer that deflects repetitive queries, blends AI suggestions with live‑agent escalation, and integrates seamlessly into Shopify storefronts.',
  
  problem: [
    'Agents spent 55% of time on repetitive "Where is my order?" queries',
    'Legacy chat widget lacked mobile optimisation causing 30% bounce',
    'Merchants demanded white‑label customisation without dev resources',
    'End‑users had low trust in bot replies leading to chat abandonment',
  ],

  userPersonas: [
    {
      id: 'online-shopper',
      name: 'Sarah Chen',
      role: 'Online Shopper',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      demographics: {
        age: '25-40',
        location: 'United States',
        occupation: 'Marketing Professional',
        techSavviness: 'Medium'
      },
      goals: [
        'Get quick answers about order status and shipping',
        'Resolve issues without waiting for human agents',
        'Understand return and exchange policies easily'
      ],
      frustrations: [
        'Long wait times for simple questions',
        'Having to repeat information multiple times',
        'Unhelpful automated responses'
      ],
      motivations: [
        'Convenience and speed of service',
        'Feeling valued as a customer',
        'Maintaining trust in the brand'
      ],
      behaviors: [
        'Shops primarily on mobile devices',
        'Expects immediate responses to inquiries',
        'Abandons purchase if support experience is poor'
      ],
      quote: "I just want to know where my order is - it shouldn't take 20 minutes to find out."
    },
    {
      id: 'store-owner',
      name: 'Mike Rodriguez',
      role: 'E-commerce Store Owner',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      demographics: {
        age: '30-45',
        location: 'Canada',
        occupation: 'Small Business Owner',
        techSavviness: 'Medium'
      },
      goals: [
        'Reduce support workload while maintaining quality',
        'Customize chat experience to match brand',
        'Improve customer satisfaction scores'
      ],
      frustrations: [
        'Spending too much time on repetitive support tasks',
        'Complex setup processes for new tools',
        'Customers getting frustrated with poor chat experiences'
      ],
      motivations: [
        'Growing business efficiently',
        'Maintaining excellent customer service',
        'Reducing operational costs'
      ],
      behaviors: [
        'Values simple, no-code solutions',
        'Monitors customer satisfaction metrics closely',
        'Prefers tools that integrate with existing stack'
      ],
      quote: "I need automation that actually helps my customers, not frustrates them more."
    }
  ],

  userJourney: [
    {
      stage: 'Problem Recognition',
      touchpoints: ['Order confirmation email', 'Store website', 'Mobile app'],
      userActions: ['Realizes order issue', 'Looks for contact info', 'Clicks chat button'],
      thoughts: ['Something seems wrong', 'How do I get help?'],
      emotions: 'frustrated',
      painPoints: ['Hard to find support', 'No immediate response'],
      opportunities: ['Prominent chat placement', 'Proactive messaging']
    },
    {
      stage: 'Initial Contact',
      touchpoints: ['Chat widget', 'Welcome message', 'Intent detection'],
      userActions: ['Opens chat', 'Types question', 'Waits for response'],
      thoughts: ['Will this actually help?', 'Is this a real person?'],
      emotions: 'neutral',
      painPoints: ['Unclear if bot or human', 'Generic responses'],
      opportunities: ['Clear bot introduction', 'Smart intent recognition']
    },
    {
      stage: 'Problem Resolution',
      touchpoints: ['Automated responses', 'Order lookup', 'Escalation options'],
      userActions: ['Provides order details', 'Reviews information', 'Accepts solution'],
      thoughts: ['This is actually helpful', 'Faster than expected'],
      emotions: 'satisfied',
      painPoints: ['Limited automation scope', 'Handoff confusion'],
      opportunities: ['Comprehensive self-service', 'Smooth escalation']
    },
    {
      stage: 'Follow-up',
      touchpoints: ['Resolution confirmation', 'Satisfaction survey', 'Email updates'],
      userActions: ['Confirms resolution', 'Rates experience', 'Continues shopping'],
      thoughts: ['Good experience overall', 'Would use again'],
      emotions: 'delighted',
      painPoints: ['No follow-up on issue', 'Survey fatigue'],
      opportunities: ['Proactive updates', 'Smart survey timing']
    }
  ],

  designProcess: [
    {
      phase: 'Discovery & Research',
      description: 'Understanding current support workflows and pain points',
      deliverables: ['Support ticket analysis', 'User journey maps', 'Competitive benchmark'],
      duration: '2 weeks',
      keyActivities: ['Support agent interviews', 'Customer survey', 'Analytics review']
    },
    {
      phase: 'Conversation Design',
      description: 'Mapping dialogue flows and intent patterns',
      deliverables: ['Conversation flows', 'Intent taxonomy', 'Fallback scenarios'],
      duration: '3 weeks',
      keyActivities: ['Flow mapping', 'Content strategy', 'Bot personality definition']
    },
    {
      phase: 'Interface Design',
      description: 'Creating widget interface and admin configuration',
      deliverables: ['Widget components', 'Admin dashboard', 'Brand customization'],
      duration: '4 weeks',
      keyActivities: ['Component design', 'Responsive layouts', 'Accessibility testing']
    },
    {
      phase: 'Testing & Optimization',
      description: 'Validating conversation flows and interface usability',
      deliverables: ['Usability reports', 'Performance metrics', 'Launch preparation'],
      duration: '3 weeks',
      keyActivities: ['Bot testing', 'A/B experiments', 'Integration testing']
    }
  ],

  researchFindings: [
    {
      category: 'Customer Trust',
      insight: 'Users trust automated responses more when they clearly understand the scope and limitations',
      evidence: 'Transparent bot introduction increased completion rates by 34%',
      impact: 'High',
      actionTaken: 'Added clear bot capabilities statement and human handoff options'
    },
    {
      category: 'Mobile Experience',
      insight: 'Mobile chat abandonment is primarily due to poor input ergonomics and slow loading',
      evidence: '30% mobile bounce rate with 8+ second load times',
      impact: 'High',
      actionTaken: 'Redesigned mobile interface with thumb-friendly inputs and optimized performance'
    },
    {
      category: 'Escalation Patterns',
      insight: 'Users prefer seamless escalation over being told they need to contact support separately',
      evidence: '60% fewer escalation complaints with integrated handoff system',
      impact: 'Medium',
      actionTaken: 'Implemented one-click escalation with context preservation'
    }
  ],

  research: [
    'Analyzed 10,000+ support conversations across 20 Shopify stores',
    'Interviewed 25 customer support agents about repetitive query patterns',
    'Surveyed 150 online shoppers about chat preferences and expectations',
    'Benchmarked 8 competitor chat solutions for feature and UX comparison',
  ],
  
  insights: [
    'Transparency about bot capabilities builds trust faster than human-like responses',
    'Context preservation during escalation is more valuable than response speed',
    'Visual order tracking reduces 80% of "Where is my order?" queries',
    'Brand customization is essential for merchant adoption but not user satisfaction',
  ],
  
  goals: [
    'Deflect 70% of repetitive support queries through automation',
    'Achieve sub-3-second mobile chat widget load time',
    'Enable no-code customization for merchant brand alignment',
    'Maintain >4.2/5 customer satisfaction score throughout automation',
  ],

  constraints: [
    'Must integrate with existing Shopify app ecosystem',
    'Limited budget for advanced NLP capabilities',
    'Need to support multiple languages for global merchants',
    'Compliance with GDPR and other data privacy regulations'
  ],

  designDecisions: [
    {
      decision: 'Visual order tracking instead of text-based status updates',
      rationale: 'Reduces cognitive load and provides clearer progress indication',
      alternatives: ['Text descriptions', 'Timeline view', 'Status badges'],
      impact: 'Reduced order inquiry volume by 78%',
      validation: 'A/B tested with 500 customers over 4 weeks'
    },
    {
      decision: 'Proactive chat triggers based on browsing behavior',
      rationale: 'Catches customers before they encounter problems or abandon cart',
      alternatives: ['Reactive only', 'Time-based triggers', 'Exit-intent only'],
      impact: 'Increased conversion rate by 12% and reduced support tickets by 25%',
      validation: 'Multivariate testing across 15 merchant stores'
    },
    {
      decision: 'Contextual handoff with conversation history preservation',
      rationale: 'Eliminates customer frustration from repeating information',
      alternatives: ['Clean slate handoff', 'Summary-only transfer', 'Tag-based context'],
      impact: 'Improved post-escalation satisfaction from 3.1/5 to 4.4/5',
      validation: 'Agent feedback sessions and customer follow-up surveys'
    }
  ],
  
  wireframes: [
    'Mapped 40+ conversation flows covering common e-commerce support scenarios',
    'Prototyped mobile-first chat interface with thumb-friendly interaction zones',
    'Designed admin configuration flows for merchants with varying technical expertise',
    'Created escalation handoff wireframes maintaining conversation context',
  ],
  
  uiDesign: [
    'Developed flexible design system supporting white-label customization',
    'Created mobile-optimized chat interface with optimized loading performance',
    'Designed intuitive visual order tracking with real-time status updates',
    'Built comprehensive admin dashboard for conversation monitoring and analytics',
  ],

  uiGallery: [
    {
      id: 'chat-widget-mobile',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382225/chat-widget-mobile_k3mxpd.png',
      alt: 'Mobile Chat Widget Interface',
      caption: 'Optimized mobile chat interface with thumb-friendly design',
      category: 'mobile'
    },
    {
      id: 'order-tracking-visual',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382224/order-tracking_n8qfvr.png',
      alt: 'Visual Order Tracking',
      caption: 'Interactive order tracking reducing 78% of status inquiries',
      category: 'final-ui'
    },
    {
      id: 'conversation-flows',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382223/conversation-flows_zxw8mp.png',
      alt: 'Conversation Flow Design',
      caption: 'Mapped conversation flows for common e-commerce scenarios',
      category: 'wireframe'
    },
    {
      id: 'admin-dashboard',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382226/admin-dashboard_yhnp9q.png',
      alt: 'Admin Dashboard',
      caption: 'Merchant dashboard for chat customization and analytics',
      category: 'final-ui'
    },
    {
      id: 'escalation-handoff',
      src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382222/escalation-handoff_fw3nmp.png',
      alt: 'Escalation Handoff Flow',
      caption: 'Seamless escalation preserving conversation context',
      category: 'interaction'
    }
  ],

  usabilityResults: [
    {
      taskName: 'Check order status using chat widget',
      successRate: '92%',
      averageTime: '1m 30s',
      errorRate: '8%',
      satisfactionScore: '4.4/5',
      keyFindings: [
        'Visual tracking was immediately understood by 94% of users',
        'Mobile users completed task 20% faster than desktop',
        'No users required human escalation for basic order status'
      ]
    },
    {
      taskName: 'Initiate return process through chat',
      successRate: '85%',
      averageTime: '3m 15s',
      errorRate: '15%',
      satisfactionScore: '4.1/5',
      keyFindings: [
        'Clear return policy explanations reduced escalation by 40%',
        'Photo upload feature was used by 78% for return requests',
        'Some confusion around return shipping instructions'
      ]
    },
    {
      taskName: 'Escalate to human agent when bot cannot help',
      successRate: '96%',
      averageTime: '45s',
      errorRate: '4%',
      satisfactionScore: '4.5/5',
      keyFindings: [
        'Context preservation eliminated need to repeat information',
        'Average wait time communication was well-received',
        'Handoff process felt seamless to 91% of users'
      ]
    }
  ],
  
  testing: [
    'Conducted usability testing with 60 participants across mobile and desktop',
    'A/B tested widget placement and trigger timing across 15 Shopify stores',
    'Tested conversation flows with 200+ simulated customer scenarios',
    'Performance tested widget loading across various connection speeds and devices',
  ],
  
  results: [
    { metric: 'Query Deflection', value: '72%', description: 'Automated resolution of support queries' },
    { metric: 'Mobile Load Time', value: '2.1s', description: 'Average widget initialization time' },
    { metric: 'Customer Satisfaction', value: '4.3/5', description: 'Post-interaction rating' },
    { metric: 'Agent Efficiency', value: '+35%', description: 'Increase in complex query focus' },
  ],

  businessImpact: [
    'Reduced support agent workload by 55% allowing focus on complex issues',
    'Increased customer satisfaction scores by 28% through faster resolution',
    'Decreased average resolution time from 24 hours to 3 minutes for automated queries',
    'Improved conversion rates by 12% through proactive engagement'
  ],

  userImpact: [
    'Customers resolve 72% of common issues without waiting for human agents',
    'Average support resolution time decreased from 24 hours to 3 minutes',
    'Mobile users experience 40% faster support interactions',
    'Eliminated need to repeat information during agent escalations'
  ],

  challenges: [
    'Balancing automation efficiency with maintaining human touch',
    'Ensuring brand consistency across diverse merchant customizations',
    'Managing customer expectations about bot capabilities',
    'Integrating seamlessly with existing Shopify store designs'
  ],

  nextSteps: [
    'Implement AI-powered intent recognition for better query routing',
    'Add multilingual support for global merchant expansion',
    'Develop predictive messaging based on customer behavior patterns',
    'Create advanced analytics dashboard for merchant insights'
  ],
  
  role: [
    'Lead UX Designer for conversational interface design',
    'User research and customer journey mapping',
    'Conversation flow design and optimization',
    'Mobile interface design and performance optimization',
    'Usability testing and iterative design improvements',
  ],
  
  tools: [
    'Figma',
    'Miro',
    'Hotjar',
    'Shopify Partner Dashboard',
    'Google Analytics',
  ],
  
  learnings:
    'Transparency about automation capabilities builds more trust than trying to mimic human conversation. Visual information (like order tracking) significantly outperforms text-based responses for customer comprehension and satisfaction.',
  
  thumbnail: {
    src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382227/chat-portal-thumbnail_p9vxqr.png',
    alt: 'Self-Service Chat Portal Interface',
    placeholder: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGM0Y1Ci8+Cjwvc3ZnPgo='
  },
  
  images: [
    { src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382225/chat-widget-mobile_k3mxpd.png', alt: 'Mobile Chat Widget', caption: 'Mobile-optimized chat interface with improved performance and usability' },
    { src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382224/order-tracking_n8qfvr.png', alt: 'Visual Order Tracking', caption: 'Interactive order tracking system reducing 78% of status inquiries' },
    { src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382223/conversation-flows_zxw8mp.png', alt: 'Conversation Flows', caption: 'Comprehensive conversation flow mapping for e-commerce support scenarios' },
    { src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382226/admin-dashboard_yhnp9q.png', alt: 'Merchant Admin Dashboard', caption: 'Powerful admin interface for chat customization and performance analytics' },
    { src: 'https://res.cloudinary.com/danxs1gx7/image/upload/v1751382222/escalation-handoff_fw3nmp.png', alt: 'Escalation Handoff', caption: 'Seamless bot-to-human escalation with full conversation context preservation' },
  ],
  
  externalLinks: {
    live: 'https://richpanel.com/self-service',
    figma: 'https://figma.com/richpanel-chat-design',
    blog: 'https://richpanel.com/blog/self-service-chat-design-case-study',
  },
};