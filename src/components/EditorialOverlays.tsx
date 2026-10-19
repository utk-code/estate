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
      {/* Top spacer for navbar */}
      <div className="h-20" />

      {/* Main Center Display Title: Free-floating with mix-blend-difference (Bolder Bodoni Moda / Cinzel Luxury Italian Editorial) */}
      <div className="w-full flex-1 flex items-center justify-center px-4 -mt-4 md:-mt-10 pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.h1
            key={currentChapter.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-white text-center font-cinzel text-3xl sm:text-6xl md:text-8xl lg:text-9xl tracking-[0.06em] font-bold uppercase select-none leading-none mix-blend-difference max-w-5xl"
          >
            {currentChapter.title}
          </motion.h1>
        </AnimatePresence>
      </div>

      {/* Bottom Architectural Dossier with Frosted Glass Plinth - Mobile Optimized */}
      <div className="relative bottom-14 sm:bottom-12 md:bottom-14 left-0 w-full px-4 sm:px-8 md:px-14 pointer-events-auto z-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={`dossier-${currentChapter.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="backdrop-blur-md bg-black/40 border border-white/20 p-4 sm:p-6 md:p-7 shadow-[0_12px_40px_rgba(0,0,0,0.25)] flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6"
          >
            {/* Left: Spatial Tag & Narrative */}
            <div className="max-w-xl md:max-w-2xl space-y-1.5 sm:space-y-2.5">
              <div className="flex flex-wrap items-center gap-x-2 text-[10px] sm:text-xs tracking-[0.2em] text-white/90 uppercase font-semibold">
                <span className="text-white font-bold">{currentChapter.tag}</span>
                <span className="text-white/40">•</span>
                <span className="text-white/95 font-medium">{currentChapter.location}</span>
              </div>

              <p className="text-white text-xs sm:text-[15px] md:text-[17px] font-['Plus_Jakarta_Sans'] font-medium leading-relaxed tracking-normal line-clamp-3 sm:line-clamp-none">
                {currentChapter.description}
              </p>
            </div>

            {/* Right: Technical Specifications */}
            <div className="flex flex-wrap md:flex-col items-start md:items-end gap-x-4 sm:gap-x-6 gap-y-1 sm:gap-y-2 text-[11px] sm:text-[13px] text-white shrink-0 border-t md:border-t-0 md:border-l border-white/20 pt-2.5 md:pt-0 md:pl-8">
              {currentChapter.specs.map((item, idx) => (
                <div key={idx} className="flex items-center gap-1.5 sm:gap-2">
                  <span className="text-white/70 uppercase tracking-wider text-[10px] sm:text-xs font-semibold">
                    {item.label}:
                  </span>
                  <span className="text-white font-bold tracking-tight">{item.value}</span>
                </div>
              ))}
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


