import React from 'react';
import { Terminal, BookOpen, Layers, Cpu, Cat } from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const NavItem = ({ id, label, icon: Icon, active, onClick }: any) => (
  <button
    onClick={() => onClick(id)}
    className={`
      relative h-full px-6 flex items-center space-x-2 transition-all duration-300
      border-b-2 
      ${active 
        ? 'border-rhodes-cyan text-rhodes-cyan bg-gradient-to-t from-rhodes-cyanDim to-transparent' 
        : 'border-transparent text-gray-500 hover:text-white hover:bg-white/5'}
    `}
  >
    <Icon size={18} />
    <span className="font-sans font-bold tracking-widest text-sm">{label}</span>
    {active && (
      <span className="absolute bottom-0 left-0 w-full h-[1px] bg-rhodes-cyan shadow-[0_0_10px_#00f0ff]" />
    )}
  </button>
);

export const Navigation: React.FC<NavigationProps> = ({ activeTab, setActiveTab }) => {
  return (
    <nav className="fixed top-0 left-0 w-full h-16 bg-rhodes-black/90 backdrop-blur-md border-b border-white/10 z-50 flex justify-between items-center px-8">
      <div className="flex items-center space-x-4">
        {/* Cat Icon with Ripple Effect */}
        <div className="relative group flex items-center justify-center w-10 h-10 cursor-pointer">
           <div className="absolute inset-0 bg-rhodes-cyan rounded-full opacity-0 group-hover:opacity-20 transform scale-0 group-hover:scale-150 transition-all duration-500 ease-out"></div>
           <div className="absolute inset-0 border border-rhodes-cyan rounded-full opacity-0 group-hover:opacity-40 transform scale-0 group-hover:scale-125 transition-all duration-700 ease-out delay-75"></div>
           <Cat className="text-white group-hover:text-rhodes-cyan transition-colors" size={24} />
        </div>
        
        <div className="flex flex-col">
          <h1 className="text-xl font-display font-bold tracking-[0.2em] leading-none text-white">QIANYANG</h1>
          <span className="text-[10px] font-mono text-rhodes-subtext tracking-widest">千阳档案馆 v3.0</span>
        </div>
      </div>

      <div className="h-full flex space-x-1">
        <NavItem id="overview" label="概览" icon={Layers} active={activeTab === 'overview'} onClick={setActiveTab} />
        <NavItem id="dictionary" label="AIGC档案馆" icon={BookOpen} active={activeTab === 'dictionary'} onClick={setActiveTab} />
        <NavItem id="optimizer" label="优化器" icon={Cpu} active={activeTab === 'optimizer'} onClick={setActiveTab} />
        <NavItem id="structures" label="结构大全" icon={Terminal} active={activeTab === 'structures'} onClick={setActiveTab} />
      </div>

      <div className="hidden md:flex items-center space-x-4 text-xs font-mono text-rhodes-cyan">
        <span className="animate-pulse">SYSTEM: ONLINE</span>
        <div className="w-24 h-1 bg-gray-800 overflow-hidden">
          <div className="w-full h-full bg-rhodes-cyan animate-[progress_2s_ease-in-out_infinite]" />
        </div>
      </div>
    </nav>
  );
};