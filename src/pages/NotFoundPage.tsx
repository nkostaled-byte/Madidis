import React from 'react';
import { PageType } from '../types';
import { HardHat, Home, Truck, Phone, AlertTriangle } from 'lucide-react';

interface NotFoundPageProps {
  onNavigate: (page: PageType) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="max-w-xl w-full bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl text-center space-y-6 relative p-8 sm:p-12">
        
        {/* Hazard stripes header bar */}
        <div className="absolute top-0 left-0 right-0 h-3 bg-hazard-stripes"></div>

        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/40 text-amber-400 flex items-center justify-center mx-auto mt-2">
          <AlertTriangle className="w-8 h-8 stroke-[2.2]" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-400">
            SITE DETOUR • ERROR 404
          </span>
          <h1 className="text-3xl sm:text-4xl font-black font-heading text-white uppercase">
            ROADBLOCK AHEAD
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
            Looks like you've wandered off the active site path. The page you are looking for has been moved or is under construction.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={() => onNavigate('home')}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase transition-all shadow-md flex items-center justify-center space-x-2"
          >
            <Home className="w-4 h-4" />
            <span>RETURN TO SAFETY HOME</span>
          </button>

          <button
            onClick={() => onNavigate('equipment')}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-800 font-bold text-xs uppercase transition-all flex items-center justify-center space-x-2"
          >
            <Truck className="w-4 h-4 text-amber-400" />
            <span>FLEET CATALOG</span>
          </button>
        </div>

        {/* Hazard stripes bottom bar */}
        <div className="absolute bottom-0 left-0 right-0 h-3 bg-hazard-stripes"></div>

      </div>
    </div>
  );
};
