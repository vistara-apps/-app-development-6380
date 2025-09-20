import { Trend, Competitor, CompetitorAnalysis, MarketGap, EarlyAdopter } from '../types';

export const mockTrends: Trend[] = [
  {
    trendId: '1',
    name: 'AI-Powered Personal Finance',
    description: 'Growing demand for AI assistants that help individuals manage budgets, investments, and financial planning with personalized recommendations.',
    sourceUrls: ['techcrunch.com', 'bloomberg.com', 'reddit.com/r/personalfinance'],
    identifiedAt: new Date('2024-01-15'),
    keywords: ['AI finance', 'personal budgeting', 'robo-advisor', 'fintech'],
    confidence: 87,
    growth: 156,
    category: 'FinTech'
  },
  {
    trendId: '2',
    name: 'Sustainable Tech Products',
    description: 'Increasing consumer preference for eco-friendly technology solutions, from renewable energy devices to biodegradable electronics.',
    sourceUrls: ['greentechmedial.com', 'sustainablebrands.com'],
    identifiedAt: new Date('2024-01-14'),
    keywords: ['sustainable tech', 'green technology', 'eco-friendly', 'renewable energy'],
    confidence: 92,
    growth: 203,
    category: 'GreenTech'
  },
  {
    trendId: '3',
    name: 'Remote Work Productivity Tools',
    description: 'Demand for specialized tools that enhance productivity, collaboration, and wellness for remote workers and distributed teams.',
    sourceUrls: ['remotework.com', 'productmanager.com'],
    identifiedAt: new Date('2024-01-13'),
    keywords: ['remote work', 'productivity', 'collaboration tools', 'digital nomad'],
    confidence: 79,
    growth: 124,
    category: 'SaaS'
  },
  {
    trendId: '4',
    name: 'Mental Health Apps for Gen Z',
    description: 'Rising need for accessible, mobile-first mental health solutions specifically designed for younger demographics.',
    sourceUrls: ['mentalhealth.com', 'genz-report.com'],
    identifiedAt: new Date('2024-01-12'),
    keywords: ['mental health', 'gen z', 'therapy apps', 'wellness'],
    confidence: 85,
    growth: 189,
    category: 'HealthTech'
  }
];

export const mockCompetitors: Competitor[] = [
  {
    competitorId: '1',
    name: 'Notion',
    website: 'notion.so',
    analysisNotes: 'All-in-one workspace with strong community adoption',
    productDetails: 'Note-taking, project management, database tool'
  },
  {
    competitorId: '2',
    name: 'Figma',
    website: 'figma.com',
    analysisNotes: 'Leading collaborative design platform',
    productDetails: 'Design tool with real-time collaboration'
  },
  {
    competitorId: '3',
    name: 'Slack',
    website: 'slack.com',
    analysisNotes: 'Dominant team communication platform',
    productDetails: 'Business messaging and collaboration hub'
  }
];

export const mockCompetitorAnalyses: CompetitorAnalysis[] = [
  {
    analysisId: '1',
    competitorId: '1',
    date: new Date('2024-01-15'),
    strengths: ['Flexible workspace', 'Strong community', 'Template ecosystem'],
    weaknesses: ['Steep learning curve', 'Performance issues with large documents'],
    customerSentimentScore: 82,
    marketShare: 15,
    pricing: 'Freemium, $8-16/user/month'
  },
  {
    analysisId: '2',
    competitorId: '2',
    date: new Date('2024-01-15'),
    strengths: ['Real-time collaboration', 'Intuitive interface', 'Plugin ecosystem'],
    weaknesses: ['Limited offline functionality', 'Pricing for large teams'],
    customerSentimentScore: 89,
    marketShare: 35,
    pricing: 'Freemium, $12-45/editor/month'
  },
  {
    analysisId: '3',
    competitorId: '3',
    date: new Date('2024-01-15'),
    strengths: ['Market leader', 'Enterprise features', 'Integration ecosystem'],
    weaknesses: ['Information overload', 'Notification fatigue'],
    customerSentimentScore: 75,
    marketShare: 42,
    pricing: 'Freemium, $7.25-15/user/month'
  }
];

export const mockMarketGaps: MarketGap[] = [
  {
    gapId: '1',
    description: 'AI-powered video editing for non-professionals',
    identifiedTrends: ['AI automation', 'Creator economy', 'Short-form content'],
    suggestedStrategies: [
      'Focus on one-click automated editing',
      'Target small business owners and content creators',
      'Integrate with social media platforms'
    ],
    validatedAt: new Date('2024-01-15'),
    opportunity: 85,
    difficulty: 72,
    timeToMarket: '6-9 months'
  },
  {
    gapId: '2',
    description: 'Carbon footprint tracking for small businesses',
    identifiedTrends: ['Sustainability reporting', 'ESG compliance', 'Climate awareness'],
    suggestedStrategies: [
      'Simple onboarding with minimal data input',
      'Industry-specific templates',
      'Automated reporting features'
    ],
    validatedAt: new Date('2024-01-14'),
    opportunity: 78,
    difficulty: 65,
    timeToMarket: '4-6 months'
  },
  {
    gapId: '3',
    description: 'Voice-first task management for busy professionals',
    identifiedTrends: ['Voice interfaces', 'Productivity optimization', 'Hands-free technology'],
    suggestedStrategies: [
      'Focus on voice commands and natural language',
      'Integrate with existing productivity tools',
      'Target mobile-first users'
    ],
    validatedAt: new Date('2024-01-13'),
    opportunity: 71,
    difficulty: 83,
    timeToMarket: '8-12 months'
  }
];

export const mockEarlyAdopters: EarlyAdopter[] = [
  {
    segmentId: '1',
    name: 'Tech-Savvy Entrepreneurs',
    demographics: 'Ages 25-40, High income, Urban',
    characteristics: ['Early technology adopters', 'Active on social media', 'Value efficiency'],
    channels: ['ProductHunt', 'Twitter', 'LinkedIn', 'Tech blogs'],
    painPoints: ['Time management', 'Information overload', 'Decision fatigue'],
    size: 2500000
  },
  {
    segmentId: '2',
    name: 'Creative Freelancers',
    demographics: 'Ages 22-35, Variable income, Global',
    characteristics: ['Portfolio-based work', 'Tool enthusiasts', 'Community-driven'],
    channels: ['Instagram', 'Behance', 'Dribbble', 'Creative communities'],
    painPoints: ['Client management', 'Inconsistent income', 'Skill development'],
    size: 1800000
  },
  {
    segmentId: '3',
    name: 'Small Business Owners',
    demographics: 'Ages 30-50, Medium income, Local focus',
    characteristics: ['Pragmatic', 'ROI-focused', 'Limited tech budget'],
    channels: ['Google Ads', 'Local business networks', 'Industry publications'],
    painPoints: ['Limited resources', 'Competition', 'Digital transformation'],
    size: 3200000
  }
];