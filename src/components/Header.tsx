import React, { useState } from 'react';
import { PageType } from '../types';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  HardHat, 
  ChevronRight, 
  Menu, 
  X, 
  Search, 
  Calculator, 
  Bot, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';

interface HeaderProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
  onOpenQuoteModal: () => void;
  onOpenAiAdvisorModal: () => void;
  selectedEquipmentCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenQuoteModal,
  onOpenAiAdvisorModal,
  selectedEquipmentCount = 0
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; page: PageType }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Equipment Hire', page: 'equipment' },
    { label: 'Services', page: 'services' },
    { label: 'About Us', page: 'about' },
    { label: 'Our Projects', page: 'projects' },
    { label: 'Contact Us', page: 'contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950 border-b border-slate-800 shadow-xl">
      {/* Top Bar with Hazard Striping and Contact Info */}
      <div className="hidden lg:block bg-slate-900 border-b border-slate-800/80 text-xs text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <a 
              href="tel:+27119876543" 
              className="flex items-center space-x-1.5 hover:text-amber-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <span className="font-mono text-slate-200">0800 MADIDIS / +27 (0) 11 987 6543</span>
            </a>
            <a 
              href="mailto:hire@madidis.co.za" 
              className="flex items-center space-x-1.5 hover:text-amber-400 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-amber-500" />
              <span>hire@madidis.co.za</span>
            </a>
            <div className="flex items-center space-x-1.5 text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-amber-500" />
              <span>Johannesburg / Gauteng & SADC Region</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-amber-500" />
              <span>Mon-Fri 07:00-17:00</span>
            </div>
            <span className="text-slate-700">|</span>
            <div className="flex items-center space-x-1.5 text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/50">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="font-mono text-[11px] font-semibold">100% SAFETY RECORD</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Badge */}
          <button 
            onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}
            className="flex items-center space-x-3 group text-left focus:outline-none"
          >
            <div className="relative flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-amber-500 to-amber-600 text-slate-950 font-bold shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform duration-200">
              <HardHat className="w-7 h-7 text-slate-950 stroke-[2.2]" />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-slate-950 rounded-full flex items-center justify-center border border-amber-500">
                <span className="text-[9px] font-bold text-amber-400 font-mono">M</span>
              </div>
            </div>
            
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-xl sm:text-2xl font-black font-heading tracking-tight text-white group-hover:text-amber-400 transition-colors">
                  MADIDIS
                </span>
                <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30">
                  HOLDINGS
                </span>
              </div>
              <p className="text-[10px] sm:text-xs font-mono tracking-wider text-slate-400 uppercase">
                Plant & Heavy Equipment Hire
              </p>
            </div>
          </button>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <button
                  key={item.page}
                  onClick={() => onNavigate(item.page)}
                  className={`px-3.5 py-2 rounded-md text-sm font-semibold transition-all relative ${
                    isActive
                      ? 'text-amber-400 bg-slate-900 border border-slate-800'
                      : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-amber-500 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            {/* AI Advisor Button */}
            <button
              onClick={onOpenAiAdvisorModal}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-amber-400 border border-amber-500/30 hover:border-amber-500/60 transition-all shadow-sm group"
              title="AI Plant Advisor"
            >
              <Bot className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform" />
              <span>AI Hire Matcher</span>
              <Sparkles className="w-3 h-3 text-amber-300 animate-pulse" />
            </button>

            {/* Quote Drawer Button */}
            <button
              onClick={onOpenQuoteModal}
              className="relative flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-all shadow-lg shadow-amber-500/20 active:scale-95 group"
            >
              <Calculator className="w-4 h-4 stroke-[2.5]" />
              <span>REQUEST QUOTE</span>
              {selectedEquipmentCount > 0 && (
                <span className="ml-1.5 px-1.5 py-0.5 text-[10px] font-mono bg-slate-950 text-amber-400 rounded-full font-bold">
                  {selectedEquipmentCount}
                </span>
              )}
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={onOpenQuoteModal}
              className="p-2 rounded-lg bg-amber-500 text-slate-950 font-bold"
              aria-label="Request Quote"
            >
              <Calculator className="w-5 h-5" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-lg text-slate-300 hover:text-white bg-slate-900 border border-slate-800"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-amber-400" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-2 duration-200">
          <div className="grid grid-cols-2 gap-2 pb-2">
            <button
              onClick={() => { onOpenAiAdvisorModal(); setMobileMenuOpen(false); }}
              className="flex items-center justify-center space-x-2 p-2.5 rounded-lg bg-slate-900 text-amber-400 border border-amber-500/30 text-xs font-semibold"
            >
              <Bot className="w-4 h-4" />
              <span>AI Hire Advisor</span>
            </button>
            <button
              onClick={() => { onOpenQuoteModal(); setMobileMenuOpen(false); }}
              className="flex items-center justify-center space-x-2 p-2.5 rounded-lg bg-amber-500 text-slate-950 text-xs font-bold"
            >
              <Calculator className="w-4 h-4" />
              <span>Request Quote</span>
            </button>
          </div>

          <div className="space-y-1 pt-1 border-t border-slate-800/80">
            {navItems.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <button
                  key={item.page}
                  onClick={() => {
                    onNavigate(item.page);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-lg text-base font-semibold flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                      : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 opacity-60" />
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-900 space-y-2 text-xs text-slate-400">
            <div className="flex items-center space-x-2">
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <span>Hotline: 0800 MADIDIS / +27 11 987 6543</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-3.5 h-3.5 text-amber-500" />
              <span>Email: hire@madidis.co.za</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
