export interface User {
  userId: string;
  email: string;
  subscriptionTier: 'free' | 'pro' | 'business';
  createdAt: Date;
}

export interface Trend {
  trendId: string;
  name: string;
  description: string;
  sourceUrls: string[];
  identifiedAt: Date;
  keywords: string[];
  confidence: number;
  growth: number;
  category: string;
}

export interface Competitor {
  competitorId: string;
  name: string;
  website: string;
  analysisNotes: string;
  productDetails: string;
  logo?: string;
}

export interface CompetitorAnalysis {
  analysisId: string;
  competitorId: string;
  date: Date;
  strengths: string[];
  weaknesses: string[];
  customerSentimentScore: number;
  marketShare?: number;
  pricing?: string;
}

export interface MarketGap {
  gapId: string;
  description: string;
  identifiedTrends: string[];
  suggestedStrategies: string[];
  validatedAt: Date;
  opportunity: number;
  difficulty: number;
  timeToMarket: string;
}

export interface EarlyAdopter {
  segmentId: string;
  name: string;
  demographics: string;
  characteristics: string[];
  channels: string[];
  painPoints: string[];
  size: number;
}