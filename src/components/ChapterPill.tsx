import React from 'react';
import { motion } from 'framer-motion';
import { CHAPTERS, Chapter } from '../data/chapters';

interface ChapterPillProps {
  currentChapter: Chapter;
  progress: number;
  onSelectChapter: (chapter: Chapter) => void;
}

export const ChapterPill: React.FC<ChapterPillProps> = ({
  currentChapter,
  progress,
  onSelectChapter,
}) => {
  const isBeyondCanvas = progress >= 0.999;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isBeyondCanvas ? 0 : 1, y: isBeyondCanvas ? 10 : 0 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed bottom-2 sm:bottom-3 md:bottom-4 left-4 right-4 sm:left-8 sm:right-8 md:left-12 md:right-12 z-40 ${
        isBeyondCanvas ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      {/* Hairline Timeline Bar with touch-friendly hit area */}
      <div
        className="relative w-full h-5 sm:h-4 flex items-center cursor-pointer group"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const clickX = e.clientX - rect.left;
          const ratio = Math.max(0, Math.min(1, clickX / rect.width));
          const matching = CHAPTERS.slice().reverse().find((c) => ratio >= c.progressStart) || CHAPTERS[0];
          onSelectChapter(matching);
        }}
      >
        {/* Base Track Line */}
        <div className="w-full h-[2px] bg-white/40 shadow-xs relative transition-colors group-hover:bg-white/70">
          {/* Active Fill Line in Carbon */}
          <motion.div
            className="absolute top-0 left-0 h-[2px] bg-[#0f172a]"
            style={{ width: `${Math.min(100, Math.max(0, progress * 100))}%` }}
          />

          {/* Chapter Tick Marks */}
          {CHAPTERS.map((ch) => {
            const isCurrent = ch.id === currentChapter.id;
            const leftPct = `${ch.progressStart * 100}%`;

            return (
              <div
                key={ch.id}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectChapter(ch);
                }}
                className="absolute -top-[4px] -translate-x-1/2 flex flex-col items-center cursor-pointer py-1"
                style={{ left: leftPct }}
                title={ch.title}
              >
                {/* 2px Tick Mark */}
                <span
                  className={`w-[2px] block transition-all duration-200 ${
                    isCurrent
                      ? 'h-3 bg-[#0f172a] shadow-xs'
                      : 'h-2 bg-white/80 group-hover:bg-white'
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};
