import React, { useState, useRef } from 'react';
import { optimizeUserPrompt, reverseImageToPrompt } from '../services/geminiService';
import { Cpu, Loader2, Save, Sparkles, Image as ImageIcon, Upload, ScanEye, Bot } from 'lucide-react';

export const Optimizer: React.FC = () => {
  const [activeTool, setActiveTool] = useState<'text' | 'image'>('text');
  
  // Text State
  const [keywords, setKeywords] = useState('');
  const [mode, setMode] = useState<'image' | 'video' | 'script' | 'agent'>('image');
  
  // Image State
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Common State
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ optimized: string; explanation: string } | null>(null);

  const handleOptimize = async () => {
    if (!keywords.trim()) return;
    setLoading(true);
    setResult(null);
    const data = await optimizeUserPrompt(keywords, mode);
    setResult(data);
    setLoading(false);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
      setResult(null); // Clear previous results
    }
  };

  const handleReversePrompt = async () => {
    if (!selectedImage || !imageFile) return;
    setLoading(true);
    
    // Extract base64 data without prefix
    const base64Data = selectedImage.split(',')[1];
    const mimeType = imageFile.type;

    const data = await reverseImageToPrompt(base64Data, mimeType);
    setResult({ optimized: data.prompt, explanation: data.analysis });
    setLoading(false);
  };

  const modeLabels: Record<string, string> = {
    image: '绘图 (Image)',
    video: '视频 (Video)',
    script: '剧本 (Script)',
    agent: '智能体 (Agent)'
  };

  const placeholders: Record<string, string> = {
    image: "例如：赛博朋克 女孩 下雨 霓虹灯 悲伤 (Supports natural language)",
    video: "例如：无人机航拍 城市夜景 车流延时 电影感",
    script: "例如：两个侦探在雨夜的巷子里争吵，情绪激动，悬疑风格",
    agent: "例如：帮我做一个精通React的前端面试官Agent，风格严厉但专业，需要提供代码题"
  };

  return (
    <div className="w-full min-h-screen bg-transparent pt-24 px-4 md:px-24 flex flex-col items-center pb-20">
      
      <div className="w-full max-w-4xl relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4 bg-rhodes-black/80 backdrop-blur p-6 rounded-t-sm">
          <div>
            <h2 className="text-3xl font-display text-white">NEURAL OPTIMIZER</h2>
            <p className="font-sans font-bold text-rhodes-cyan mt-1">AI 提示词智能整合与反推</p>
          </div>
          <Cpu className="text-rhodes-cyan animate-pulse" />
        </div>

        {/* Tool Selector Tabs */}
        <div className="flex space-x-1 mb-4">
          <button
            onClick={() => { setActiveTool('text'); setResult(null); }}
            className={`flex-1 py-3 font-display font-bold tracking-widest uppercase transition-colors flex items-center justify-center gap-2
              ${activeTool === 'text' 
                ? 'bg-rhodes-cyan text-black' 
                : 'bg-rhodes-black/80 text-gray-500 hover:text-white border border-white/5'}
            `}
          >
            <Sparkles size={16}/> Text to Prompt // 关键词优化
          </button>
          <button
            onClick={() => { setActiveTool('image'); setResult(null); }}
            className={`flex-1 py-3 font-display font-bold tracking-widest uppercase transition-colors flex items-center justify-center gap-2
              ${activeTool === 'image' 
                ? 'bg-rhodes-cyan text-black' 
                : 'bg-rhodes-black/80 text-gray-500 hover:text-white border border-white/5'}
            `}
          >
            <ScanEye size={16}/> Image to Prompt // 图片反推
          </button>
        </div>

        {/* Input Console */}
        <div className="bg-rhodes-black/90 border border-white/20 p-1 backdrop-blur-md min-h-[300px]">
          <div className="bg-rhodes-panel/50 p-6 border border-black/50 relative overflow-hidden h-full flex flex-col">
            
            {activeTool === 'text' ? (
              <>
                 {/* Text Mode UI */}
                <div className="flex space-x-4 mb-6 flex-wrap gap-y-2">
                  {['image', 'video', 'script', 'agent'].map((m) => (
                    <button
                      key={m}
                      onClick={() => setMode(m as any)}
                      className={`
                        px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest border transition-all flex items-center gap-2
                        ${mode === m 
                          ? 'bg-rhodes-cyan text-black border-rhodes-cyan shadow-[0_0_10px_rgba(0,240,255,0.3)]' 
                          : 'bg-transparent text-gray-500 border-gray-700 hover:border-white hover:text-white'}
                      `}
                    >
                      {m === 'agent' && <Bot size={14} />}
                      {modeLabels[m]}
                    </button>
                  ))}
                </div>

                <div className="relative group flex-1">
                  <span className="absolute top-3 left-3 font-mono text-rhodes-cyan text-xs pointer-events-none">
                    INPUT_STREAM &gt; 输入中文关键词 / 描述
                  </span>
                  <textarea
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                    placeholder={placeholders[mode]}
                    className="w-full h-40 bg-black/50 border border-white/10 p-4 pl-4 pt-8 text-white font-sans text-sm focus:outline-none focus:border-rhodes-cyan resize-none placeholder-gray-600 leading-relaxed"
                  />
                </div>

                <div className="mt-4 flex justify-end">
                  <button
                    onClick={handleOptimize}
                    disabled={loading}
                    className={`
                      flex items-center gap-2 px-8 py-2 font-display font-bold tracking-widest uppercase
                      transition-all duration-300 clip-diagonal
                      ${loading 
                        ? 'bg-gray-700 text-gray-400 cursor-not-allowed' 
                        : 'bg-white text-black hover:bg-rhodes-cyan hover:shadow-[0_0_15px_rgba(0,240,255,0.4)]'}
                    `}
                  >
                    {loading ? <Loader2 className="animate-spin" size={16}/> : <Sparkles size={16} />}
                    {loading ? 'CALCULATING...' : 'EXECUTE // 执行优化'}
                  </button>
                </div>
              </>
            ) : (
              <>
                {/* Image Mode UI */}
                <div 
                  className="flex-1 border-2 border-dashed border-white/20 hover:border-rhodes-cyan transition-colors rounded-sm flex flex-col items-center justify-center relative cursor-pointer group bg-black/30"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*"
                    onChange={handleImageUpload}
                  />
                  
                  {selectedImage ? (
                    <img 
                      src={selectedImage} 
                      alt="Preview" 
                      className="max-h-64 object-contain shadow-2xl border border-white/10"
                    />
                  ) : (
                    <div className="text-center p-8">
                       <Upload className="w-12 h-12 text-gray-600 group-hover:text-rhodes-cyan mx-auto mb-4 transition-colors" />
                       <p className="font-sans font-bold text-gray-400">点击上传图片进行分析</p>
                       <p className="font-mono text-xs text-gray-600 mt-2">SUPPORTS JPG, PNG, WEBP</p>
                    </div>
                  )}
                  
                  {selectedImage && (
                     <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <p className="font-display font-bold text-white tracking-widest">CHANGE IMAGE</p>
                     </div>
                  )}
                </div>

                <div className="mt-4 flex justify-between items-center">
                  <span className="text-xs text-gray-500 font-mono">VISION MODEL: GEMINI-2.5-FLASH</span>
                  <button
                    onClick={handleReversePrompt}
                    disabled={loading || !selectedImage}
                    className={`
                      flex items-center gap-2 px-8 py-2 font-display font-bold tracking-widest uppercase
                      transition-all duration-300 clip-diagonal
                      ${loading || !selectedImage
                        ? 'bg-gray-700 text-gray-400 cursor-not-allowed' 
                        : 'bg-white text-black hover:bg-rhodes-cyan hover:shadow-[0_0_15px_rgba(0,240,255,0.4)]'}
                    `}
                  >
                    {loading ? <Loader2 className="animate-spin" size={16}/> : <ScanEye size={16} />}
                    {loading ? 'ANALYZING...' : 'REVERSE // 反推'}
                  </button>
                </div>
              </>
            )}

          </div>
        </div>

        {/* Output Console */}
        {result && (
          <div className="mt-8 animate-[fadeIn_0.5s_ease-out]">
            <div className="flex items-center gap-2 mb-2 bg-black/50 w-fit px-3 py-1 rounded-t">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="font-mono text-xs text-green-500">
                {activeTool === 'text' ? 'OPTIMIZATION COMPLETE' : 'IMAGE ANALYSIS COMPLETE'}
              </span>
            </div>
            
            <div className="bg-rhodes-black/95 border-l-4 border-rhodes-cyan p-6 relative shadow-2xl">
              <div className="mb-6">
                <h3 className="text-white font-sans font-bold text-lg mb-2 flex items-center gap-2">
                  提示词结果 <span className="text-xs font-mono text-gray-500 font-normal">PROMPT_RESULT</span>
                </h3>
                <div className="bg-rhodes-dark p-4 font-mono text-sm text-rhodes-cyan border border-white/5 break-words rounded relative whitespace-pre-wrap">
                  {result.optimized}
                  <button 
                    onClick={() => navigator.clipboard.writeText(result.optimized)}
                    className="absolute top-2 right-2 text-gray-500 hover:text-white transition-colors p-2 bg-black/50 rounded"
                    title="Copy"
                  >
                    <Save size={16} />
                  </button>
                </div>
              </div>
              
              <div>
                <h3 className="text-rhodes-yellow font-sans font-bold text-sm mb-2">
                   {activeTool === 'text' ? '优化解析 (ANALYSIS)' : '视觉元素识别 (VISUAL_ANALYSIS)'}
                </h3>
                <p className="font-sans text-gray-300 text-sm leading-relaxed border-l border-gray-700 pl-3">
                  "{result.explanation}"
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};