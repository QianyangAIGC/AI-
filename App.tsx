import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Dictionary } from './components/Dictionary';
import { Optimizer } from './components/Optimizer';
import { Structures } from './components/Structures';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <Hero onEnter={() => setActiveTab('dictionary')} />;
      case 'dictionary':
        return <Dictionary />;
      case 'optimizer':
        return <Optimizer />;
      case 'structures':
        return <Structures />;
      default:
        return <Hero onEnter={() => setActiveTab('dictionary')} />;
    }
  };

  return (
    <div className="min-h-screen bg-rhodes-black text-rhodes-text selection:bg-rhodes-cyan selection:text-black">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="relative z-10 animate-[fadeIn_0.5s_ease-in-out]">
        {renderContent()}
      </main>

      {/* Global Footer / Status Bar */}
      <footer className="fixed bottom-0 left-0 w-full h-8 bg-rhodes-black border-t border-white/10 flex justify-between items-center px-4 z-50 text-[10px] font-mono text-gray-600 uppercase tracking-widest">
        <div className="flex gap-4">
          <span>Connection: Stable</span>
          <span>Latency: 12ms</span>
        </div>
        <div className="flex gap-4">
          <span>© AIGC TERRA // HYPERGRYPH_STYLE_TRIBUTE</span>
          <span>BUILD 2024.10.15</span>
        </div>
      </footer>
    </div>
  );
};

export default App;