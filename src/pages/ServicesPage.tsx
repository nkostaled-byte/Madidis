import React from 'react';
import { PageType } from '../types';
import { SERVICES_DATA } from '../data/servicesData';
import { 
  HardHat, 
  CheckCircle2, 
  Truck, 
  Users, 
  ShieldCheck, 
  Compass, 
  ArrowRight, 
  Calculator, 
  Building2, 
  Pickaxe, 
  Zap, 
  Droplets 
} from 'lucide-react';

interface ServicesPageProps {
  onNavigate: (page: PageType) => void;
  onOpenQuoteModal: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigate,
  onOpenQuoteModal
}) => {
  const industries = [
    {
      title: 'Civil Engineering & Roadworks',
      desc: 'Sub-base compaction, arterial highway expansion, and stormwater culvert installation.',
      icon: Truck
    },
    {
      title: 'Mining & Mineral Extraction',
      desc: 'Haul road maintenance, bench cutting, and heavy tailing dam earthworks.',
      icon: Pickaxe
    },
    {
      title: 'Commercial Property & Logistics',
      desc: 'Distribution warehouse pad terracing, parking lot paving, and foundation compaction.',
      icon: Building2
    },
    {
      title: 'Renewable Energy Infrastructure',
      desc: 'Solar inverter pad levelling, wind farm access road construction, and cable trenching.',
      icon: Zap
    },
    {
      title: 'Municipal Bulk Water Works',
      desc: 'Urban water mains trenching, pipe bedding, and dewatering pump deployments.',
      icon: Droplets
    }
  ];

  return (
    <div className="space-y-16 pb-16">
      
      {/* HERO HEADER */}
      <section className="relative py-16 bg-slate-950 border-b border-slate-800 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono text-xs font-bold uppercase">
            <HardHat className="w-3.5 h-3.5" />
            <span>INDUSTRIAL SOLUTIONS & LOGISTICS</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-heading text-white uppercase tracking-tight">
            COMPREHENSIVE INDUSTRIAL SERVICES
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl font-sans leading-relaxed">
            End-to-end plant hire, site mobilization, wet & dry operator hire, and 24/7 technical field maintenance support tailored for major infrastructure contractors.
          </p>
        </div>
      </section>

      {/* SERVICES DETAIL CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {SERVICES_DATA.map((service, index) => {
          const isEven = index % 2 === 0;
          return (
            <div 
              key={service.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-8 sm:p-10 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl ${
                !isEven ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className="space-y-5">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-400">
                  SERVICE MODULE 0{index + 1}
                </span>

                <h2 className="text-2xl sm:text-3xl font-black font-heading text-white uppercase">
                  {service.title}
                </h2>

                <p className="text-sm text-slate-300 leading-relaxed font-sans">
                  {service.description}
                </p>

                {/* Key Features List */}
                <div className="space-y-2 pt-2">
                  <span className="text-xs font-mono font-bold text-slate-400 uppercase block">
                    Core Operational Guarantees:
                  </span>
                  <ul className="space-y-2 text-xs text-slate-300">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Highlights Table */}
                <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono pt-3">
                  {service.highlights.map((h, idx) => (
                    <div key={idx}>
                      <span className="text-slate-500 text-[10px] block">{h.label}</span>
                      <strong className="text-amber-400 font-bold">{h.value}</strong>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <button
                    onClick={onOpenQuoteModal}
                    className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase transition-all shadow-md"
                  >
                    <Calculator className="w-4 h-4" />
                    <span>REQUEST THIS SERVICE</span>
                  </button>
                </div>
              </div>

              {/* Image */}
              <div className="relative rounded-2xl overflow-hidden aspect-4/3 border border-slate-800 bg-slate-950 shadow-xl">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
              </div>
            </div>
          );
        })}
      </section>

      {/* INDUSTRIES WE SERVE BENTO GRID */}
      <section className="bg-slate-950 py-16 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-400">
              SECTOR EXPERTISE
            </span>
            <h2 className="text-3xl font-black font-heading text-white uppercase">
              INDUSTRIES WE SERVE
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind, idx) => {
              const IconComp = ind.icon;
              return (
                <div 
                  key={idx}
                  className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/40 transition-all space-y-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center font-bold">
                    <IconComp className="w-5 h-5" />
                  </div>

                  <h3 className="text-base font-bold font-heading text-white">
                    {ind.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {ind.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
};
