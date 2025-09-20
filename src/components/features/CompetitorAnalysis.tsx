import React, { useState } from 'react';
import { Target, Globe, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { FeatureCard } from '../ui/FeatureCard';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { DataTable } from '../ui/DataTable';
import { mockCompetitors, mockCompetitorAnalyses } from '../../services/mockData';
import { AIService } from '../../services/aiService';
import { Competitor, CompetitorAnalysis } from '../../types';

export const CompetitorAnalysis: React.FC = () => {
  const [competitors] = useState<Competitor[]>(mockCompetitors);
  const [analyses] = useState<CompetitorAnalysis[]>(mockCompetitorAnalyses);
  const [selectedCompetitor, setSelectedCompetitor] = useState<Competitor | null>(null);
  const [newCompetitorUrl, setNewCompetitorUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<any>(null);

  const getAnalysisForCompetitor = (competitorId: string) => {
    return analyses.find(analysis => analysis.competitorId === competitorId);
  };

  const handleAnalyzeCompetitor = async (competitor: Competitor) => {
    setSelectedCompetitor(competitor);
    setIsAnalyzing(true);
    setAiAnalysis(null);

    try {
      const analysis = await AIService.analyzeCompetitor(competitor.name);
      setAiAnalysis(analysis);
    } catch (error) {
      console.error('Failed to analyze competitor:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const competitorColumns = [
    {
      key: 'name',
      header: 'Company',
      render: (value: string, row: Competitor) => (
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
            <Target size={16} className="text-primary" />
          </div>
          <div>
            <div className="font-medium text-text-primary">{value}</div>
            <div className="text-sm text-text-secondary">{row.website}</div>
          </div>
        </div>
      )
    },
    {
      key: 'productDetails',
      header: 'Product',
      render: (value: string) => (
        <span className="text-text-secondary">{value}</span>
      )
    },
    {
      key: 'sentiment',
      header: 'Sentiment',
      render: (value: any, row: Competitor) => {
        const analysis = getAnalysisForCompetitor(row.competitorId);
        if (!analysis) return <span className="text-text-secondary">-</span>;
        
        const score = analysis.customerSentimentScore;
        const color = score >= 80 ? 'text-green-600' : score >= 60 ? 'text-yellow-600' : 'text-red-600';
        
        return <span className={`font-medium ${color}`}>{score}/100</span>;
      }
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (value: any, row: Competitor) => (
        <Button
          size="sm"
          variant="outline"
          onClick={() => handleAnalyzeCompetitor(row)}
        >
          Analyze
        </Button>
      )
    }
  ];

  const getSentimentIcon = (score: number) => {
    if (score >= 80) return <TrendingUp className="text-green-600" size={16} />;
    if (score >= 60) return <AlertCircle className="text-yellow-600" size={16} />;
    return <TrendingDown className="text-red-600" size={16} />;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-semibold text-text-primary">Competitor Analysis</h2>
          <p className="text-text-secondary">Analyze competitors and identify market opportunities</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <Input
            placeholder="Enter competitor website..."
            value={newCompetitorUrl}
            onChange={(e) => setNewCompetitorUrl(e.target.value)}
            className="w-full sm:w-64"
          />
          <Button size="md">Add Competitor</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <FeatureCard
          title="Active Competitors"
          description="Companies being monitored"
          icon={<Target size={24} />}
        >
          <div className="text-2xl font-bold text-primary">{competitors.length}</div>
        </FeatureCard>
        
        <FeatureCard
          title="Avg. Sentiment Score"
          description="Customer satisfaction rating"
          icon={<TrendingUp size={24} />}
        >
          <div className="text-2xl font-bold text-accent">82/100</div>
        </FeatureCard>
        
        <FeatureCard
          title="Market Opportunities"
          description="Identified gaps and weaknesses"
          icon={<AlertCircle size={24} />}
        >
          <div className="text-2xl font-bold text-yellow-600">7</div>
        </FeatureCard>
      </div>

      <div className="bg-surface rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Competitor Overview</h3>
        <DataTable columns={competitorColumns} data={competitors} />
      </div>

      <Modal
        isOpen={!!selectedCompetitor}
        onClose={() => setSelectedCompetitor(null)}
        title={`Analysis: ${selectedCompetitor?.name}`}
        size="xl"
      >
        {selectedCompetitor && (
          <div className="space-y-6">
            <div className="flex items-center space-x-4 p-4 bg-bg rounded-lg">
              <Globe size={24} className="text-primary" />
              <div>
                <h4 className="font-medium text-text-primary">{selectedCompetitor.name}</h4>
                <p className="text-text-secondary">{selectedCompetitor.website}</p>
                <p className="text-sm text-text-secondary mt-1">{selectedCompetitor.productDetails}</p>
              </div>
            </div>

            {(() => {
              const existingAnalysis = getAnalysisForCompetitor(selectedCompetitor.competitorId);
              if (existingAnalysis) {
                return (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-text-primary mb-3 flex items-center">
                        <TrendingUp size={16} className="mr-2 text-green-600" />
                        Strengths
                      </h4>
                      <ul className="space-y-2">
                        {existingAnalysis.strengths.map((strength, index) => (
                          <li key={index} className="text-text-secondary text-sm flex items-start">
                            <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-2 flex-shrink-0" />
                            {strength}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-text-primary mb-3 flex items-center">
                        <TrendingDown size={16} className="mr-2 text-red-600" />
                        Weaknesses
                      </h4>
                      <ul className="space-y-2">
                        {existingAnalysis.weaknesses.map((weakness, index) => (
                          <li key={index} className="text-text-secondary text-sm flex items-start">
                            <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-2 flex-shrink-0" />
                            {weakness}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              }
              return null;
            })()}

            {isAnalyzing && (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-text-secondary">Analyzing competitor data...</p>
              </div>
            )}

            {aiAnalysis && (
              <div className="space-y-4">
                <h4 className="font-medium text-text-primary">AI-Generated Analysis</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h5 className="font-medium text-green-800 mb-2">Strengths</h5>
                    <ul className="space-y-1">
                      {aiAnalysis.strengths.map((strength: string, index: number) => (
                        <li key={index} className="text-sm text-green-700">• {strength}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="p-4 bg-red-50 rounded-lg">
                    <h5 className="font-medium text-red-800 mb-2">Weaknesses</h5>
                    <ul className="space-y-1">
                      {aiAnalysis.weaknesses.map((weakness: string, index: number) => (
                        <li key={index} className="text-sm text-red-700">• {weakness}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h5 className="font-medium text-blue-800 mb-2">Opportunities</h5>
                    <ul className="space-y-1">
                      {aiAnalysis.opportunities.map((opportunity: string, index: number) => (
                        <li key={index} className="text-sm text-blue-700">• {opportunity}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};