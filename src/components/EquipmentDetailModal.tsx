import React from 'react';
import { EquipmentItem } from '../types';
import { 
  X, 
  HardHat, 
  Zap, 
  Weight, 
  Fuel, 
  ShieldCheck, 
  CheckCircle2, 
  Calculator, 
  Calendar, 
  ArrowRight 
} from 'lucide-react';

interface EquipmentDetailModalProps {
  equipment: EquipmentItem | null;
  onClose: () => void;
  onRequestQuote: (equipmentId: string) => void;
}

export const EquipmentDetailModal: React.FC<EquipmentDetailModalProps> = ({
  equipment,
  onClose,
  onRequestQuote
}) => {
  if (!equipment) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 bg-slate-950 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30 uppercase">
              {equipment.categoryLabel}
            </span>
            {equipment.badge && (
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-amber-500 text-slate-950 uppercase">
                {equipment.badge}
              </span>
            )}
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Image & Quick Info */}
            <div className="space-y-4">
              <div className="relative rounded-2xl overflow-hidden aspect-4/3 border border-slate-800 bg-slate-950">
                <img 
                  src={equipment.image} 
                  alt={equipment.name}
                  className="w-full h-full object-cover" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono text-white bg-slate-900/90 backdrop-blur p-2.5 rounded-xl border border-slate-700">
                  <div className="flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>{equipment.availability}</span>
                  </div>
                  {equipment.wetHireAvailable && (
                    <span className="text-amber-400 font-bold">Wet & Dry Hire</span>
                  )}
                </div>
              </div>

              {/* Rate Badges */}
              <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-slate-950 border border-slate-800">
                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">Daily Rate</span>
                  <span className="text-lg font-black font-mono text-amber-400">
                    ZAR R{equipment.dailyRate.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-slate-500 block">excl. VAT & transport</span>
                </div>

                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">Weekly Rate</span>
                  <span className="text-lg font-black font-mono text-slate-200">
                    ZAR R{equipment.weeklyRate.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-emerald-400 block font-mono">Best Value</span>
                </div>
              </div>
            </div>

            {/* Title & Detailed Specs */}
            <div className="space-y-5">
              <div>
                <h2 className="text-2xl font-black font-heading text-white">
                  {equipment.name}
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed mt-2">
                  {equipment.fullDesc}
                </p>
              </div>

              {/* Technical Specifications Table */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold mb-3">
                  Technical Specifications
                </h4>

                <div className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden divide-y divide-slate-800/80 text-xs">
                  {equipment.specs.map((spec, idx) => (
                    <div key={idx} className="p-2.5 flex items-center justify-between">
                      <span className="text-slate-400 font-mono">{spec.label}</span>
                      <span className="font-bold text-slate-200 text-right">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Features */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold mb-2">
                  Key Features & Safety Certifications
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {equipment.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct CTA */}
              <div className="pt-2">
                <button
                  onClick={() => {
                    onRequestQuote(equipment.id);
                    onClose();
                  }}
                  className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm tracking-wide uppercase transition-all shadow-lg shadow-amber-500/20 flex items-center justify-center space-x-2"
                >
                  <Calculator className="w-4 h-4 stroke-[2.5]" />
                  <span>REQUEST HIRE QUOTE FOR THIS MACHINE</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
