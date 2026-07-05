import React from 'react';
import { PageType } from '../types';
import { 
  HardHat, 
  ShieldCheck, 
  Target, 
  Eye, 
  Award, 
  Users, 
  Truck, 
  Clock, 
  CheckCircle2, 
  Calculator, 
  ArrowRight 
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageType) => void;
  onOpenQuoteModal: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  onOpenQuoteModal
}) => {
  const coreValues = [
    {
      title: 'Safety Without Compromise',
      desc: 'Zero LTI target across all sites. Every machine undergoes a 120-point mechanical audit before mobilization.',
      icon: ShieldCheck
    },
    {
      title: 'Reliability & Max Uptime',
      desc: '24/7 mobile field service engineers on standby to eliminate project downtime.',
      icon: Clock
    },
    {
      title: 'Certified Competency',
      desc: 'All operators hold valid TETA/CETA certifications, medical fitness badges, and site induction readiness.',
      icon: Award
    },
    {
      title: 'Partner-First Approach',
      desc: 'Transparent contract terms, competitive daily/weekly/monthly rates, and dedicated key account managers.',
      icon: Users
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
            <span>ABOUT MADIDIS GROUP HOLDINGS</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-heading text-white uppercase tracking-tight">
            RELIABLE SERVICES YOU CAN TRUST
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl font-sans leading-relaxed">
            A decade of operational excellence in plant machinery hire, soil compaction, site logistics, and civil engineering support across Southern Africa.
          </p>
        </div>
      </section>

      {/* MISSION & VISION SPLIT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Mission */}
          <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center font-bold">
              <Target className="w-6 h-6" />
            </div>

            <h3 className="text-xl font-bold font-heading text-white uppercase">
              OUR MISSION
            </h3>

            <p className="text-sm text-slate-300 leading-relaxed font-sans">
              To empower infrastructure developers and civil contractors with top-tier, reliable plant machinery and certified personnel—delivering uncompromised safety, maximum site uptime, and superior compaction results.
            </p>
          </div>

          {/* Vision */}
          <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center font-bold">
              <Eye className="w-6 h-6" />
            </div>

            <h3 className="text-xl font-bold font-heading text-white uppercase">
              OUR VISION
            </h3>

            <p className="text-sm text-slate-300 leading-relaxed font-sans">
              To be the most trusted, safety-compliant, and technologically advanced heavy plant logistics and equipment hire partner across the SADC region.
            </p>
          </div>

        </div>
      </section>

      {/* CORE VALUES GRID */}
      <section className="bg-slate-950 py-16 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-400">
              OUR FOUNDATIONAL PILLARS
            </span>
            <h2 className="text-3xl font-black font-heading text-white uppercase">
              CORE OPERATIONAL VALUES
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val, idx) => {
              const IconComp = val.icon;
              return (
                <div 
                  key={idx}
                  className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center font-bold">
                    <IconComp className="w-5 h-5" />
                  </div>

                  <h3 className="text-base font-bold font-heading text-white">
                    {val.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-400">
                COMPETITIVE ADVANTAGE
              </span>
              <h2 className="text-3xl sm:text-4xl font-black font-heading text-white uppercase">
                WHY LEADING CONTRACTORS CHOOSE MADIDIS
              </h2>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              We understand that downtime costs money. That's why our entire business model is built around proactive fleet maintenance, rapid site delivery, and dedicated key account dispatch.
            </p>

            <div className="space-y-3 pt-2">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <h4 className="font-bold text-white">100% Medically Fit Operators</h4>
                  <p className="text-slate-400 mt-0.5">Full safety files, medical passes, and operator badges ready for site induction.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <h4 className="font-bold text-white">Guaranteed Delivery Timelines</h4>
                  <p className="text-slate-400 mt-0.5">In-house lowbed transport fleet ensures prompt arrival at your jobsite.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <h4 className="font-bold text-white">Transparent Daily & Weekly Rates</h4>
                  <p className="text-slate-400 mt-0.5">No hidden mechanical surcharge fees or unexpected billings.</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenQuoteModal}
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase transition-all shadow-md"
              >
                <Calculator className="w-4 h-4" />
                <span>GENERATE FORMAL HIRE ESTIMATE</span>
              </button>
            </div>

          </div>

          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden border border-slate-800 aspect-4/3 bg-slate-900 shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80" 
              alt="Madidis Equipment Fleet"
              className="w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
          </div>

        </div>
      </section>

    </div>
  );
};
