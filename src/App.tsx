import React, { useState } from 'react';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { TrendSpotter } from './components/features/TrendSpotter';
import { CompetitorAnalysis } from './components/features/CompetitorAnalysis';
import { MarketGaps } from './components/features/MarketGaps';
import { EarlyAdopters } from './components/features/EarlyAdopters';

function App() {
  const [activeTab, setActiveTab] = useState('trends');

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'trends':
        return <TrendSpotter />;
      case 'competitors':
        return <CompetitorAnalysis />;
      case 'gaps':
        return <MarketGaps />;
      case 'adopters':
        return <EarlyAdopters />;
      default:
        return <TrendSpotter />;
    }
  };

  return (
    <DashboardLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderActiveComponent()}
    </DashboardLayout>
  );
}

export default App;