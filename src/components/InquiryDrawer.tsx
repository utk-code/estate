import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Calendar, FileText, Phone, Mail, Building2, MapPin } from 'lucide-react';
import { PROPERTY_SPECS } from '../data/chapters';

interface InquiryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InquiryDrawer: React.FC<InquiryDrawerProps> = React.memo(({ isOpen, onClose }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    buyerType: 'Private Buyer',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 2800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#0f172a]/60 backdrop-blur-sm"
          />

          {/* Drawer Slide-in in Light Steel styling */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 h-full w-full max-w-lg z-50 bg-white border-l border-[#cbd5e1] shadow-2xl flex flex-col overflow-y-auto text-[#0f172a]"
          >
            {/* Header */}
            <div className="p-6 md:p-8 border-b border-[#e2e8f0] flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-[#64748b] font-bold block mb-1">
                  PRIVATE ACQUISITION & SHOWING
                </span>
                <h3 className="font-cinzel font-bold text-2xl sm:text-3xl text-[#0f172a] uppercase tracking-wide">
                  Schedule Private Tour
                </h3>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-[#f1f5f9] hover:bg-[#e2e8f0] flex items-center justify-center text-[#475569] hover:text-[#0f172a] transition-all duration-150 active:scale-[0.95] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Estate Snapshot Card */}
            <div className="p-6 md:p-8 space-y-6 flex-1">
              <div className="bg-[#f8fafc] p-5 border border-[#cbd5e1] rounded-xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-cinzel font-bold text-xl text-[#0f172a] uppercase">
                    {PROPERTY_SPECS.title}
                  </span>
                  <span className="font-cinzel font-bold text-base text-[#0f172a]">
                    {PROPERTY_SPECS.price}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[#64748b] text-xs font-['Plus_Jakarta_Sans']">
                  <MapPin className="w-3.5 h-3.5 text-[#0f172a]" />
                  <span>{PROPERTY_SPECS.address}</span>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#e2e8f0] text-xs">
                  <div>
                    <span className="text-[#64748b] block text-[10px] uppercase font-mono font-semibold">Living Space</span>
                    <span className="text-[#0f172a] font-medium">{PROPERTY_SPECS.sqft}</span>
                  </div>
                  <div>
                    <span className="text-[#64748b] block text-[10px] uppercase font-mono font-semibold">Accommodations</span>
                    <span className="text-[#0f172a] font-medium">{PROPERTY_SPECS.beds}</span>
                  </div>
                  <div>
                    <span className="text-[#64748b] block text-[10px] uppercase font-mono font-semibold">Grounds</span>
                    <span className="text-[#0f172a] font-medium">{PROPERTY_SPECS.lot}</span>
                  </div>
                  <div>
                    <span className="text-[#64748b] block text-[10px] uppercase font-mono font-semibold">Completion</span>
                    <span className="text-[#0f172a] font-medium">{PROPERTY_SPECS.built}</span>
                  </div>
                </div>
              </div>

              {/* Form or Confirmation */}
              {isSubmitted ? (
                <div className="p-8 bg-[#f1f5f9] border border-[#cbd5e1] text-center space-y-3 rounded-xs">
                  <CheckCircle2 className="w-12 h-12 text-[#0f172a] mx-auto animate-bounce" />
                  <h4 className="font-cinzel text-2xl text-[#0f172a] uppercase">
                    Inquiry Received
                  </h4>
                  <p className="font-['Plus_Jakarta_Sans'] text-xs text-[#475569]">
                    Our private client partner will reach out within 2 hours to confirm your private showing and dispatch the comprehensive monograph dossier.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="block text-[10px] uppercase tracking-wider text-[#64748b] font-semibold">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Julian Montgomery"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#f8fafc] border border-[#cbd5e1] text-[#0f172a] placeholder-[#94a3b8] text-sm focus:outline-none focus:border-[#0f172a] transition-colors rounded-xs"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="block text-[10px] uppercase tracking-wider text-[#64748b] font-semibold">
                        Email Address *
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="julian@residence.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[#f8fafc] border border-[#cbd5e1] text-[#0f172a] placeholder-[#94a3b8] text-sm focus:outline-none focus:border-[#0f172a] transition-colors rounded-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[10px] uppercase tracking-wider text-[#64748b] font-semibold">
                        Phone Number *
                      </label>
                      <input
                        required
                        type="tel"
                        placeholder="+1 (561) 555-0199"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[#f8fafc] border border-[#cbd5e1] text-[#0f172a] placeholder-[#94a3b8] text-sm focus:outline-none focus:border-[#0f172a] transition-colors rounded-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="block text-[10px] uppercase tracking-wider text-[#64748b] font-semibold">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[#f8fafc] border border-[#cbd5e1] text-[#0f172a] text-sm focus:outline-none focus:border-[#0f172a] transition-colors rounded-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[10px] uppercase tracking-wider text-[#64748b] font-semibold">
                        Representation
                      </label>
                      <select
                        value={formData.buyerType}
                        onChange={(e) => setFormData({ ...formData, buyerType: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[#f8fafc] border border-[#cbd5e1] text-[#0f172a] text-sm focus:outline-none focus:border-[#0f172a] transition-colors rounded-xs"
                      >
                        <option value="Private Buyer">Direct Principal</option>
                        <option value="Family Office">Family Office Trustee</option>
                        <option value="Broker">Representing Broker</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] uppercase tracking-wider text-[#64748b] font-semibold">
                      Private Notes or Specific Inquiries
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Special requirements (private aviation escort, deed structuring, proof of funds details)..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#f8fafc] border border-[#cbd5e1] text-[#0f172a] placeholder-[#94a3b8] text-sm focus:outline-none focus:border-[#0f172a] transition-colors rounded-xs"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#0f172a] hover:bg-[#1e293b] active:scale-[0.99] text-white font-bold uppercase tracking-[0.2em] text-xs transition-all duration-200 cursor-pointer shadow-md rounded-xs"
                  >
                    CONFIRM PRIVATE APPOINTMENT
                  </button>

                  <p className="text-[10px] text-center text-[#94a3b8] font-mono uppercase tracking-wider">
                    STRICT NON-DISCLOSURE PROTOCOL ENFORCED
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
});

export default InquiryDrawer;
