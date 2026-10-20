import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass } from 'lucide-react';

interface PreloaderProps {
  progress: number;
  isReady: boolean;
}

export const Preloader: React.FC<PreloaderProps> = ({ progress, isReady }) => {
  return (
    <AnimatePresence>
      {!isReady && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-[#f8fafc] flex flex-col items-center justify-center p-6 text-center select-none"
        >
          {/* Ambient Ring */}
          <div className="relative mb-8">
            <span className="absolute -inset-4 rounded-full bg-[#cbd5e1]/40 animate-ping duration-1000" />
            <div className="relative w-16 h-16 rounded-full bg-white border border-[#cbd5e1] flex items-center justify-center shadow-md">
              <Compass className="w-7 h-7 text-[#0f172a] animate-spin-slow" />
            </div>
          </div>

          {/* Typography Header */}
          <span className="text-[10px] font-mono tracking-[0.3em] text-[#64748b] uppercase mb-1">
            ARCHITECTURAL MONOGRAPH
          </span>
          <h2 className="font-cinzel font-bold text-3xl md:text-4xl text-[#0f172a] uppercase tracking-[0.2em] mb-6">
            The Sanctuary
          </h2>

          {/* Progress Bar & Counter */}
          <div className="w-64 max-w-[80vw] space-y-2">
            <div className="h-1.5 w-full bg-[#e2e8f0] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-[#0f172a]"
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.2 }}
              />
            </div>
            <div className="flex items-center justify-between text-[10px] uppercase font-mono tracking-widest text-[#64748b]">
              <span>Streaming Drone Sequence</span>
              <span className="text-[#0f172a] font-bold">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
