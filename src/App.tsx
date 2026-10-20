import React, { useState, useCallback, useMemo } from 'react';
import { CanvasScroller } from './components/CanvasScroller';
import { EditorialOverlays } from './components/EditorialOverlays';
import { Navbar } from './components/Navbar';
import { ChapterPill } from './components/ChapterPill';
import { InquiryDrawer } from './components/InquiryDrawer';
import { Preloader } from './components/Preloader';
import { SoundAmbiance } from './components/SoundAmbiance';
import { EditorialBrandExperience } from './components/EditorialBrandExperience';
import { CHAPTERS, Chapter, TOTAL_FRAMES } from './data/chapters';

export const App: React.FC = () => {
  const [scrollState, setScrollState] = useState<{ frame: number; progress: number }>({ frame: 0, progress: 0 });
  const [loadingProgress, setLoadingProgress] = useState<number>(0);
  const [isReady, setIsReady] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [isInquiryOpen, setIsInquiryOpen] = useState<boolean>(false);

  const totalFrames = TOTAL_FRAMES;

  // Derive current chapter based on atomic scroll state with instant top clamp
  const currentChapter = useMemo<Chapter>(() => {
    // Top boundary protection: always chapter 1 near origin
    if (scrollState.progress < 0.12 || scrollState.frame < 100) {
      return CHAPTERS[0];
    }
    const frameNumber = scrollState.frame + 1;
    const found = CHAPTERS.find(
      (ch) => frameNumber >= ch.frameStart && frameNumber <= ch.frameEnd
    );
    return found || (scrollState.frame > 200 ? CHAPTERS[CHAPTERS.length - 1] : CHAPTERS[0]);
  }, [scrollState.frame, scrollState.progress]);

  // Handle canvas frame & progress updates synchronously
  const handleFrameUpdate = useCallback((frameIndex: number, progress: number) => {
    setScrollState({ frame: frameIndex, progress });
  }, []);

  const handleLoadingProgress = useCallback((pct: number) => {
    setLoadingProgress(pct);
  }, []);

  const handleLoaded = useCallback(() => {
    setIsReady(true);
  }, []);

  // Jump to specific chapter on timeline click
  const handleSelectChapter = useCallback((chapter: Chapter) => {
    const container = document.getElementById('canvas-scroller-container');
    const totalScrollable = container
      ? container.offsetHeight - window.innerHeight
      : document.documentElement.scrollHeight - window.innerHeight;
    const targetScroll = chapter.progressStart * totalScrollable;
    const lenis = (window as any).lenis;
    if (lenis) {
      lenis.scrollTo(targetScroll, { duration: 1.4 });
    } else {
      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth',
      });
    }
  }, []);

  // Stable interaction callbacks to prevent child component re-renders
  const handleOpenInquiry = useCallback(() => {
    setIsInquiryOpen(true);
  }, []);

  const handleCloseInquiry = useCallback(() => {
    setIsInquiryOpen(false);
  }, []);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  return (
    <main className="relative bg-[#f8fafc] min-h-screen text-[#0f172a] select-none font-sans">
      {/* Light Steel Editorial Preloader */}
      <Preloader progress={loadingProgress} isReady={isReady} />

      {/* Web Audio Ambient Soundscape */}
      <SoundAmbiance isPlaying={!isMuted} progress={scrollState.progress} />

      {/* Global Header Navigation with Top Announcement Bar */}
      <Navbar
        onOpenInquiry={handleOpenInquiry}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
      />

      {/* Pinned Scrollytelling Canvas Engine (KEEPING THE SCROLL INTACT!) */}
      <CanvasScroller
        totalFrames={totalFrames}
        onFrameUpdate={handleFrameUpdate}
        onLoadingProgress={handleLoadingProgress}
        onLoaded={handleLoaded}
      />

      {/* Framer Motion Architectural HUD & Narrative Overlays in Light Steel Palette */}
      <EditorialOverlays
        currentChapter={currentChapter}
        progress={scrollState.progress}
        onOpenInquiry={handleOpenInquiry}
      />

      {/* Floating Spatial Chapter Navigation Timeline Bar */}
      <ChapterPill
        currentChapter={currentChapter}
        progress={scrollState.progress}
        onSelectChapter={handleSelectChapter}
      />

      {/* Complete Editorial Brand Experience (Matching Image 1's Layout & Image 2's Light Steel Palette) */}
      <EditorialBrandExperience onOpenInquiry={handleOpenInquiry} />

      {/* VIP Private Showing & Acquisition Slide-Over Drawer */}
      <InquiryDrawer
        isOpen={isInquiryOpen}
        onClose={handleCloseInquiry}
      />
    </main>
  );
};

export default App;
