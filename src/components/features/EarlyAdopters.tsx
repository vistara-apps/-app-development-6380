import React, { useState } from 'react';
import { Users, Target, MessageSquare, TrendingUp } from 'lucide-react';
import { FeatureCard } from '../ui/FeatureCard';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { mockEarlyAdopters } from '../../services/mockData';
import { AIService } from '../../services/aiService';
import { EarlyAdopter } from '../../types';

export const EarlyAdopters: React.FC = () => {
  const [earlyAdopters] = useState<EarlyAdopter[]>(mockEarlyAdopters);
  const [selectedAdopter, setSelectedAdopter] = useState<EarlyAdopter | null>(null);
  const [productIdea, setProductIdea] = useState('');
  const [aiSegmentAnalysis, setAiSegmentAnalysis] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyzeSegment = async () => {
    if (!productIdea.trim()) return;
    
    setIsAnalyzing(true);
    try {
      const analysis = await AIService.identifyEarlyAdopters(productIdea);
      setAiSegmentAnalysis(analysis);
    } catch (error) {
      console.error('Failed to analyze segment:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(0)}K`;
    }
    return num.toString();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-semibold text-text-primary">Early Adopter Identification</h2>
          <p className="text-text-secondary">Find and target your ideal early customers</p>
        </div>
      </div>

      <div className="bg-surface rounded-lg border border-border p-6 mb-8">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Analyze New Product Idea</h3>
        <div className="flex flex-col sm:flex-row gap-3">
          <Input
            placeholder="Describe your product idea..."
            value={productIdea}
            onChange={(e) => setProductIdea(e.target.value)}
            className="flex-1"
          />
          <Button
            onClick={handleAnalyzeSegment}
            disabled={isAnalyzing || !productIdea.trim()}
          >
            {isAnalyzing ? 'Analyzing...' : 'Identify Adopters'}
          </Button>
        </div>
        
        {aiSegmentAnalysis && (
          <div className="mt-6 p-4 bg-bg rounded-lg">
            <h4 className="font-medium text-text-primary mb-3">AI-Identified Segment</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h5 className="font-medium text-text-secondary mb-2">Target Segment</h5>
                <p className="text-text-primary font-medium">{aiSegmentAnalysis.segment}</p>
                
                <h5 className="font-medium text-text-secondary mb-2 mt-4">Characteristics</h5>
                <ul className="space-y-1">
                  {aiSegmentAnalysis.characteristics.map((char: string, index: number) => (
                    <li key={index} className="text-text-secondary text-sm flex items-start">
                      <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-2 flex-shrink-0" />
                      {char}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h5 className="font-medium text-text-secondary mb-2">Reach Strategy</h5>
                <ul className="space-y-1">
                  {aiSegmentAnalysis.reachStrategy.map((strategy: string, index: number) => (
                    <li key={index} className="text-text-secondary text-sm flex items-start">
                      <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-2 flex-shrink-0" />
                      {strategy}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
        <FeatureCard
          title="Total Segments"
          description="Identified adopter groups"
          icon={<Users size={24} />}
          variant="minimal"
        >
          <div className="text-2xl font-bold text-primary">{earlyAdopters.length}</div>
        </FeatureCard>
        
        <FeatureCard
          title="Total Reach"
          description="Combined audience size"
          icon={<Target size={24} />}
          variant="minimal"
        >
          <div className="text-2xl font-bold text-accent">
            {formatNumber(earlyAdopters.reduce((sum, adopter) => sum + adopter.size, 0))}
          </div>
        </FeatureCard>
        
        <FeatureCard
          title="Avg. Channels"
          description="Per segment"
          icon={<MessageSquare size={24} />}
          variant="minimal"
        >
          <div className="text-2xl font-bold text-blue-600">
            {Math.round(earlyAdopters.reduce((sum, adopter) => sum + adopter.channels.length, 0) / earlyAdopters.length)}
          </div>
        </FeatureCard>
        
        <FeatureCard
          title="Largest Segment"
          description="Market size"
          icon={<TrendingUp size={24} />}
          variant="minimal"
        >
          <div className="text-2xl font-bold text-green-600">
            {formatNumber(Math.max(...earlyAdopters.map(adopter => adopter.size)))}
          </div>
        </FeatureCard>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {earlyAdopters.map((adopter) => (
          <FeatureCard
            key={adopter.segmentId}
            title={adopter.name}
            description={adopter.demographics}
            icon={<Users size={24} />}
            onClick={() => setSelectedAdopter(adopter)}
          >
            <div className="space-y-3">
              <div className="text-sm">
                <span className="text-text-secondary">Market Size:</span>
                <div className="font-bold text-primary text-lg">{formatNumber(adopter.size)}</div>
              </div>
              
              <div>
                <span className="text-text-secondary text-sm">Key Channels:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {adopter.channels.slice(0, 2).map((channel, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-accent/10 text-accent rounded text-xs"
                    >
                      {channel}
                    </span>
                  ))}
                  {adopter.channels.length > 2 && (
                    <span className="px-2 py-1 bg-border text-text-secondary rounded text-xs">
                      +{adopter.channels.length - 2}
                    </span>
                  )}
                </div>
              </div>

              <div>
                <span className="text-text-secondary text-sm">Top Pain Points:</span>
                <div className="text-sm text-text-primary">
                  {adopter.painPoints.slice(0, 2).join(', ')}
                  {adopter.painPoints.length > 2 && '...'}
                </div>
              </div>
            </div>
          </FeatureCard>
        ))}
      </div>

      <Modal
        isOpen={!!selectedAdopter}
        onClose={() => setSelectedAdopter(null)}
        title={selectedAdopter?.name || ''}
        size="lg"
      >
        {selectedAdopter && (
          <div className="space-y-6">
            <div className="p-4 bg-bg rounded-lg">
              <h4 className="font-medium text-text-primary mb-2">Demographics</h4>
              <p className="text-text-secondary">{selectedAdopter.demographics}</p>
              <div className="mt-3">
                <span className="text-text-secondary">Market Size: </span>
                <span className="font-bold text-primary text-lg">{formatNumber(selectedAdopter.size)}</span>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-text-primary mb-3">Key Characteristics</h4>
              <ul className="space-y-2">
                {selectedAdopter.characteristics.map((characteristic, index) => (
                  <li key={index} className="flex items-start text-text-secondary">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                    {characteristic}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-medium text-text-primary mb-3">Acquisition Channels</h4>
              <div className="grid grid-cols-2 gap-2">
                {selectedAdopter.channels.map((channel, index) => (
                  <div
                    key={index}
                    className="p-3 bg-accent/10 text-accent rounded-lg text-center text-sm font-medium"
                  >
                    {channel}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-medium text-text-primary mb-3">Pain Points to Address</h4>
              <ul className="space-y-2">
                {selectedAdopter.painPoints.map((painPoint, index) => (
                  <li key={index} className="flex items-start text-text-secondary">
                    <span className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                    {painPoint}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};