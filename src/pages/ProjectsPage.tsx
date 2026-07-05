import React, { useState } from 'react';
import { PageType, ProjectItem } from '../types';
import { PROJECTS_DATA } from '../data/projectsData';
import { 
  HardHat, 
  MapPin, 
  Calendar, 
  Building, 
  Eye, 
  Calculator, 
  ArrowRight,
  Filter
} from 'lucide-react';

interface ProjectsPageProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenQuoteModal: () => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onSelectProject,
  onOpenQuoteModal
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Roadworks & Compaction',
    'Mining Support',
    'Commercial Earthworks',
    'Water Infrastructure',
    'Civil Infrastructure'
  ];

  const filteredProjects = PROJECTS_DATA.filter((proj) => {
    return selectedCategory === 'All' || proj.category === selectedCategory;
  });

  return (
    <div className="space-y-12 pb-16">
      
      {/* HERO HEADER */}
      <section className="relative py-16 bg-slate-950 border-b border-slate-800 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono text-xs font-bold uppercase">
            <HardHat className="w-3.5 h-3.5" />
            <span>PORTFOLIO & FIELD TRACK RECORD</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-heading text-white uppercase tracking-tight">
            OUR PROJECTS GALLERY
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl font-sans leading-relaxed">
            Proven track record of successful plant deployments across highway expansions, open-cast mines, logistics estates, and municipal pipelines.
          </p>
        </div>
      </section>

      {/* CATEGORY FILTERS & GALLERY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Gallery Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              onClick={() => onSelectProject(proj)}
              className="group cursor-pointer bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between shadow-xl"
            >
              <div>
                {/* Image */}
                <div className="relative aspect-16/9 overflow-hidden bg-slate-950">
                  <img 
                    src={proj.image} 
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                  
                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded bg-amber-500 text-slate-950 uppercase">
                      {proj.category}
                    </span>
                  </div>

                  <div className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur p-2 rounded-lg text-slate-200 border border-slate-800 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                    <Eye className="w-4 h-4" />
                  </div>
                </div>

                {/* Body */}
                <div className="p-5 space-y-3">
                  <h3 className="text-lg font-bold font-heading text-white group-hover:text-amber-400 transition-colors">
                    {proj.title}
                  </h3>

                  <div className="flex items-center space-x-2 text-xs font-mono text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span>{proj.location}</span>
                  </div>

                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                    {proj.description}
                  </p>
                </div>
              </div>

              {/* Metrics */}
              <div className="p-5 pt-0">
                <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono">
                  {proj.keyMetrics.slice(0, 2).map((m, idx) => (
                    <div key={idx}>
                      <span className="text-slate-500 block text-[9px]">{m.label}</span>
                      <strong className="text-amber-400 font-bold">{m.value}</strong>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </section>

    </div>
  );
};
