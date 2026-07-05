import React from 'react';
import { ProjectItem } from '../types';
import { X, MapPin, Calendar, Building, CheckCircle2, Calculator, ArrowRight } from 'lucide-react';

interface ProjectLightboxModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestQuote: () => void;
}

export const ProjectLightboxModal: React.FC<ProjectLightboxModalProps> = ({
  project,
  onClose,
  onRequestQuote
}) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 bg-slate-950 border-b border-slate-800">
          <div>
            <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30 uppercase">
              {project.category}
            </span>
            <h3 className="text-lg font-bold font-heading text-white mt-1">
              {project.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          <div className="relative rounded-2xl overflow-hidden aspect-16/9 border border-slate-800 bg-slate-950">
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-full object-cover" 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Meta details */}
            <div className="space-y-3 bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs">
              <div className="flex items-center space-x-2 text-slate-300">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{project.location}</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-300">
                <Building className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Client: {project.client}</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-300">
                <Calendar className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Duration: {project.duration} ({project.completionDate})</span>
              </div>
            </div>

            {/* Description & Metrics */}
            <div className="md:col-span-2 space-y-4">
              <p className="text-sm text-slate-300 leading-relaxed">
                {project.description}
              </p>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold mb-2">
                  Key Deliverables & Performance Metrics
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {project.keyMetrics.map((m, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-xs">
                      <span className="text-slate-400 block text-[10px]">{m.label}</span>
                      <span className="font-bold text-amber-400 font-mono">{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold mb-2">
                  Plant Equipment Deployed
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.equipmentDeployed.map((eq, idx) => (
                    <span key={idx} className="text-xs px-2.5 py-1 rounded bg-slate-950 text-slate-200 border border-slate-800">
                      {eq}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    onRequestQuote();
                    onClose();
                  }}
                  className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase transition-all flex items-center justify-center space-x-2"
                >
                  <Calculator className="w-4 h-4" />
                  <span>REQUEST SIMILAR EQUIPMENT DEPLOYMENT</span>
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
