import React, { useState } from 'react';
import { Lightbulb, Clock, BarChart3, Zap } from 'lucide-react';
import { FeatureCard } from '../ui/FeatureCard';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { mockMarketGaps } from '../../services/mockData';
import { AIService } from '../../services/aiService';
import { MarketGap } from '../../types';

export const MarketGaps: React.FC = () => {
  const [marketGaps] = useState<MarketGap[]>(mockMarketGaps);
  const [selectedGap, setSelectedGap] = useState<MarketGap | null>(null);
  const [aiStrategies, setAiStrategies] = useState<string[] | null>(null);
  const [isGeneratingStrategy, setIsGeneratingStrategy] = useState(false);

  const handleGenerateStrategy = async () => {
    if (!selectedGap) return;
    
    setIsGeneratingStrategy(true);
    try {
      const strategies = await AIService.generateMarketStrategy(selectedGap.description);
      setAiStrategies(strategies);
    } catch (error) {
      console.error('Failed to generate strategy:', error);
    } finally {
      setIsGeneratingStrategy(false);
    }
  };

  const getOpportunityColor = (opportunity: number) => {
    if (opportunity >= 80) return 'text-green-600';
    if (opportunity >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getDifficultyColor = (difficulty: number) => {
    if (difficulty >= 80) return 'text-red-600';
    if (difficulty >= 60) return 'text-yellow-600';
    return 'text-green-600';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-semibold text-text-primary">Market Gap Strategy</h2>
          <p className="text-text-secondary">Identify and capitalize on market opportunities</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
        <FeatureCard
          title="Total Opportunities"
          description="Identified market gaps"
          icon={<Lightbulb size={24} />}
          variant="minimal"
        >
          <div className="text-2xl font-bold text-primary">{marketGaps.length}</div>
        </FeatureCard>
        
        <FeatureCard
          title="High Opportunity"
          description="Score ≥ 80"
          icon={<BarChart3 size={24} />}
          variant="minimal"
        >
          <div className="text-2xl font-bold text-green-600">
            {marketGaps.filter(gap => gap.opportunity >= 80).length}
          </div>
        </FeatureCard>
        
        <FeatureCard
          title="Low Difficulty"
          description="Score ≤ 60"
          icon={<Zap size={24} />}
          variant="minimal"
        >
          <div className="text-2xl font-bold text-accent">
            {marketGaps.filter(gap => gap.difficulty <= 60).length}
          </div>
        </FeatureCard>
        
        <FeatureCard
          title="Quick Wins"
          description="Fast to market"
          icon={<Clock size={24} />}
          variant="minimal"
        >
          <div className="text-2xl font-bold text-blue-600">
            {marketGaps.filter(gap => gap.timeToMarket.includes('4-6')).length}
          </div>
        </FeatureCard>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {marketGaps.map((gap) => (
          <FeatureCard
            key={gap.gapId}
            title="Market Opportunity"
            description={gap.description}
            icon={<Lightbulb size={24} />}
            onClick={() => setSelectedGap(gap)}
          >
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-text-secondary">Opportunity:</span>
                  <div className={`font-medium ${getOpportunityColor(gap.opportunity)}`}>
                    {gap.opportunity}/100
                  </div>
                </div>
                <div>
                  <span className="text-text-secondary">Difficulty:</span>
                  <div className={`font-medium ${getDifficultyColor(gap.difficulty)}`}>
                    {gap.difficulty}/100
                  </div>
                </div>
              </div>
              
              <div className="text-sm">
                <span className="text-text-secondary">Time to Market:</span>
                <div className="font-medium text-text-primary">{gap.timeToMarket}</div>
              </div>

              <div>
                <span className="text-text-secondary text-sm">Related Trends:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {gap.identifiedTrends.slice(0, 2).map((trend, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-primary/10 text-primary rounded text-xs"
                    >
                      {trend}
                    </span>
                  ))}
                  {gap.identifiedTrends.length > 2 && (
                    <span className="px-2 py-1 bg-border text-text-secondary rounded text-xs">
                      +{gap.identifiedTrends.length - 2}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </FeatureCard>
        ))}
      </div>

      <Modal
        isOpen={!!selectedGap}
        onClose={() => {
          setSelectedGap(null);
          setAiStrategies(null);
        }}
        title="Market Gap Analysis"
        size="xl"
      >
        {selectedGap && (
          <div className="space-y-6">
            <div className="p-4 bg-bg rounded-lg">
              <h4 className="font-medium text-text-primary mb-2">Opportunity Description</h4>
              <p className="text-text-secondary">{selectedGap.description}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="text-center p-4 border border-border rounded-lg">
                <div className={`text-2xl font-bold ${getOpportunityColor(selectedGap.opportunity)}`}>
                  {selectedGap.opportunity}/100
                </div>
                <div className="text-sm text-text-secondary">Opportunity Score</div>
              </div>
              
              <div className="text-center p-4 border border-border rounded-lg">
                <div className={`text-2xl font-bold ${getDifficultyColor(selectedGap.difficulty)}`}>
                  {selectedGap.difficulty}/100
                </div>
                <div className="text-sm text-text-secondary">Difficulty Score</div>
              </div>
              
              <div className="text-center p-4 border border-border rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {selectedGap.timeToMarket}
                </div>
                <div className="text-sm text-text-secondary">Time to Market</div>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-text-primary mb-3">Related Trends</h4>
              <div className="flex flex-wrap gap-2">
                {selectedGap.identifiedTrends.map((trend, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-primary/10 text-primary rounded-md text-sm"
                  >
                    {trend}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-medium text-text-primary mb-3">Initial Strategies</h4>
              <ul className="space-y-2">
                {selectedGap.suggestedStrategies.map((strategy, index) => (
                  <li key={index} className="flex items-start text-text-secondary">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                    {strategy}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-border pt-4">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-medium text-text-primary">AI-Generated Entry Strategy</h4>
                <Button
                  onClick={handleGenerateStrategy}
                  disabled={isGeneratingStrategy}
                  size="sm"
                >
                  {isGeneratingStrategy ? 'Generating...' : 'Generate Strategy'}
                </Button>
              </div>
              
              {aiStrategies && (
                <div className="bg-accent/5 border border-accent/20 p-4 rounded-lg">
                  <ul className="space-y-2">
                    {aiStrategies.map((strategy, index) => (
                      <li key={index} className="flex items-start text-text-secondary">
                        <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0" />
                        {strategy}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};