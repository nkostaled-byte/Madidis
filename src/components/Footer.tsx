import React from 'react';
import { PageType } from '../types';
import { 
  HardHat, 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  ArrowRight, 
  Check, 
  ExternalLink 
} from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageType) => void;
  onOpenQuoteModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenQuoteModal }) => {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 relative overflow-hidden">
      {/* Top Hazard Accent Line */}
      <div className="h-2 w-full bg-hazard-stripes"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-amber-500 text-slate-950 font-bold">
                <HardHat className="w-6 h-6 stroke-[2.2]" />
              </div>
              <div>
                <span className="text-xl font-black font-heading tracking-tight text-white">
                  MADIDIS GROUP HOLDINGS
                </span>
                <p className="text-[10px] font-mono text-amber-400 uppercase tracking-widest">
                  Plant & Heavy Equipment Hire
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Southern Africa’s premier supplier of certified heavy plant machinery, compactors, rammers, and civil construction equipment. Engineered for reliability, backed by 24/7 site support.
            </p>

            <div className="flex items-center space-x-3 text-xs font-mono text-slate-300 bg-slate-900 p-3 rounded-lg border border-slate-800">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>ISO 9001:2015 & OHSAS 18001 Safety Certified Company</span>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenQuoteModal}
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-all shadow-md"
              >
                <span>REQUEST INSTANT HIRE QUOTE</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button 
                  onClick={() => onNavigate('home')} 
                  className="hover:text-amber-400 transition-colors flex items-center space-x-1"
                >
                  <span>Home Overview</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('equipment')} 
                  className="hover:text-amber-400 transition-colors flex items-center space-x-1"
                >
                  <span>Equipment Fleet Catalog</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('services')} 
                  className="hover:text-amber-400 transition-colors flex items-center space-x-1"
                >
                  <span>Services & Logistics</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('about')} 
                  className="hover:text-amber-400 transition-colors flex items-center space-x-1"
                >
                  <span>About Madidis Group</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('projects')} 
                  className="hover:text-amber-400 transition-colors flex items-center space-x-1"
                >
                  <span>Project Gallery</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('contact')} 
                  className="hover:text-amber-400 transition-colors flex items-center space-x-1"
                >
                  <span>Contact & Location</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Equipment Categories */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
              Equipment Categories
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button 
                  onClick={() => onNavigate('equipment')} 
                  className="hover:text-amber-400 transition-colors text-left"
                >
                  Compactor Rammers (75kg)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('equipment')} 
                  className="hover:text-amber-400 transition-colors text-left"
                >
                  Plate Compactors (90kg)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('equipment')} 
                  className="hover:text-amber-400 transition-colors text-left"
                >
                  Trench Tamper Bumpers
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('equipment')} 
                  className="hover:text-amber-400 transition-colors text-left"
                >
                  Sino Rollers (12-Ton)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('equipment')} 
                  className="hover:text-amber-400 transition-colors text-left"
                >
                  CAT 320 Excavators
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('equipment')} 
                  className="hover:text-amber-400 transition-colors text-left"
                >
                  JCB TLB Backhoes
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
              Headquarters
            </h4>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>
                  102 Industrial Parkway, Jet Park, Boksburg, Gauteng 1459, South Africa
                </span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <a href="tel:+27119876543" className="hover:text-amber-400 font-mono">
                  +27 (0) 11 987 6543
                </a>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <a href="mailto:hire@madidis.co.za" className="hover:text-amber-400">
                  hire@madidis.co.za
                </a>
              </div>
            </div>

            <div className="pt-2">
              <span className="text-[11px] font-mono text-slate-400 block">Dispatch Operating Hours:</span>
              <span className="text-xs font-semibold text-slate-200">Monday - Friday: 07:00 - 17:00</span>
              <span className="text-xs text-slate-400 block">24/7 Breakdown Emergency Line Active</span>
            </div>
          </div>

        </div>

        {/* Bottom copyright bar */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} Madidis Group Holdings (Pty) Ltd. All Rights Reserved.
          </div>

          <div className="flex items-center space-x-6">
            <button 
              onClick={() => onNavigate('privacy')} 
              className="hover:text-amber-400 transition-colors"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button 
              onClick={() => onNavigate('contact')} 
              className="hover:text-amber-400 transition-colors"
            >
              Terms & Conditions
            </button>
            <span>•</span>
            <button 
              onClick={() => onNavigate('404')} 
              className="hover:text-amber-400 transition-colors"
            >
              Site Safety
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
