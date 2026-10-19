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
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-[#08090a] flex flex-col items-center justify-center p-6 text-center select-none"
        >
          {/* Subtle Ambient Pulse Ring */}
          <div className="relative mb-8">
            <span className="absolute -inset-4 rounded-full bg-[#c5a880]/15 animate-ping duration-1000" />
            <div className="relative w-16 h-16 rounded-full luxury-glass border border-[#c5a880]/40 flex items-center justify-center shadow-[0_0_40px_rgba(197,168,128,0.25)]">
              <Compass className="w-8 h-8 text-[#c5a880] animate-spin-slow" />
            </div>
          </div>

          {/* Typography Header */}
          <span className="font-['sloop-script-three'] text-3xl text-[#e6d5bc] italic mb-1">
            ~ an exclusive unveiling ~
          </span>
          <h2 className="font-cinzel font-bold text-3xl md:text-4xl text-white uppercase tracking-widest mb-4">
            The Sanctuary
          </h2>

          {/* Progress Bar & Counter */}
          <div className="w-64 max-w-[80vw] space-y-2">
            <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#c5a880] to-[#e6d5bc]"
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.2 }}
              />
            </div>
            <div className="flex items-center justify-between text-[10px] uppercase font-['Maison_Neue_Extended'] tracking-widest text-white/50">
              <span>Streaming Drone Sequence</span>
              <span className="text-[#c5a880] font-bold">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
