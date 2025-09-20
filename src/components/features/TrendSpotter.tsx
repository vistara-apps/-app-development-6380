import React, { useState, useEffect } from 'react';
import { TrendingUp, ExternalLink, Tag, Calendar, BarChart3 } from 'lucide-react';
import { FeatureCard } from '../ui/FeatureCard';
import { SearchBar } from '../ui/SearchBar';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { mockTrends } from '../../services/mockData';
import { AIService } from '../../services/aiService';
import { Trend } from '../../types';

export const TrendSpotter: React.FC = () => {
  const [trends, setTrends] = useState<Trend[]>(mockTrends);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTrend, setSelectedTrend] = useState<Trend | null>(null);
  const [aiInsights, setAiInsights] = useState<string | null>(null);
  const [isLoadingInsights, setIsLoadingInsights] = useState(false);

  const filteredTrends = trends.filter(trend =>
    trend.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    trend.keywords.some(keyword => keyword.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleTrendClick = (trend: Trend) => {
    setSelectedTrend(trend);
    setAiInsights(null);
  };

  const generateInsights = async () => {
    if (!selectedTrend) return;
    
    setIsLoadingInsights(true);
    try {
      const insights = await AIService.generateTrendInsights(selectedTrend.name);
      setAiInsights(insights);
    } catch (error) {
      console.error('Failed to generate insights:', error);
    } finally {
      setIsLoadingInsights(false);
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 85) return 'text-green-600';
    if (confidence >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getGrowthColor = (growth: number) => {
    if (growth >= 150) return 'text-green-600';
    if (growth >= 100) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-semibold text-text-primary">AI Trend Spotter</h2>
          <p className="text-text-secondary">Discover emerging trends and market opportunities</p>
        </div>
        <SearchBar
          placeholder="Search trends..."
          value={searchTerm}
          onChange={setSearchTerm}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTrends.map((trend) => (
          <FeatureCard
            key={trend.trendId}
            title={trend.name}
            description={trend.description}
            icon={<TrendingUp size={24} />}
            onClick={() => handleTrendClick(trend)}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Confidence:</span>
                <span className={`font-medium ${getConfidenceColor(trend.confidence)}`}>
                  {trend.confidence}%
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Growth:</span>
                <span className={`font-medium ${getGrowthColor(trend.growth)}`}>
                  +{trend.growth}%
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Category:</span>
                <span className="font-medium text-primary">{trend.category}</span>
              </div>
            </div>
          </FeatureCard>
        ))}
      </div>

      <Modal
        isOpen={!!selectedTrend}
        onClose={() => setSelectedTrend(null)}
        title={selectedTrend?.name || ''}
        size="lg"
      >
        {selectedTrend && (
          <div className="space-y-6">
            <div>
              <h4 className="font-medium text-text-primary mb-2">Description</h4>
              <p className="text-text-secondary">{selectedTrend.description}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center space-x-2">
                <BarChart3 size={16} className="text-primary" />
                <div>
                  <div className="text-sm text-text-secondary">Confidence</div>
                  <div className={`font-medium ${getConfidenceColor(selectedTrend.confidence)}`}>
                    {selectedTrend.confidence}%
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <TrendingUp size={16} className="text-primary" />
                <div>
                  <div className="text-sm text-text-secondary">Growth</div>
                  <div className={`font-medium ${getGrowthColor(selectedTrend.growth)}`}>
                    +{selectedTrend.growth}%
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar size={16} className="text-primary" />
                <div>
                  <div className="text-sm text-text-secondary">Identified</div>
                  <div className="font-medium text-text-primary">
                    {selectedTrend.identifiedAt.toLocaleDateString()}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-text-primary mb-2 flex items-center">
                <Tag size={16} className="mr-2" />
                Keywords
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedTrend.keywords.map((keyword, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-primary/10 text-primary rounded-md text-sm"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-medium text-text-primary mb-2 flex items-center">
                <ExternalLink size={16} className="mr-2" />
                Sources
              </h4>
              <div className="space-y-1">
                {selectedTrend.sourceUrls.map((url, index) => (
                  <a
                    key={index}
                    href={`https://${url}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-primary hover:underline text-sm"
                  >
                    {url}
                  </a>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-4">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-medium text-text-primary">AI Insights</h4>
                <Button
                  onClick={generateInsights}
                  disabled={isLoadingInsights}
                  size="sm"
                >
                  {isLoadingInsights ? 'Generating...' : 'Generate Insights'}
                </Button>
              </div>
              {aiInsights && (
                <div className="bg-bg p-4 rounded-md">
                  <p className="text-text-secondary">{aiInsights}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};