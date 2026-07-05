import React from 'react';
import { PageType, EquipmentItem } from '../types';
import { EQUIPMENT_FLEET } from '../data/equipmentData';
import { SERVICES_DATA } from '../data/servicesData';
import { 
  HardHat, 
  ShieldCheck, 
  Truck, 
  Clock, 
  Award, 
  ArrowRight, 
  CheckCircle2, 
  Calculator, 
  ChevronRight, 
  Star,
  Users,
  Compass,
  Zap,
  Bot
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageType) => void;
  onOpenQuoteModal: (equipmentId?: string) => void;
  onSelectEquipment: (item: EquipmentItem) => void;
  onOpenAiAdvisorModal: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenQuoteModal,
  onSelectEquipment,
  onOpenAiAdvisorModal
}) => {
  const featuredFleet = EQUIPMENT_FLEET.slice(0, 4);

  return (
    <div className="space-y-16 pb-12">
      
      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center bg-slate-950 overflow-hidden border-b border-slate-800">
        {/* Background Image with Dark Gradient Mask */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1920&q=80" 
            alt="Heavy Plant Machinery" 
            className="w-full h-full object-cover opacity-30 scale-105 animate-pulse duration-[10000ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/50" />
          <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-8">
          
          {/* Top Pill Badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-amber-500/40 text-amber-400 text-xs font-mono font-bold shadow-lg">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span>
            <span>SOUTHERN AFRICA'S PREMIER PLANT & EQUIPMENT HIRE PARTNER</span>
          </div>

          {/* Main Headline */}
          <div className="space-y-4 max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black font-heading tracking-tight text-white uppercase leading-none">
              BUILT TO PERFORM. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-amber-300">
                BUILT TO LAST.
              </span>
            </h1>
            <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-sans">
              Reliable tier-1 heavy plant machinery, compactors, rammers, and civil construction equipment. Delivered on-time with certified operators.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onOpenQuoteModal()}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm tracking-wide uppercase transition-all shadow-xl shadow-amber-500/25 active:scale-95 flex items-center justify-center space-x-2 group"
            >
              <Calculator className="w-5 h-5 stroke-[2.5]" />
              <span>REQUEST INSTANT QUOTE</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onNavigate('equipment')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-white font-bold text-sm tracking-wide uppercase transition-all border border-slate-700 hover:border-slate-500 flex items-center justify-center space-x-2"
            >
              <Truck className="w-5 h-5 text-amber-400" />
              <span>EXPLORE EQUIPMENT FLEET</span>
            </button>
          </div>

          {/* Floating AI Helper Bar */}
          <div className="pt-6">
            <button
              onClick={onOpenAiAdvisorModal}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-900/80 border border-amber-500/30 text-xs font-semibold text-slate-200 hover:border-amber-500 hover:text-white transition-all shadow-md group"
            >
              <Bot className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform" />
              <span>Unsure which machine fits your site specs? Try our <strong>AI Hire Matcher</strong></span>
              <ChevronRight className="w-4 h-4 text-amber-400" />
            </button>
          </div>

        </div>
      </section>

      {/* FLOATING STATS SECTION */}
      <section className="-mt-12 relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl divide-y sm:divide-y-0 sm:divide-x divide-slate-800">
          
          <div className="p-4 text-center space-y-1">
            <div className="text-3xl sm:text-4xl font-black font-mono text-amber-400">500+</div>
            <p className="text-xs text-slate-400 font-mono uppercase tracking-wider">Projects Completed</p>
          </div>

          <div className="p-4 text-center space-y-1">
            <div className="text-3xl sm:text-4xl font-black font-mono text-white">50+</div>
            <p className="text-xs text-slate-400 font-mono uppercase tracking-wider">Heavy Equipment Fleet</p>
          </div>

          <div className="p-4 text-center space-y-1">
            <div className="text-3xl sm:text-4xl font-black font-mono text-amber-400">10+</div>
            <p className="text-xs text-slate-400 font-mono uppercase tracking-wider">Years Experience</p>
          </div>

          <div className="p-4 text-center space-y-1">
            <div className="text-3xl sm:text-4xl font-black font-mono text-emerald-400">100%</div>
            <p className="text-xs text-slate-400 font-mono uppercase tracking-wider">Safety Record</p>
          </div>

        </div>
      </section>

      {/* WHO WE ARE PREVIEW SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Image composition */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl aspect-4/3 bg-slate-900">
              <img 
                src="https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&w=800&q=80" 
                alt="Madidis Group Construction Site" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-2 sm:right-6 bg-amber-500 text-slate-950 p-4 rounded-xl shadow-xl border border-amber-400 max-w-xs space-y-1">
              <div className="flex items-center space-x-2 font-bold font-heading text-sm">
                <ShieldCheck className="w-5 h-5" />
                <span>Zero Downtime Promise</span>
              </div>
              <p className="text-[11px] font-mono leading-tight">
                24/7 dedicated mobile field mechanic response on all active sites.
              </p>
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-400">
                WHO WE ARE • MADIDIS GROUP HOLDINGS
              </span>
              <h2 className="text-3xl sm:text-4xl font-black font-heading text-white uppercase">
                RELIABLE HEAVY EQUIPMENT HIRE YOU CAN TRUST
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              We specialize in providing high-capacity compaction equipment, heavy excavators, rollers, and site logistics support to civil contractors, mining houses, and municipal infrastructure developments across Southern Africa.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-start space-x-3 p-3 rounded-xl bg-slate-950 border border-slate-800">
                <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <strong className="text-white block font-bold">Medically Certified Operators</strong>
                  <span className="text-slate-400">Option for full Wet Hire with qualified driver</span>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 rounded-xl bg-slate-950 border border-slate-800">
                <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <strong className="text-white block font-bold">120-Point Safety Inspection</strong>
                  <span className="text-slate-400">Pre-delivery checklist sign-off</span>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 rounded-xl bg-slate-950 border border-slate-800">
                <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <strong className="text-white block font-bold">Rapid Lowbed Delivery</strong>
                  <span className="text-slate-400">Direct jobsite delivery in &lt; 24h</span>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 rounded-xl bg-slate-950 border border-slate-800">
                <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <strong className="text-white block font-bold">Flexible Contract Terms</strong>
                  <span className="text-slate-400">Daily, weekly, or monthly rates</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onNavigate('about')}
                className="inline-flex items-center space-x-2 text-xs font-bold text-amber-400 hover:text-amber-300 uppercase font-mono tracking-wider transition-colors"
              >
                <span>Read More About Our Operational Standards</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* FEATURED EQUIPMENT CATALOG */}
      <section className="bg-slate-950 py-16 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-400 block mb-1">
                PREMIUM FLEET SHOWCASE
              </span>
              <h2 className="text-3xl font-black font-heading text-white uppercase">
                FEATURED EQUIPMENT FOR HIRE
              </h2>
            </div>

            <button
              onClick={() => onNavigate('equipment')}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-bold text-amber-400 hover:bg-slate-800 transition-colors"
            >
              <span>VIEW ALL {EQUIPMENT_FLEET.length} MACHINES</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Fleet Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredFleet.map((item) => (
              <div 
                key={item.id} 
                className="group bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between shadow-lg"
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
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500 text-slate-950 uppercase">
                        {item.categoryLabel}
                      </span>
                    </div>

                    <div className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur px-2.5 py-1 rounded text-[11px] font-mono text-emerald-400 border border-slate-800">
                      {item.availability}
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-5 space-y-3">
                    <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-1">
                      {item.name}
                    </h3>
                    
                    <p className="text-xs text-slate-400 line-clamp-2">
                      {item.shortDesc}
                    </p>

                    <div className="grid grid-cols-2 gap-2 text-[11px] font-mono pt-2 border-t border-slate-800/80 text-slate-300">
                      <div>
                        <span className="text-slate-500 block">Weight</span>
                        <strong>{item.operatingWeight}</strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Fuel/Power</span>
                        <strong>{item.powerOutput}</strong>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="p-5 pt-0 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono pb-2">
                    <span className="text-slate-400">Daily Hire</span>
                    <span className="text-sm font-black text-amber-400">
                      R{item.dailyRate.toLocaleString()} / day
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => onSelectEquipment(item)}
                      className="py-2 px-3 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-xs text-slate-200 font-semibold transition-colors"
                    >
                      Specs
                    </button>
                    
                    <button
                      onClick={() => onOpenQuoteModal(item.id)}
                      className="py-2 px-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase transition-all"
                    >
                      Quote
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CORE SERVICES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-400">
            COMPREHENSIVE SOLUTIONS
          </span>
          <h2 className="text-3xl font-black font-heading text-white uppercase">
            PLANT HIRE & LOGISTICS SERVICES
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_DATA.map((srv) => (
            <div 
              key={srv.id} 
              className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/40 transition-all space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center font-bold">
                  <HardHat className="w-6 h-6" />
                </div>

                <h3 className="text-lg font-bold font-heading text-white">
                  {srv.title}
                </h3>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {srv.tagline}
                </p>
              </div>

              <button
                onClick={() => onNavigate('services')}
                className="inline-flex items-center space-x-1 text-xs font-mono font-bold text-amber-400 hover:text-amber-300 pt-2"
              >
                <span>Learn Details</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BANNER WITH HAZARD STRIPES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 p-8 sm:p-12 text-center space-y-6">
          <div className="absolute top-0 left-0 right-0 h-2 bg-hazard-stripes"></div>

          <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-400 block">
            READY TO POWER YOUR JOBSITE?
          </span>

          <h2 className="text-3xl sm:text-5xl font-black font-heading text-white max-w-2xl mx-auto uppercase">
            NEED EQUIPMENT ON SITE BY TOMORROW?
          </h2>

          <p className="text-sm text-slate-300 max-w-xl mx-auto font-sans">
            Speak to our dispatch engineers now or generate an instant formal quote in seconds with guaranteed lowbed delivery.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onOpenQuoteModal()}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm uppercase transition-all shadow-xl shadow-amber-500/25 flex items-center justify-center space-x-2"
            >
              <Calculator className="w-5 h-5 stroke-[2.5]" />
              <span>GENERATE INSTANT QUOTE</span>
            </button>

            <a
              href="tel:+27119876543"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-950 hover:bg-slate-800 text-white font-mono font-bold text-sm uppercase transition-all border border-slate-700 flex items-center justify-center space-x-2"
            >
              <span>CALL 0800 MADIDIS</span>
            </a>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-2 bg-hazard-stripes"></div>
        </div>
      </section>

    </div>
  );
};
