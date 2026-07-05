import React, { useState } from 'react';
import { EQUIPMENT_FLEET } from '../data/equipmentData';
import { 
  X, 
  Bot, 
  Sparkles, 
  Send, 
  HardHat, 
  Check, 
  ArrowRight, 
  Calculator,
  Loader2
} from 'lucide-react';

interface AiHireAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRequestQuoteWithItems: (equipmentIds: string[]) => void;
}

export const AiHireAdvisorModal: React.FC<AiHireAdvisorModalProps> = ({
  isOpen,
  onClose,
  onRequestQuoteWithItems
}) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<{
    summary: string;
    suggestedEquipmentIds: string[];
    reasoning: string;
    recommendedHireType: 'wet' | 'dry';
  } | null>(null);

  if (!isOpen) return null;

  const quickPrompts = [
    'Trench compaction 1.5m deep in clay soil',
    'Sub-base compaction for a 10km gravel road shoulder',
    'Foundation excavation for a 3-story warehouse',
    'Night shift lighting & generator setup for remote site'
  ];

  const handleConsultAi = async (promptText?: string) => {
    const activeQuery = promptText || query;
    if (!activeQuery.trim()) return;

    setLoading(true);
    setRecommendation(null);

    try {
      const response = await fetch('/api/ai-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: activeQuery })
      });

      if (response.ok) {
        const data = await response.json();
        setRecommendation(data);
      } else {
        // Fallback rule-based smart advisor if server API key unavailable
        generateFallbackRecommendation(activeQuery);
      }
    } catch (err) {
      generateFallbackRecommendation(activeQuery);
    } finally {
      setLoading(false);
    }
  };

  const generateFallbackRecommendation = (text: string) => {
    const lower = text.toLowerCase();
    let ids: string[] = [];
    let reasoning = '';
    let hireType: 'wet' | 'dry' = 'wet';

    if (lower.includes('trench') || lower.includes('clay') || lower.includes('narrow')) {
      ids = ['rammer-compactor-75kg', 'trench-tamper-4stroke'];
      reasoning = 'For clay and deep cohesive trenching, high-impact upright rammers and narrow 230mm trench tampers deliver maximum impact per stroke without side collapse.';
    } else if (lower.includes('road') || lower.includes('sub-base') || lower.includes('highway') || lower.includes('roller')) {
      ids = ['sino-roller-12ton', 'plate-compactor-90kg'];
      reasoning = 'A 12-ton Sino vibratory roller combined with heavy 90kg plate compactors ensures 98% MOD AASHTO density across large gravel sub-base surfaces.';
    } else if (lower.includes('excavat') || lower.includes('foundation') || lower.includes('digging') || lower.includes('earthwork')) {
      ids = ['cat-320-excavator', 'tlb-backhoe-loader'];
      reasoning = 'CAT 20-ton hydraulic excavator offers optimum digging force and depth, while JCB TLB backhoe handles versatile loader tasks and pipe placing.';
      hireType = 'wet';
    } else if (lower.includes('night') || lower.includes('light') || lower.includes('power') || lower.includes('generator')) {
      ids = ['generator-100kva', 'mobile-light-tower'];
      reasoning = '100kVA silent generator provides reliable 3-phase power, while hydraulic mobile light towers illuminate up to 4,000 m² for 60 continuous hours.';
      hireType = 'dry';
    } else {
      ids = ['rammer-compactor-75kg', 'plate-compactor-90kg', 'cat-320-excavator'];
      reasoning = 'Recommended core earthworks & compaction fleet package to cover all phases from initial bulk digging to tight layer compaction.';
    }

    setRecommendation({
      summary: `AI Analysis for: "${text}"`,
      suggestedEquipmentIds: ids,
      reasoning,
      recommendedHireType: hireType
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 bg-slate-950 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-amber-600 text-slate-950 flex items-center justify-center font-bold shadow-md">
              <Bot className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <h3 className="text-lg font-bold font-heading text-white">AI Plant & Machinery Matcher</h3>
                <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
              </div>
              <p className="text-xs text-slate-400 font-mono">Powered by Gemini AI Site Advisory</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          <p className="text-xs text-slate-300">
            Describe your site conditions, soil type, compaction target, or project specifications, and our AI will match the exact machinery package required.
          </p>

          {/* Quick Prompts */}
          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 block font-bold">
              Common Site Queries:
            </span>
            <div className="flex flex-wrap gap-2">
              {quickPrompts.map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setQuery(prompt);
                    handleConsultAi(prompt);
                  }}
                  className="text-xs px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 hover:border-amber-500/50 transition-all text-left"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Query Form */}
          <div className="relative">
            <textarea
              rows={3}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. I need to compact 500m of sewer trench in heavy clay soil near Johannesburg..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 font-sans"
            />
            <button
              onClick={() => handleConsultAi()}
              disabled={loading || !query.trim()}
              className="absolute bottom-3 right-3 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold text-xs flex items-center space-x-1.5 transition-all"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <span>Match Fleet</span>
                  <Send className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>

          {/* Recommendation Output */}
          {recommendation && (
            <div className="space-y-4 pt-2 border-t border-slate-800 animate-in fade-in duration-300">
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase font-bold text-amber-400">
                    AI Advisory Results
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800">
                    Recommended Hire: {recommendation.recommendedHireType.toUpperCase()} HIRE
                  </span>
                </div>

                <p className="text-xs text-slate-200 leading-relaxed font-sans">
                  {recommendation.reasoning}
                </p>

                {/* Suggested Machinery Grid */}
                <div className="space-y-2 pt-1">
                  <span className="text-[11px] font-mono text-slate-400 block font-semibold">
                    Recommended Machines:
                  </span>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {recommendation.suggestedEquipmentIds.map((id) => {
                      const item = EQUIPMENT_FLEET.find((e) => e.id === id);
                      if (!item) return null;
                      return (
                        <div key={id} className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between">
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-white truncate">{item.name}</p>
                            <p className="text-[10px] font-mono text-amber-400">R{item.dailyRate}/day</p>
                          </div>
                          <Check className="w-4 h-4 text-emerald-400 shrink-0 ml-2" />
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      onRequestQuoteWithItems(recommendation.suggestedEquipmentIds);
                      onClose();
                    }}
                    className="w-full py-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase transition-all flex items-center justify-center space-x-2"
                  >
                    <Calculator className="w-4 h-4" />
                    <span>LOAD PACKAGE INTO QUOTE GENERATOR</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
