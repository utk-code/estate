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
    // On frame 1 / initial landing (progress < 0.12 or chapter is 1), keep frame 1 completely uncluttered
    const isInitialFrame = progress < 0.12 || currentChapter.id === 1;

    return (
      <div
        className={`fixed inset-0 pointer-events-none z-20 flex flex-col justify-between transition-opacity duration-200 ${
          isPastCanvas ? 'opacity-0 pointer-events-none hidden' : 'opacity-100'
        }`}
      >
        {/* Top spacer for announcement bar + navbar */}
        <div className="h-28" />

        {/* Main Center Display Title - Concurrent rendering without mode="wait" to prevent scroll lag queue */}
        <div className="w-full flex-1 flex flex-col items-center justify-center px-4 -mt-2 md:-mt-6 pointer-events-none">
          <AnimatePresence>
            <motion.div
              key={`headline-${currentChapter.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10, transition: { duration: 0.12 } }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center max-w-4xl"
            >
              {/* Tag Badge */}
              <div className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-md px-3 py-1 mb-3 border border-[#cbd5e1] shadow-xs rounded-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0f172a]" />
                <span className="text-[10px] font-sans font-bold tracking-[0.2em] text-[#0f172a] uppercase">
                  {currentChapter.tag}
                </span>
              </div>

              {/* Headline: Refined font scale (text-2xl sm:text-4xl md:text-5xl lg:text-6xl) */}
              <h1 className="text-white font-cinzel text-2xl sm:text-4xl md:text-5xl lg:text-6xl tracking-[0.08em] font-bold uppercase select-none leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
                {currentChapter.title}
              </h1>

              {/* First Frame Minimal Scroll Cue */}
              {isInitialFrame && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.1 } }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  className="mt-6 flex flex-col items-center gap-2 text-white/90"
                >
                  <span className="text-[10px] font-sans font-semibold tracking-[0.24em] uppercase bg-black/35 backdrop-blur-sm px-3.5 py-1.5 rounded-xs border border-white/25">
                    SCROLL TO ENTER GROUNDS
                  </span>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Editorial Plinth: HIDDEN ON FIRST FRAME, SLIDES IN ON OTHER FRAMES */}
        <div className="relative bottom-8 sm:bottom-10 left-0 w-full px-4 sm:px-8 md:px-12 pointer-events-auto z-20 min-h-[90px]">
          <AnimatePresence>
            {!isInitialFrame && (
              <motion.div
                key={`dossier-${currentChapter.id}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20, transition: { duration: 0.12 } }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="backdrop-blur-md bg-white/95 border border-[#cbd5e1] p-4 sm:p-5 md:p-6 shadow-[0_12px_32px_rgba(15,23,42,0.12)] flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 rounded-xs"
              >
                {/* Left: Spatial Tag & Narrative */}
                <div className="max-w-xl md:max-w-2xl space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-2 text-[11px] tracking-[0.18em] text-[#64748b] uppercase font-semibold font-sans">
                    <span className="text-[#0f172a] font-bold">{currentChapter.location}</span>
                    <span>•</span>
                    <span>ARCHITECTURAL SPECIFICATION</span>
                  </div>

                  <p className="text-[#334155] text-xs sm:text-[14px] font-sans font-medium leading-relaxed tracking-normal line-clamp-2 sm:line-clamp-none">
                    {currentChapter.description}
                  </p>
                </div>

                {/* Right: Technical Specifications & CTA Button */}
                <div className="flex flex-wrap md:flex-col items-start md:items-end gap-3 shrink-0 border-t md:border-t-0 md:border-l border-[#e2e8f0] pt-3 md:pt-0 md:pl-7">
                  <div className="flex flex-wrap md:flex-col items-start md:items-end gap-x-4 gap-y-1 text-xs font-sans">
                    {currentChapter.specs.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-1.5">
                        <span className="text-[#64748b] uppercase tracking-wider text-[11px] font-semibold">
                          {item.label}:
                        </span>
                        <span className="text-[#0f172a] font-bold">{item.value}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={onOpenInquiry}
                    className="bg-[#0f172a] hover:bg-[#1e293b] text-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-all cursor-pointer shadow-xs rounded-xs w-full md:w-auto text-center font-sans"
                  >
                    REQUEST DOSSIER
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  }
);

export default EditorialOverlays;
