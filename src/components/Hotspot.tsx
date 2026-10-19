import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import { HotspotItem } from '../data/chapters';

interface HotspotProps {
  hotspot: HotspotItem;
}

export const Hotspot: React.FC<HotspotProps> = ({ hotspot }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="absolute z-30 -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
      style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
    >
      {/* Pulse Beacon Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center justify-center w-8 h-8 rounded-full cursor-pointer focus:outline-none"
        aria-label={`View details for ${hotspot.label}`}
      >
        {/* Radiating Radar Ring */}
        <span className="absolute inset-0 rounded-full bg-[#c5a880]/30 animate-ping opacity-75 duration-1000" />
        
        {/* Glow Halo */}
        <span className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#c5a880]/40 to-[#e6d5bc]/40 blur-[3px] group-hover:scale-125 transition-transform" />

        {/* Center Core */}
        <span className="relative flex items-center justify-center w-5 h-5 rounded-full bg-[#121316] border border-[#c5a880]/80 text-[#c5a880] shadow-[0_0_15px_rgba(197,168,128,0.5)] group-hover:scale-110 transition-transform">
          <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
        </span>
      </button>

      {/* Popover Card */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 -translate-x-1/2 bottom-full mb-3 w-64 p-4 rounded-xl luxury-glass border border-[#c5a880]/30 shadow-2xl z-40 text-left pointer-events-auto"
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] uppercase tracking-wider font-['Maison_Neue_Extended'] font-medium bg-[#c5a880]/15 text-[#c5a880] border border-[#c5a880]/20">
                <Sparkles className="w-2.5 h-2.5" />
                {hotspot.category || 'Architectural Spec'}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsOpen(false);
                }}
                className="text-white/40 hover:text-white transition-colors p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <h4 className="font-['Maison_Neue_Extended'] text-sm font-semibold text-white tracking-tight mb-1">
              {hotspot.label}
            </h4>
            <p className="font-sans text-xs text-white/70 leading-relaxed">
              {hotspot.description}
            </p>

            {/* Micro Arrow Pointer */}
            <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-x-6 border-x-transparent border-t-6 border-t-[rgba(14,15,18,0.7)]" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
