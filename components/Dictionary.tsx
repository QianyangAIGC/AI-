import React, { useState } from 'react';
import { DICTIONARY_DATA } from '../constants';
import { Copy, Check, Info, X } from 'lucide-react';
import { PromptTag } from '../types';

export const Dictionary: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('camera');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleCopy = (text: string, id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="w-full min-h-screen bg-transparent pt-24 px-4 md:px-12 pb-12 flex flex-col md:flex-row gap-8">
      
      {/* Sidebar Categories */}
      <div className="w-full md:w-64 flex flex-col space-y-2 shrink-0">
        <h2 className="text-xl font-display text-white mb-6 pl-2 border-l-4 border-rhodes-cyan">
          DATA_MODULES
        </h2>
        {Object.entries(DICTIONARY_DATA).map(([key, section]) => {
          const Icon = section.icon;
          const isActive = activeCategory === key;
          return (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`
                group flex items-center justify-between p-4 border transition-all duration-300 clip-diagonal
                ${isActive 
                  ? 'bg-rhodes-cyan text-black border-rhodes-cyan' 
                  : 'bg-rhodes-black/80 backdrop-blur-sm text-gray-400 border-white/10 hover:border-rhodes-cyan hover:text-white'}
              `}
            >
              <div className="flex items-center gap-3">
                <Icon size={18} />
                <div className="flex flex-col items-start">
                   <span className="font-sans font-bold text-sm tracking-wider">{section.title_cn}</span>
                   <span className="font-mono text-[10px] opacity-60 uppercase">{section.title}</span>
                </div>
              </div>
              <div className={`w-2 h-2 ${isActive ? 'bg-black' : 'bg-rhodes-cyan'} rotate-45`} />
            </button>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="flex-1">
        <div className="mb-8 p-6 bg-rhodes-black/80 backdrop-blur-md border border-white/10 relative overflow-hidden rounded-sm">
           <div className="absolute top-0 right-0 p-2 opacity-10">
              {React.createElement(DICTIONARY_DATA[activeCategory].icon, { size: 120 })}
           </div>
           <h3 className="text-3xl font-sans font-bold text-white mb-2 relative z-10">
             {DICTIONARY_DATA[activeCategory].title_cn}
           </h3>
           <p className="font-mono text-rhodes-cyan text-sm relative z-10">
             // 选择标签查看详解 (CLICK TO EXPAND)
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {DICTIONARY_DATA[activeCategory].tags.map((tag: PromptTag) => {
            const isExpanded = expandedId === tag.id;
            
            return (
              <div 
                key={tag.id}
                onClick={() => toggleExpand(tag.id)}
                className={`
                  relative bg-rhodes-panel/90 backdrop-blur border transition-all cursor-pointer group clip-tag overflow-hidden
                  ${isExpanded ? 'border-rhodes-cyan row-span-2' : 'border-white/5 hover:border-rhodes-cyan hover:bg-rhodes-cyan/5'}
                `}
                style={{ minHeight: isExpanded ? '200px' : '140px' }}
              >
                <div className="p-5 h-full flex flex-col">
                  {/* Header */}
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-sans font-bold text-lg text-white group-hover:text-rhodes-cyan transition-colors">
                        {tag.label_cn}
                      </h4>
                      <span className="text-xs font-mono text-gray-500">{tag.label}</span>
                    </div>
                    {/* Copy Button */}
                    <button 
                      onClick={(e) => handleCopy(tag.value, tag.id, e)}
                      className="p-2 hover:bg-white/10 rounded-full transition-colors z-20"
                      title="复制提示词"
                    >
                       {copiedId === tag.id ? <Check size={18} className="text-green-400" /> : <Copy size={18} className="text-rhodes-subtext" />}
                    </button>
                  </div>

                  {/* Short Desc */}
                  {!isExpanded && (
                    <p className="text-xs font-sans text-gray-400 mb-4 line-clamp-2">
                      {tag.description}
                    </p>
                  )}

                  {/* Expanded Content: Deep Dive */}
                  {isExpanded && (
                    <div className="flex-1 mt-2 animate-[fadeIn_0.3s_ease-out]">
                      <div className="border-t border-white/10 pt-2 mb-2">
                        <span className="flex items-center gap-2 text-rhodes-yellow font-mono text-[10px] mb-1">
                          <Info size={12}/> 概念解读 (CONCEPT)
                        </span>
                        <p className="text-sm text-gray-300 leading-relaxed font-sans">
                          {tag.explanation}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Value Display (Always Visible at bottom) */}
                  <div className="mt-auto pt-3">
                     <div className="bg-black/60 p-2 font-mono text-[10px] text-rhodes-cyan truncate border-l-2 border-rhodes-cyan">
                      {tag.value}
                    </div>
                  </div>
                </div>
                
                {/* Corner decor */}
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-rhodes-cyan opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};