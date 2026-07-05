import React from 'react';
import { PageType } from '../types';
import { ShieldCheck, ArrowLeft } from 'lucide-react';

interface PrivacyPageProps {
  onNavigate: (page: PageType) => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
      
      <button
        onClick={() => onNavigate('home')}
        className="inline-flex items-center space-x-2 text-xs font-mono font-bold text-amber-400 hover:text-amber-300"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Home</span>
      </button>

      <div className="space-y-3 border-b border-slate-800 pb-6">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono text-xs font-bold uppercase">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>LEGAL COMPLIANCE & POPIA DATA PROTECTION</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black font-heading text-white uppercase">
          PRIVACY POLICY & TERMS
        </h1>
        <p className="text-xs font-mono text-slate-400">
          Last Updated: January 2025 • Madidis Group Holdings (Pty) Ltd
        </p>
      </div>

      <div className="space-y-8 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
        
        <section className="space-y-2">
          <h2 className="text-base font-bold font-heading text-white uppercase text-amber-400">
            1. Information Collection Notice
          </h2>
          <p>
            Madidis Group Holdings collects personal and corporate information (including company name, contact person details, email addresses, contact telephone numbers, and site delivery addresses) solely for the purpose of processing plant equipment hire requests, generating formal quotes, and dispatching transport logistics.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold font-heading text-white uppercase text-amber-400">
            2. POPIA Compliance & Data Protection
          </h2>
          <p>
            In compliance with the Protection of Personal Information Act (POPIA) of South Africa, all client data stored within our dispatch systems is encrypted and strictly safeguarded. We do not sell, trade, or distribute your corporate contact details to third-party marketing brokers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold font-heading text-white uppercase text-amber-400">
            3. Operational & Telematics Security
          </h2>
          <p>
            Heavy plant machinery equipped with GPS telematics collects telemetry parameters (engine hours, location coordinates, fuel consumption rate) to monitor machine health, schedule preventive maintenance, and ensure site safety compliance.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold font-heading text-white uppercase text-amber-400">
            4. Contact Information
          </h2>
          <p>
            For any enquiries regarding data protection, quote records, or compliance requests, contact our legal team at <a href="mailto:privacy@madidis.co.za" className="text-amber-400 font-mono hover:underline">privacy@madidis.co.za</a> or call 0800 MADIDIS.
          </p>
        </section>

      </div>

    </div>
  );
};
