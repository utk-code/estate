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
      className={`fixed bottom-3 sm:bottom-4 md:bottom-5 left-4 right-4 sm:left-8 sm:right-8 md:left-14 md:right-14 z-40 ${
        isBeyondCanvas ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      {/* Hairline Timeline Bar with touch-friendly hit area */}
      <div
        className="relative w-full h-6 sm:h-4 flex items-center cursor-pointer group"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const clickX = e.clientX - rect.left;
          const ratio = Math.max(0, Math.min(1, clickX / rect.width));
          // Find matching chapter or calculate scroll
          const matching = CHAPTERS.slice().reverse().find((c) => ratio >= c.progressStart) || CHAPTERS[0];
          onSelectChapter(matching);
        }}
      >
        {/* Base Track Line */}
        <div className="w-full h-[1px] bg-white/25 relative transition-colors group-hover:bg-white/40">
          {/* Active Fill Line */}
          <motion.div
            className="absolute top-0 left-0 h-[1.5px] bg-white"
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
                className="absolute -top-[3px] -translate-x-1/2 flex flex-col items-center cursor-pointer py-1"
                style={{ left: leftPct }}
                title={ch.title}
              >
                {/* 1px Tick Mark */}
                <span
                  className={`w-[1px] block transition-all duration-200 ${
                    isCurrent
                      ? 'h-2 bg-white'
                      : 'h-1.5 bg-white/40 group-hover:bg-white/70'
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

