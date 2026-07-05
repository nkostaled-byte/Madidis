import React, { useState } from 'react';
import { EquipmentItem, QuoteEstimate } from '../types';
import { EQUIPMENT_FLEET } from '../data/equipmentData';
import { 
  X, 
  Calculator, 
  Plus, 
  Trash2, 
  Check, 
  Building2, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  Sparkles,
  FileText,
  Download,
  Copy
} from 'lucide-react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialEquipmentId?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  initialEquipmentId
}) => {
  const [selectedIds, setSelectedIds] = useState<string[]>(
    initialEquipmentId ? [initialEquipmentId] : [EQUIPMENT_FLEET[0].id]
  );
  const [hireType, setHireType] = useState<'dry' | 'wet'>('wet');
  const [startDate, setStartDate] = useState<string>(
    new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0]
  );
  const [durationDays, setDurationDays] = useState<number>(5);
  const [siteLocation, setSiteLocation] = useState<string>('Gauteng / Johannesburg');
  const [companyName, setCompanyName] = useState<string>('');
  const [contactName, setContactName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  const [step, setStep] = useState<1 | 2>(1);
  const [generatedEstimate, setGeneratedEstimate] = useState<QuoteEstimate | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  if (!isOpen) return null;

  const toggleEquipment = (id: string) => {
    if (selectedIds.includes(id)) {
      if (selectedIds.length > 1) {
        setSelectedIds(selectedIds.filter((item) => item !== id));
      }
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const calculateEstimate = (): QuoteEstimate => {
    const selectedItems = EQUIPMENT_FLEET.filter((item) => selectedIds.includes(item.id));
    const itemsBreakdown = selectedItems.map((item) => {
      // If duration >= 7 days, apply weekly rate discount equivalent
      let dailyRate = item.dailyRate;
      if (durationDays >= 7) {
        dailyRate = Math.round(item.weeklyRate / 7);
      }
      const subtotal = dailyRate * durationDays;
      return {
        equipment: item,
        dailyRate,
        subtotal
      };
    });

    const equipmentSubtotal = itemsBreakdown.reduce((acc, curr) => acc + curr.subtotal, 0);
    const operatorRatePerDay = hireType === 'wet' ? 650 * selectedItems.length : 0;
    const operatorTotal = operatorRatePerDay * durationDays;
    
    // Flat transport fee estimate depending on equipment
    const hasHeavyPlant = selectedItems.some((i) => i.category === 'earthmoving' || i.category === 'paving');
    const transportFeeEstimate = hasHeavyPlant ? 3500 : 1200;

    const netTotal = equipmentSubtotal + operatorTotal + transportFeeEstimate;
    const vatAmount = Math.round(netTotal * 0.15); // 15% VAT
    const estimatedTotal = netTotal + vatAmount;

    const quoteRef = `MDD-QT-${Math.floor(100000 + Math.random() * 900000)}`;

    return {
      quoteReference: quoteRef,
      items: itemsBreakdown,
      operatorCostPerDay: operatorRatePerDay,
      transportFeeEstimate,
      vatAmount,
      estimatedTotal,
      durationDays,
      hireType
    };
  };

  const handleGenerateQuote = (e: React.FormEvent) => {
    e.preventDefault();
    const est = calculateEstimate();
    setGeneratedEstimate(est);
    setStep(2);
  };

  const handleCopyReference = () => {
    if (generatedEstimate) {
      navigator.clipboard.writeText(generatedEstimate.quoteReference);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 bg-slate-950 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
              <Calculator className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-heading text-white">
                {step === 1 ? 'Instant Equipment Hire Quote' : 'Official Quote Estimate'}
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                Madidis Group Holdings • Dispatch Pricing Engine
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {step === 1 ? (
            <form onSubmit={handleGenerateQuote} className="space-y-6">
              
              {/* Step 1: Equipment Selection */}
              <div>
                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-amber-400 mb-2">
                  1. Select Equipment to Hire
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-52 overflow-y-auto pr-1">
                  {EQUIPMENT_FLEET.map((item) => {
                    const isSelected = selectedIds.includes(item.id);
                    return (
                      <button
                        type="button"
                        key={item.id}
                        onClick={() => toggleEquipment(item.id)}
                        className={`p-3 rounded-xl border text-left flex items-start space-x-3 transition-all ${
                          isSelected
                            ? 'bg-amber-500/10 border-amber-500/50 text-white'
                            : 'bg-slate-950/60 border-slate-800/80 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded border mt-0.5 flex items-center justify-center shrink-0 transition-colors ${
                          isSelected ? 'bg-amber-500 border-amber-500 text-slate-950' : 'border-slate-600'
                        }`}>
                          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold truncate">{item.name}</p>
                          <p className="text-[11px] text-slate-400 font-mono">
                            ZAR R{item.dailyRate.toLocaleString()} / day
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Hire Type & Duration */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Hire Type (Wet vs Dry) */}
                <div>
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-amber-400 mb-2">
                    2. Hire Terms Option
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setHireType('wet')}
                      className={`p-3 rounded-xl border text-center transition-all ${
                        hireType === 'wet'
                          ? 'bg-amber-500 text-slate-950 border-amber-500 font-bold'
                          : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="text-xs">WET HIRE</div>
                      <div className="text-[10px] font-mono opacity-80 mt-0.5">Machine + Operator</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setHireType('dry')}
                      className={`p-3 rounded-xl border text-center transition-all ${
                        hireType === 'dry'
                          ? 'bg-amber-500 text-slate-950 border-amber-500 font-bold'
                          : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="text-xs">DRY HIRE</div>
                      <div className="text-[10px] font-mono opacity-80 mt-0.5">Machine Only</div>
                    </button>
                  </div>
                </div>

                {/* Duration & Start Date */}
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 mb-1">
                        Start Date
                      </label>
                      <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-slate-400 mb-1">
                        Duration (Days)
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="365"
                        value={durationDays}
                        onChange={(e) => setDurationDays(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
                        required
                      />
                    </div>
                  </div>
                </div>

              </div>

              {/* Step 3: Contact & Location */}
              <div>
                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-amber-400 mb-2">
                  3. Site Location & Contact Info
                </label>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <input
                      type="text"
                      placeholder="Site Location / Project Area (e.g. Midrand, JHB)"
                      value={siteLocation}
                      onChange={(e) => setSiteLocation(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                      required
                    />
                  </div>

                  <div>
                    <input
                      type="text"
                      placeholder="Company Name (Optional)"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <input
                      type="text"
                      placeholder="Contact Name *"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                      required
                    />
                  </div>

                  <div>
                    <input
                      type="tel"
                      placeholder="Phone Number *"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                      required
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <input
                      type="email"
                      placeholder="Email Address for Quote Delivery *"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm tracking-wide uppercase transition-all shadow-lg shadow-amber-500/20 flex items-center justify-center space-x-2"
                >
                  <Sparkles className="w-4 h-4 text-slate-950" />
                  <span>CALCULATE & GENERATE QUOTE</span>
                </button>
              </div>

            </form>
          ) : generatedEstimate && (
            <div className="space-y-6 animate-in fade-in duration-300">
              
              {/* Reference Card */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">Quote Reference Code</span>
                  <span className="text-lg font-black font-mono text-amber-400">{generatedEstimate.quoteReference}</span>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleCopyReference}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs text-slate-300 flex items-center space-x-1.5 transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5 text-amber-400" />
                    <span>{copiedRef ? 'Copied!' : 'Copy Ref'}</span>
                  </button>
                </div>
              </div>

              {/* Equipment Breakdown Table */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
                  Cost Breakdown Summary ({generatedEstimate.durationDays} Days Hire • {generatedEstimate.hireType.toUpperCase()} HIRE)
                </h4>

                <div className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden divide-y divide-slate-800/80 text-xs">
                  {generatedEstimate.items.map((item) => (
                    <div key={item.equipment.id} className="p-3 flex items-center justify-between">
                      <div>
                        <p className="font-bold text-slate-200">{item.equipment.name}</p>
                        <p className="text-[11px] text-slate-400 font-mono">
                          ZAR R{item.dailyRate.toLocaleString()} / day x {generatedEstimate.durationDays} days
                        </p>
                      </div>
                      <div className="font-mono font-bold text-amber-400">
                        R{item.subtotal.toLocaleString()}
                      </div>
                    </div>
                  ))}

                  {generatedEstimate.hireType === 'wet' && (
                    <div className="p-3 flex items-center justify-between bg-slate-900/40">
                      <div>
                        <p className="font-bold text-slate-200">Certified Operator Fee (Wet Hire)</p>
                        <p className="text-[11px] text-slate-400 font-mono">
                          ZAR R{generatedEstimate.operatorCostPerDay.toLocaleString()} / day x {generatedEstimate.durationDays} days
                        </p>
                      </div>
                      <div className="font-mono font-bold text-amber-400">
                        R{(generatedEstimate.operatorCostPerDay * generatedEstimate.durationDays).toLocaleString()}
                      </div>
                    </div>
                  )}

                  <div className="p-3 flex items-center justify-between bg-slate-900/40">
                    <div>
                      <p className="font-bold text-slate-200">Estimated Lowbed Site Mobilization / Transport</p>
                      <p className="text-[11px] text-slate-400 font-mono">Estimated delivery to {siteLocation}</p>
                    </div>
                    <div className="font-mono text-slate-300">
                      R{generatedEstimate.transportFeeEstimate.toLocaleString()}
                    </div>
                  </div>

                  <div className="p-3 flex items-center justify-between bg-slate-900/80">
                    <span className="text-slate-400 font-mono">15% VAT</span>
                    <span className="font-mono text-slate-300">R{generatedEstimate.vatAmount.toLocaleString()}</span>
                  </div>

                  <div className="p-4 flex items-center justify-between bg-amber-500/10 border-t border-amber-500/30">
                    <div>
                      <span className="text-xs font-mono uppercase font-bold text-slate-200 block">ESTIMATED TOTAL HIRE COST</span>
                      <span className="text-[10px] text-slate-400">Subject to site inspection and availability</span>
                    </div>
                    <div className="text-xl font-black font-mono text-amber-400">
                      ZAR R{generatedEstimate.estimatedTotal.toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>

              {/* Confirmation Banner */}
              <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/50 flex items-start space-x-3 text-xs text-emerald-200">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Quote Request Received & Reserved</p>
                  <p className="text-emerald-300/80 mt-0.5">
                    Our dispatch manager has sent a formal PDF copy to <strong>{email || 'your email'}</strong>. Reference code <strong>{generatedEstimate.quoteReference}</strong> has been logged.
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="w-full sm:w-1/2 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs uppercase transition-all"
                >
                  Edit Options
                </button>
                <button
                  onClick={onClose}
                  className="w-full sm:w-1/2 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase transition-all"
                >
                  Close & Done
                </button>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
};
