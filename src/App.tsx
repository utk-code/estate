import React, { useState, useCallback, useMemo } from 'react';
import { CanvasScroller } from './components/CanvasScroller';
import { EditorialOverlays } from './components/EditorialOverlays';
import { Navbar } from './components/Navbar';
import { ChapterPill } from './components/ChapterPill';
import { InquiryDrawer } from './components/InquiryDrawer';
import { Preloader } from './components/Preloader';
import { SoundAmbiance } from './components/SoundAmbiance';
import { SpecsSection } from './components/SpecsSection';
import { HorizontalScrollGallery } from './components/HorizontalScrollGallery';
import { CardlessMotionGallery } from './components/CardlessMotionGallery';
import { CHAPTERS, Chapter, TOTAL_FRAMES } from './data/chapters';

export const App: React.FC = () => {
  const [currentFrame, setCurrentFrame] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [loadingProgress, setLoadingProgress] = useState<number>(0);
  const [isReady, setIsReady] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [isInquiryOpen, setIsInquiryOpen] = useState<boolean>(false);

  const totalFrames = TOTAL_FRAMES;

  // Derive current chapter based on frame number
  const currentChapter = useMemo<Chapter>(() => {
    const frameNumber = currentFrame + 1;
    const found = CHAPTERS.find(
      (ch) => frameNumber >= ch.frameStart && frameNumber <= ch.frameEnd
    );
    return found || (currentFrame > 200 ? CHAPTERS[CHAPTERS.length - 1] : CHAPTERS[0]);
  }, [currentFrame]);

  // Handle canvas frame & progress updates
  const handleFrameUpdate = useCallback((frameIndex: number, progress: number) => {
    setCurrentFrame(frameIndex);
    setScrollProgress(progress);
  }, []);

  const handleLoadingProgress = useCallback((pct: number) => {
    setLoadingProgress(pct);
  }, []);

  const handleLoaded = useCallback(() => {
    setIsReady(true);
  }, []);

  // Jump to specific chapter on timeline dot click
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
    <main className="relative bg-[#08090a] min-h-screen text-white select-none">
      {/* Luxury Cinematic Preloader */}
      <Preloader progress={loadingProgress} isReady={isReady} />

      {/* Web Audio Ambient Soundscape */}
      <SoundAmbiance isPlaying={!isMuted} progress={scrollProgress} />

      {/* Global Header Navigation */}
      <Navbar
        onOpenInquiry={handleOpenInquiry}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
      />

      {/* Pinned Scrollytelling Canvas Engine */}
      <CanvasScroller
        totalFrames={totalFrames}
        onFrameUpdate={handleFrameUpdate}
        onLoadingProgress={handleLoadingProgress}
        onLoaded={handleLoaded}
      />

      {/* Framer Motion Architectural HUD & Narrative Overlays */}
      <EditorialOverlays
        currentChapter={currentChapter}
        progress={scrollProgress}
        onOpenInquiry={handleOpenInquiry}
      />

      {/* Floating Spatial Chapter Navigation Pill */}
      <ChapterPill
        currentChapter={currentChapter}
        progress={scrollProgress}
        onSelectChapter={handleSelectChapter}
      />

      {/* GSAP ScrollTrigger Pinned Horizontal Walkthrough Gallery */}
      <HorizontalScrollGallery onOpenInquiry={handleOpenInquiry} />

      {/* Cardless Organic Kinetic Architectural Gallery with Framer Motion Parallax & 3D Tilt */}
      <CardlessMotionGallery onOpenInquiry={handleOpenInquiry} />

      {/* Post-Scroll Specifications Dossier & Private Valuation */}
      <SpecsSection onOpenInquiry={handleOpenInquiry} />

      {/* VIP Private Showing & Acquisition Slide-Over Drawer */}
      <InquiryDrawer
        isOpen={isInquiryOpen}
        onClose={handleCloseInquiry}
      />
    </main>
  );
};

export default App;
