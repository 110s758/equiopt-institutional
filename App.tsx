import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import PricingEngine from './components/PricingEngine';
import Workflow from './components/Workflow';
import Basics from './components/Basics';
import { PageView } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<PageView>(PageView.WORKFLOW);

  const renderContent = () => {
    switch (currentView) {
      case PageView.BASICS:
        return <Basics />;
      case PageView.PRICING:
        return <PricingEngine />;
      case PageView.WORKFLOW:
        return <Workflow />;
      default:
        return <Workflow />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-900 text-slate-200 font-sans overflow-hidden">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      <main className="flex-1 ml-64 relative h-full bg-slate-900 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black">
        {/* Ambient background effects */}
        <div className="absolute top-0 left-0 w-full h-96 bg-blue-900/10 blur-[100px] pointer-events-none"></div>
        
        {/* Main Content Area */}
        <div className="relative z-10 h-full">
           {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;