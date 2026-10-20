import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Chapter } from '../data/chapters';

interface EditorialOverlaysProps {
  currentChapter: Chapter;
  progress: number;
  onOpenInquiry: () => void;
}

export const EditorialOverlays: React.FC<EditorialOverlaysProps> = React.memo(
  ({
    currentChapter,
    progress,
    onOpenInquiry,
  }) => {
    const isPastCanvas = progress >= 0.999;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isPastCanvas ? 0 : 1 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-0 pointer-events-none z-20 flex flex-col justify-between ${
        isPastCanvas ? 'hidden' : ''
      }`}
    >
      {/* Top spacer for announcement bar + navbar */}
      <div className="h-28" />

      {/* Main Center Display Title (matching high-contrast editorial title in Image 1) */}
      <div className="w-full flex-1 flex flex-col items-center justify-center px-4 -mt-4 md:-mt-8 pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentChapter.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center max-w-5xl"
          >
            <div className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-md px-3.5 py-1 mb-4 border border-[#cbd5e1] shadow-xs rounded-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0f172a]" />
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.25em] text-[#0f172a] uppercase">
                {currentChapter.tag}
              </span>
            </div>

            <h1 className="text-white font-cinzel text-3xl sm:text-6xl md:text-8xl lg:text-9xl tracking-[0.04em] font-bold uppercase select-none leading-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.55)]">
              {currentChapter.title}
            </h1>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Editorial Plinth in Light Steel palette (matching Image 1's clean white card aesthetic) */}
      <div className="relative bottom-8 sm:bottom-10 left-0 w-full px-4 sm:px-8 md:px-12 pointer-events-auto z-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={`dossier-${currentChapter.id}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="backdrop-blur-md bg-white/95 border border-[#cbd5e1] p-4 sm:p-6 md:p-7 shadow-[0_12px_32px_rgba(15,23,42,0.12)] flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 rounded-xs"
          >
            {/* Left: Spatial Tag & Narrative */}
            <div className="max-w-xl md:max-w-2xl space-y-1.5 sm:space-y-2">
              <div className="flex flex-wrap items-center gap-x-2 text-[10px] sm:text-xs tracking-[0.2em] text-[#64748b] uppercase font-semibold">
                <span className="text-[#0f172a] font-bold">{currentChapter.location}</span>
                <span>•</span>
                <span>ARCHITECTURAL SPECIFICATION</span>
              </div>

              <p className="text-[#334155] text-xs sm:text-[15px] md:text-[16px] font-['Plus_Jakarta_Sans'] font-medium leading-relaxed tracking-normal line-clamp-3 sm:line-clamp-none">
                {currentChapter.description}
              </p>
            </div>

            {/* Right: Technical Specifications & CTA Button */}
            <div className="flex flex-wrap md:flex-col items-start md:items-end gap-3 sm:gap-4 shrink-0 border-t md:border-t-0 md:border-l border-[#e2e8f0] pt-3 md:pt-0 md:pl-8">
              <div className="flex flex-wrap md:flex-col items-start md:items-end gap-x-4 gap-y-1 text-[11px] sm:text-xs">
                {currentChapter.specs.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-1.5">
                    <span className="text-[#64748b] uppercase tracking-wider text-[10px] font-semibold">
                      {item.label}:
                    </span>
                    <span className="text-[#0f172a] font-bold">{item.value}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={onOpenInquiry}
                className="bg-[#0f172a] hover:bg-[#1e293b] text-white px-4 py-2 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.16em] transition-all cursor-pointer shadow-xs rounded-xs w-full md:w-auto text-center"
              >
                REQUEST DOSSIER
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}, (prev, next) => {
  const prevPast = prev.progress >= 0.999;
  const nextPast = next.progress >= 0.999;
  return prev.currentChapter.id === next.currentChapter.id && prevPast === nextPast;
});

export default EditorialOverlays;
