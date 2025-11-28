import React, { useState } from 'react';
import { PROMPT_STRUCTURES } from '../constants';
import { StructureCategory } from '../types';
import { LayoutTemplate, FileText, Bot, Copy, ChevronDown, ChevronUp, Check, BookOpen, Brain } from 'lucide-react';

export const Structures: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<StructureCategory | 'all'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredStructures = activeCategory === 'all' 
    ? PROMPT_STRUCTURES 
    : PROMPT_STRUCTURES.filter(s => s.category === activeCategory);

  const categories = [
    { id: 'all', label: '全部', icon: LayoutTemplate },
    { id: 'visual', label: '视觉生成', icon: LayoutTemplate },
    { id: 'text', label: '文本创作', icon: FileText },
    { id: 'agent', label: '智能体/代码', icon: Bot },
  ];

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
    <div className="w-full min-h-screen bg-transparent pt-24 px-4 md:px-12 pb-12">
      <div className="max-w-6xl mx-auto">
        <div className="bg-rhodes-black/80 backdrop-blur-md p-6 mb-8 border-l-4 border-rhodes-yellow">
           <h2 className="text-3xl font-display text-white">
            STRUCTURAL_ARCHIVES
          </h2>
          <p className="text-rhodes-subtext font-sans mt-2">提示词结构化大全 - 涵盖文生图、视频脚本、HTML简历与AI编程工作流</p>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-4 mb-8 border-b border-white/10 pb-4 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`
                flex items-center gap-2 px-4 py-2 font-bold font-sans text-sm transition-all duration-300 shrink-0
                ${activeCategory === cat.id 
                  ? 'text-rhodes-black bg-rhodes-cyan' 
                  : 'text-gray-400 hover:text-white bg-white/5 hover:bg-white/10'}
              `}
            >
              <cat.icon size={16} />
              {cat.label}
            </button>
          ))}
        </div>

        <div className="space-y-6">
          {filteredStructures.map((struct, index) => {
            const isExpanded = expandedId === struct.id;

            return (
              <div 
                key={struct.id}
                className={`
                  bg-rhodes-black/90 border transition-all duration-300 relative group overflow-hidden backdrop-blur-sm
                  ${isExpanded ? 'border-rhodes-cyan shadow-[0_0_15px_rgba(0,240,255,0.1)]' : 'border-white/10 hover:border-white/30'}
                `}
              >
                {/* Header Bar */}
                <div 
                  onClick={() => toggleExpand(struct.id)}
                  className="bg-white/5 px-6 py-3 flex justify-between items-center border-b border-white/5 cursor-pointer hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-rhodes-cyan text-xs tracking-widest">
                      DOC_REF // {struct.id.toUpperCase()}
                    </span>
                    <span className="text-[10px] bg-gray-700 px-2 py-0.5 rounded text-gray-300 font-mono">
                      {struct.type.toUpperCase()}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-4">
                     {/* Action Buttons in Header */}
                    <button
                      onClick={(e) => handleCopy(struct.template, struct.id, e)}
                      className="flex items-center gap-2 px-3 py-1 bg-rhodes-cyan/10 text-rhodes-cyan hover:bg-rhodes-cyan hover:text-black transition-all text-xs font-bold font-sans rounded-sm border border-rhodes-cyan/30"
                      title="复制完整模版"
                    >
                      {copiedId === struct.id ? <Check size={14} /> : <Copy size={14} />}
                      {copiedId === struct.id ? 'COPIED' : '一键复制模版'}
                    </button>

                    <button className="text-gray-400 hover:text-white transition-colors">
                      {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </button>
                  </div>
                </div>

                {/* Main Content */}
                <div className="p-6 md:p-8 grid md:grid-cols-3 gap-8">
                  {/* Title & Desc */}
                  <div className="col-span-1">
                    <h3 className="text-2xl font-sans font-black text-white mb-1">{struct.title_cn}</h3>
                    <p className="text-xs text-gray-500 font-mono mb-3">{struct.title}</p>
                    <p className="text-sm text-gray-400 font-sans leading-relaxed">
                      {struct.description}
                    </p>
                    
                    {/* Expand Detail Button */}
                    <button 
                      onClick={() => toggleExpand(struct.id)}
                      className="mt-6 flex items-center gap-2 text-sm font-bold text-rhodes-cyan hover:text-white transition-colors group/btn"
                    >
                      <BookOpen size={16} />
                      {isExpanded ? '收起解析 (COLLAPSE)' : '详细结构案例 (DETAILS)'}
                      <span className="block h-[1px] w-0 group-hover/btn:w-full bg-current transition-all duration-300"></span>
                    </button>
                  </div>

                  {/* Formula Display */}
                  <div className="col-span-2 space-y-6">
                    <div>
                      <h4 className="font-mono text-xs text-rhodes-subtext mb-2 uppercase flex items-center gap-2">
                        <LayoutTemplate size={12}/> Structure Formula // 结构公式
                      </h4>
                      <div className="flex flex-wrap gap-2 items-center">
                         {struct.formula_cn.split('+').map((part, i) => (
                           <React.Fragment key={i}>
                             <span className="px-3 py-2 border border-rhodes-cyan/30 text-rhodes-cyan text-sm font-sans bg-rhodes-cyan/5 rounded-sm whitespace-nowrap">
                               {part.trim()}
                             </span>
                             {i < struct.formula_cn.split('+').length - 1 && (
                               <span className="text-gray-600">+</span>
                             )}
                           </React.Fragment>
                         ))}
                      </div>
                    </div>

                    {/* Expanded Content: Logic & Template */}
                    {isExpanded && (
                      <div className="animate-[fadeIn_0.3s_ease-out] space-y-6 pt-4 border-t border-white/10">
                        
                        {/* Logic Analysis */}
                        <div className="bg-rhodes-panel/50 p-4 border-l-2 border-rhodes-yellow">
                           <h4 className="font-mono text-xs text-rhodes-yellow mb-2 uppercase flex items-center gap-2">
                             <Brain size={14}/> Logic Analysis // 结构逻辑解析
                           </h4>
                           <p className="text-sm text-gray-300 font-sans leading-relaxed">
                             {struct.logic}
                           </p>
                        </div>

                        {/* Full Template Code Block */}
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <h4 className="font-mono text-xs text-rhodes-subtext uppercase flex items-center gap-2">
                              <FileText size={12}/> Full Template Source // 完整模版
                            </h4>
                            <button
                               onClick={(e) => handleCopy(struct.template, struct.id, e)}
                               className="text-xs text-gray-500 hover:text-white flex items-center gap-1"
                            >
                              <Copy size={12} /> COPY
                            </button>
                          </div>
                          <div className="bg-black/50 p-4 font-mono text-xs text-gray-400 border border-white/10 rounded overflow-x-auto whitespace-pre-wrap">
                            {struct.template}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Example (Always visible, simpler view when collapsed) */}
                    {!isExpanded && (
                      <div>
                        <h4 className="font-mono text-xs text-rhodes-subtext mb-2 uppercase">Preview // 预览</h4>
                        <div className="bg-rhodes-dark p-3 border-l-2 border-white/10 text-gray-500 font-mono text-xs truncate">
                          {struct.example}
                        </div>
                      </div>
                    )}

                    {/* Full Example when expanded */}
                    {isExpanded && (
                      <div>
                        <h4 className="font-mono text-xs text-rhodes-subtext mb-2 uppercase">Execution Example // 实战案例</h4>
                        <div className="bg-rhodes-dark p-4 border-l-2 border-white/20 text-gray-300 font-mono text-xs leading-relaxed break-all">
                          {struct.example}
                        </div>
                      </div>
                    )}

                  </div>
                </div>
                
                {/* Decorative Lines */}
                <div className="absolute bottom-0 left-0 w-2 h-2 bg-rhodes-yellow" />
                <div className="absolute top-0 right-0 w-2 h-2 bg-rhodes-cyan" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};