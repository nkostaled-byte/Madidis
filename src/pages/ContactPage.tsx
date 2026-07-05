import React, { useState } from 'react';
import { PageType } from '../types';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  Calculator, 
  ShieldCheck, 
  Building2, 
  CheckCircle2, 
  MessageSquare 
} from 'lucide-react';

interface ContactPageProps {
  onOpenQuoteModal: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onOpenQuoteModal }) => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    equipmentNeeded: 'Rammer Compactor 75kg',
    siteLocation: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="space-y-16 pb-16">
      
      {/* HERO HEADER */}
      <section className="relative py-16 bg-slate-950 border-b border-slate-800 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono text-xs font-bold uppercase">
            <Phone className="w-3.5 h-3.5" />
            <span>GET IN TOUCH WITH DISPATCH</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-heading text-white uppercase tracking-tight">
            CONTACT MADIDIS GROUP HOLDINGS
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl font-sans leading-relaxed">
            Need equipment on site rapidly? Speak to our plant hire managers or send us your project specifications.
          </p>
        </div>
      </section>

      {/* CONTACT INFO & FORM */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Cards Column */}
          <div className="space-y-4">
            
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center font-bold">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold font-heading text-white uppercase">Toll-Free Dispatch Hotline</h3>
                <a href="tel:08006234347" className="text-lg font-black font-mono text-amber-400 block hover:underline mt-1">
                  0800 MADIDIS
                </a>
                <a href="tel:+27119876543" className="text-xs font-mono text-slate-300 block hover:underline">
                  +27 (0) 11 987 6543
                </a>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center font-bold">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold font-heading text-white uppercase">Email Enquiries</h3>
                <a href="mailto:hire@madidis.co.za" className="text-sm font-bold font-mono text-amber-400 block hover:underline mt-1">
                  hire@madidis.co.za
                </a>
                <span className="text-xs text-slate-400 block">Typical response time: &lt; 30 minutes</span>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center font-bold">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold font-heading text-white uppercase">Headquarters Depot</h3>
                <p className="text-xs text-slate-300 leading-relaxed mt-1">
                  102 Industrial Parkway, Jet Park, Boksburg, Gauteng 1459, South Africa
                </p>
                <span className="text-[11px] font-mono text-amber-400 block mt-2">
                  Operating Hours: Mon-Fri 07:00 - 17:00
                </span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenQuoteModal}
                className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase transition-all shadow-md flex items-center justify-center space-x-2"
              >
                <Calculator className="w-4 h-4" />
                <span>OPEN INSTANT QUOTE GENERATOR</span>
              </button>
            </div>

          </div>

          {/* Form Column */}
          <div className="lg:col-span-2 bg-slate-900 rounded-3xl border border-slate-800 p-8 shadow-2xl space-y-6">
            <div>
              <h2 className="text-2xl font-black font-heading text-white uppercase">
                SEND AN EQUIPMENT ENQUIRY
              </h2>
              <p className="text-xs text-slate-400 font-sans mt-1">
                Fill in your project details and machine requirements. Our key accounts team will respond promptly.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-800 text-center space-y-3 animate-in fade-in duration-300">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 className="text-lg font-bold text-white">Enquiry Received</h3>
                <p className="text-xs text-emerald-200 max-w-md mx-auto">
                  Thank you, <strong>{formData.name}</strong>. Your enquiry for <strong>{formData.equipmentNeeded}</strong> at site location <strong>{formData.siteLocation || 'Gauteng'}</strong> has been logged. Our dispatch manager will contact you at {formData.phone || formData.email}.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 rounded-lg bg-emerald-500 text-slate-950 text-xs font-bold uppercase"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Johan van der Merwe"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1">Company Name</label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="e.g. Aveng Civil Engineering"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.co.za"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+27 82 123 4567"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1">Equipment / Service Needed</label>
                    <select
                      value={formData.equipmentNeeded}
                      onChange={(e) => setFormData({ ...formData, equipmentNeeded: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500 font-sans"
                    >
                      <option value="Rammer Compactor 75kg">Rammer Compactor 75kg</option>
                      <option value="Plate Compactor 90kg">Heavy Plate Compactor 90kg</option>
                      <option value="Trench Tamper Bumper">Trench Tamper Bumper 4-Stroke</option>
                      <option value="Sino Roller 12-Ton">Sino Roller 12-Ton Smooth Drum</option>
                      <option value="CAT 320 Excavator">CAT 320 20-Ton Hydraulic Excavator</option>
                      <option value="JCB TLB Backhoe">JCB 3CX TLB Backhoe Loader</option>
                      <option value="Generator 100kVA">Atlas Copco 100kVA Diesel Generator</option>
                      <option value="Multiple Machinery Package">Multiple Machinery Package</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1">Site Location</label>
                    <input
                      type="text"
                      value={formData.siteLocation}
                      onChange={(e) => setFormData({ ...formData, siteLocation: e.target.value })}
                      placeholder="e.g. Midrand, Centurion, Rustenburg"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">Additional Project Notes / Specs</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Provide details on soil type, estimated start date, or wet/dry hire preference..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase transition-all shadow-lg flex items-center justify-center space-x-2"
                >
                  <Send className="w-4 h-4 text-slate-950" />
                  <span>SUBMIT EQUIPMENT ENQUIRY</span>
                </button>
              </form>
            )}

          </div>

        </div>

        {/* MAP PREVIEW */}
        <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold font-heading text-white uppercase">DEPOT LOCATION & COVERAGE RADIUS</h3>
              <p className="text-xs text-slate-400 font-mono">Jet Park Depot • Servicing Gauteng, North West, Mpumalanga & Free State</p>
            </div>
            <span className="text-xs font-mono text-amber-400 bg-amber-500/10 px-3 py-1 rounded border border-amber-500/30">
              Lowbed Transport Radius: 500km+
            </span>
          </div>

          <div className="relative h-64 rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center">
            {/* Custom Styled Map Graphic */}
            <div className="absolute inset-0 bg-grid-pattern opacity-40"></div>
            <div className="relative z-10 text-center space-y-2 p-6 bg-slate-900/90 backdrop-blur rounded-2xl border border-slate-800 max-w-md">
              <MapPin className="w-8 h-8 text-amber-500 mx-auto animate-bounce" />
              <p className="text-xs font-bold text-white font-heading uppercase">MADIDIS CENTRAL DEPOT - JET PARK</p>
              <p className="text-[11px] text-slate-400 font-mono">S 26° 08' 42" / E 28° 12' 18"</p>
              <p className="text-xs text-slate-300">
                Direct highway access via N12 & R21 for rapid lowbed dispatch.
              </p>
            </div>
          </div>
        </div>

      </section>

    </div>
  );
};
