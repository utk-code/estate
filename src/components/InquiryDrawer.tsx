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
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md"
          />

          {/* Drawer Slide-in: 280ms duration ceiling adhering to Emil Kowalski motion spec */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 h-full w-full max-w-lg z-50 bg-[#0c0d10] border-l border-white/15 shadow-2xl flex flex-col overflow-y-auto"
          >
            {/* Header */}
            <div className="p-6 md:p-8 border-b border-white/10 flex items-center justify-between">
              <div>
                <span className="font-['Plus_Jakarta_Sans'] text-[10px] uppercase tracking-[0.25em] text-[#c5a880] font-bold block mb-1">
                  Private Acquisition
                </span>
                <h3 className="font-cinzel font-bold text-2xl sm:text-3xl text-white uppercase tracking-wide">
                  Schedule Private Tour
                </h3>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-white/70 hover:text-white transition-all duration-150 active:scale-[0.95] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Estate Snapshot Card */}
            <div className="p-6 md:p-8 space-y-6 flex-1">
              <div className="backdrop-blur-md bg-white/[0.03] p-5 border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-cinzel font-bold text-xl sm:text-2xl text-white uppercase">
                    {PROPERTY_SPECS.title}
                  </span>
                  <span className="font-cinzel font-bold text-base sm:text-lg text-[#c5a880]">
                    {PROPERTY_SPECS.price}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-white/70 text-xs font-['Plus_Jakarta_Sans']">
                  <MapPin className="w-3.5 h-3.5 text-[#c5a880]" />
                  <span>{PROPERTY_SPECS.address}</span>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-xs">
                  <div>
                    <span className="text-white/40 block text-[10px] uppercase font-['Plus_Jakarta_Sans'] font-semibold">Living Space</span>
                    <span className="text-white font-medium">{PROPERTY_SPECS.sqft}</span>
                  </div>
                  <div>
                    <span className="text-white/40 block text-[10px] uppercase font-['Plus_Jakarta_Sans'] font-semibold">Accommodations</span>
                    <span className="text-white font-medium">{PROPERTY_SPECS.beds}</span>
                  </div>
                  <div>
                    <span className="text-white/40 block text-[10px] uppercase font-['Plus_Jakarta_Sans'] font-semibold">Grounds</span>
                    <span className="text-white font-medium">{PROPERTY_SPECS.lot}</span>
                  </div>
                  <div>
                    <span className="text-white/40 block text-[10px] uppercase font-['Plus_Jakarta_Sans'] font-semibold">Completion</span>
                    <span className="text-white font-medium">{PROPERTY_SPECS.built}</span>
                  </div>
                </div>
              </div>

              {/* Form or Confirmation */}
              {isSubmitted ? (
                <div className="p-8 bg-white/[0.04] border border-[#c5a880]/30 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#c5a880] mx-auto animate-bounce" />
                  <h4 className="font-cinzel text-2xl text-white uppercase">
                    Inquiry Received
                  </h4>
                  <p className="font-['Plus_Jakarta_Sans'] text-xs text-white/70">
                    Our private client partner will reach out within 2 hours to confirm your private showing and dispatch the comprehensive dossier.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="block font-['Plus_Jakarta_Sans'] text-[10px] uppercase tracking-wider text-white/60 font-semibold">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Julian Montgomery"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 text-white placeholder-white/20 text-sm focus:outline-none focus:border-white/50 transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="block font-['Plus_Jakarta_Sans'] text-[10px] uppercase tracking-wider text-white/60 font-semibold">
                        Email Address *
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="julian@residence.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 bg-white/5 border border-white/10 text-white placeholder-white/20 text-sm focus:outline-none focus:border-white/50 transition-colors"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block font-['Plus_Jakarta_Sans'] text-[10px] uppercase tracking-wider text-white/60 font-semibold">
                        Phone Number *
                      </label>
                      <input
                        required
                        type="tel"
                        placeholder="+1 (561) 555-0192"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 bg-white/5 border border-white/10 text-white placeholder-white/20 text-sm focus:outline-none focus:border-white/50 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="block font-['Plus_Jakarta_Sans'] text-[10px] uppercase tracking-wider text-white/60 font-semibold">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full px-4 py-2.5 bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-white/50 transition-colors"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block font-['Plus_Jakarta_Sans'] text-[10px] uppercase tracking-wider text-white/60 font-semibold">
                        Representation
                      </label>
                      <select
                        value={formData.buyerType}
                        onChange={(e) => setFormData({ ...formData, buyerType: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[#121316] border border-white/10 text-white text-sm focus:outline-none focus:border-white/50 transition-colors"
                      >
                        <option value="Private Buyer">Direct Private Buyer</option>
                        <option value="Broker Representation">Licensed Broker</option>
                        <option value="Family Office">Family Office / Trustee</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block font-['Plus_Jakarta_Sans'] text-[10px] uppercase tracking-wider text-white/60 font-semibold">
                      Specific Inquiries / Preferences
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Mention any specific interest in furnishings, closing timeline, or private aviation coordination..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 text-white placeholder-white/20 text-sm focus:outline-none focus:border-white/50 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-white text-black font-['Plus_Jakarta_Sans'] text-xs uppercase tracking-[0.2em] font-bold transition-all duration-150 active:scale-[0.98] hover:bg-[#e6d5bc] shadow-[0_4px_20px_rgba(255,255,255,0.12)] cursor-pointer mt-2"
                  >
                    Confirm Private Walkthrough Request
                  </button>
                </form>
              )}
            </div>

            {/* Footer Direct Contact */}
            <div className="p-6 bg-black/50 border-t border-white/10 flex items-center justify-between text-xs text-white/60 font-['Plus_Jakarta_Sans']">
              <span className="text-[10px] uppercase tracking-wider font-semibold">
                Douglas Elliman Luxury Portfolio
              </span>
              <span className="text-white font-medium">+1 (561) 829-4400</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
});

export default InquiryDrawer;
