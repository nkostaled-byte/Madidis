import React, { useState } from 'react';
import { PageType, EquipmentItem } from '../types';
import { EQUIPMENT_FLEET } from '../data/equipmentData';
import { 
  Search, 
  Filter, 
  Truck, 
  Check, 
  Calculator, 
  ShieldCheck, 
  ArrowRight,
  Sparkles,
  Bot
} from 'lucide-react';

interface EquipmentPageProps {
  onOpenQuoteModal: (equipmentId?: string) => void;
  onSelectEquipment: (item: EquipmentItem) => void;
  onOpenAiAdvisorModal: () => void;
}

export const EquipmentPage: React.FC<EquipmentPageProps> = ({
  onOpenQuoteModal,
  onSelectEquipment,
  onOpenAiAdvisorModal
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'All Equipment' },
    { id: 'compaction', label: 'Compaction Equipment' },
    { id: 'earthmoving', label: 'Earthmoving & Excavators' },
    { id: 'paving', label: 'Rollers & Paving' },
    { id: 'generators', label: 'Power & Generators' },
    { id: 'lifting', label: 'Lighting & Site Utilities' }
  ];

  const filteredFleet = EQUIPMENT_FLEET.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-12 pb-16">
      
      {/* HERO HEADER */}
      <section className="relative py-16 bg-slate-950 border-b border-slate-800 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono text-xs font-bold uppercase">
            <Truck className="w-3.5 h-3.5" />
            <span>FULL PLANT FLEET CATALOG</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-heading text-white uppercase tracking-tight">
            PREMIUM EQUIPMENT FOR EVERY JOB
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl font-sans leading-relaxed">
            Tier-1 compaction rammers, plate compactors, trench tampers, smooth drum rollers, excavators, and generators. Meticulously maintained and ready for immediate jobsite deployment.
          </p>

          <div className="pt-2">
            <button
              onClick={onOpenAiAdvisorModal}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-900 border border-amber-500/30 text-amber-400 text-xs font-bold hover:bg-slate-800 transition-all shadow-md"
            >
              <Bot className="w-4 h-4" />
              <span>Unsure which machine fits your site specs? Consult AI Matcher</span>
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            </button>
          </div>
        </div>
      </section>

      {/* SEARCH & CATEGORY FILTERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                      : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search equipment..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 font-sans"
            />
          </div>

        </div>

        {/* FLEET GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFleet.map((item) => (
            <div
              key={item.id}
              className="group bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between shadow-xl"
            >
              <div>
                {/* Image */}
                <div className="relative aspect-4/3 overflow-hidden bg-slate-950">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute top-3 left-3 flex items-center space-x-2">
                    <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded bg-amber-500 text-slate-950 uppercase">
                      {item.categoryLabel}
                    </span>
                    {item.badge && (
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-950 text-amber-400 border border-amber-500/40 uppercase">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur px-2.5 py-1 rounded text-[11px] font-mono text-emerald-400 border border-slate-800">
                    {item.availability}
                  </div>
                </div>

                {/* Details */}
                <div className="p-5 space-y-3">
                  <h3 className="text-lg font-bold font-heading text-white group-hover:text-amber-400 transition-colors">
                    {item.name}
                  </h3>

                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {item.shortDesc}
                  </p>

                  {/* Specs Pill Table */}
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                    <div>
                      <span className="text-slate-500 block text-[10px] uppercase">Operating Weight</span>
                      <strong className="text-slate-200">{item.operatingWeight}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[10px] uppercase">Power / Engine</span>
                      <strong className="text-slate-200">{item.powerOutput}</strong>
                    </div>
                  </div>

                  {/* Features list bullet */}
                  <div className="space-y-1 text-xs text-slate-400">
                    <div className="flex items-center space-x-1.5 text-[11px]">
                      <Check className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span>{item.features[0]}</span>
                    </div>
                  </div>

                </div>
              </div>

              {/* Footer */}
              <div className="p-5 pt-0 space-y-3">
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono">
                  <div>
                    <span className="text-[10px] text-slate-500 block">Daily Hire Rate</span>
                    <span className="text-base font-black text-amber-400">
                      R{item.dailyRate.toLocaleString()} / day
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-500 block">Hire Option</span>
                    <span className="text-xs font-bold text-slate-300">
                      {item.wetHireAvailable ? 'Wet & Dry Hire' : 'Dry Hire'}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onSelectEquipment(item)}
                    className="py-2.5 px-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-xs text-slate-200 font-semibold transition-colors"
                  >
                    View Specs
                  </button>
                  
                  <button
                    onClick={() => onOpenQuoteModal(item.id)}
                    className="py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase transition-all shadow-md flex items-center justify-center space-x-1"
                  >
                    <Calculator className="w-3.5 h-3.5" />
                    <span>Get Quote</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {filteredFleet.length === 0 && (
          <div className="text-center py-16 bg-slate-900 rounded-2xl border border-slate-800 space-y-3">
            <p className="text-slate-400 text-sm">No equipment found matching your search term.</p>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="px-4 py-2 rounded-lg bg-amber-500 text-slate-950 text-xs font-bold"
            >
              Reset Search Filters
            </button>
          </div>
        )}

      </section>

    </div>
  );
};
