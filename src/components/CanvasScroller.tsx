import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import { START_FRAME, TOTAL_FRAMES } from '../data/chapters';

gsap.registerPlugin(ScrollTrigger);

interface CanvasScrollerProps {
  totalFrames?: number;
  onFrameUpdate?: (frameIndex: number, progress: number) => void;
  onLoadingProgress?: (progress: number) => void;
  onLoaded?: () => void;
}

export const CanvasScroller: React.FC<CanvasScrollerProps> = ({
  totalFrames = TOTAL_FRAMES,
  onFrameUpdate,
  onLoadingProgress,
  onLoaded,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentFrameRef = useRef<number>(0);
  const lastReportedProgressRef = useRef<number>(0);
  const pendingLoadsRef = useRef<Set<number>>(new Set());
  const [isReady, setIsReady] = useState(false);

  // Helper to format frame path mapped from START_FRAME
  const getFrameUrl = useCallback((relativeIndex: number) => {
    const actualNumber = START_FRAME + relativeIndex;
    const padded = String(actualNumber).padStart(4, '0');
    const base = import.meta.env.BASE_URL || './';
    const cleanBase = base.endsWith('/') ? base : `${base}/`;
    return `${cleanBase}frames/frame_${padded}.webp`;
  }, []);

  // Draw current frame on canvas with responsive object-fit: cover
  const renderFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    // Use current frame or fallback to closest loaded frame across the array
    let img = imagesRef.current[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) {
      let bestImg: HTMLImageElement | null = null;
      // Search outward in expanding radius
      for (let offset = 1; offset < totalFrames; offset++) {
        const prev = imagesRef.current[frameIndex - offset];
        if (prev && prev.complete && prev.naturalWidth > 0) {
          bestImg = prev;
          break;
        }
        const next = imagesRef.current[frameIndex + offset];
        if (next && next.complete && next.naturalWidth > 0) {
          bestImg = next;
          break;
        }
      }
      img = bestImg;
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;

    // Cover calculation
    const imgRatio = imgWidth / imgHeight;
    const canvasRatio = canvasWidth / canvasHeight;

    let drawWidth = canvasWidth;
    let drawHeight = canvasHeight;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawHeight = canvasWidth / imgRatio;
      offsetY = (canvasHeight - drawHeight) / 2;
    } else {
      drawWidth = canvasHeight * imgRatio;
      offsetX = (canvasWidth - drawWidth) / 2;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    (window as any).__lastDrawnSrc = img.src;
    (window as any).__lastDrawnFrame = frameIndex;
  }, [totalFrames]);

  // Priority immediate on-demand loader around the playhead (deduplicated)
  const priorityLoad = useCallback((centerIndex: number) => {
    const windowSize = 6;
    for (let offset = -windowSize; offset <= windowSize; offset++) {
      const idx = centerIndex + offset;
      if (idx >= 0 && idx < totalFrames && !imagesRef.current[idx] && !pendingLoadsRef.current.has(idx)) {
        pendingLoadsRef.current.add(idx);
        const img = new Image();
        img.src = getFrameUrl(idx);
        img.onload = () => {
          imagesRef.current[idx] = img;
          pendingLoadsRef.current.delete(idx);
          if (Math.abs(currentFrameRef.current - idx) <= 2) {
            renderFrame(currentFrameRef.current);
          }
        };
        img.onerror = () => {
          pendingLoadsRef.current.delete(idx);
        };
      }
    }
  }, [totalFrames, getFrameUrl, renderFrame]);

  // Resize canvas according to device pixel ratio
  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    renderFrame(currentFrameRef.current);
  }, [renderFrame]);

  // Preload frames with 2-phase strategy:
  // Phase 1: Keyframe stride (every 10th frame) across the whole 22-second film
  // Phase 2: Fill all intermediate frames
  useEffect(() => {
    let isCancelled = false;
    imagesRef.current = new Array(totalFrames).fill(null);

    let loadedCount = 0;

    const loadIndex = (index: number): Promise<void> => {
      return new Promise((resolve) => {
        if (imagesRef.current[index]?.complete) {
          resolve();
          return;
        }
        const img = new Image();
        img.src = getFrameUrl(index);
        img.onload = () => {
          imagesRef.current[index] = img;
          if (!isCancelled) {
            loadedCount++;
            const pct = Math.round((loadedCount / totalFrames) * 100);
            onLoadingProgress?.(pct);
            if (Math.abs(index - currentFrameRef.current) <= 3) {
              renderFrame(currentFrameRef.current);
            }
          }
          resolve();
        };
        img.onerror = () => {
          loadedCount++;
          resolve();
        };
      });
    };

    const loadSequences = async () => {
      // Phase 1: Keyframes stride across the entire video (every 10 frames)
      const keyframePromises: Promise<void>[] = [];
      for (let i = 0; i < totalFrames; i += 10) {
        keyframePromises.push(loadIndex(i));
      }
      // Also load first 10 frames consecutively
      for (let i = 0; i < Math.min(10, totalFrames); i++) {
        if (!imagesRef.current[i]) keyframePromises.push(loadIndex(i));
      }
      await Promise.all(keyframePromises);

      if (isCancelled) return;
      setIsReady(true);
      onLoaded?.();
      renderFrame(0);

      // Phase 2: Progressively fill in the rest
      const remainingIndices: number[] = [];
      for (let i = 0; i < totalFrames; i++) {
        if (!imagesRef.current[i]?.complete) {
          remainingIndices.push(i);
        }
      }

      const chunkSize = 20;
      for (let i = 0; i < remainingIndices.length; i += chunkSize) {
        if (isCancelled) break;
        const batch = remainingIndices.slice(i, i + chunkSize);
        await Promise.all(batch.map((idx) => loadIndex(idx)));
        await new Promise((r) => setTimeout(r, 10));
      }
    };

    loadSequences();

    return () => {
      isCancelled = true;
    };
  }, [totalFrames, getFrameUrl, onLoadingProgress, onLoaded, renderFrame]);

  // Initialize Lenis + GSAP ScrollTrigger
  useEffect(() => {
    if (!isReady || !containerRef.current || !canvasRef.current) return;

    (window as any).__images = imagesRef.current;
    (window as any).__render = renderFrame;

    handleResize();
    window.addEventListener('resize', handleResize);
    renderFrame(0);

    // Initialize Lenis Smooth Scroll with ultra-responsive, low-latency configuration
    const lenis = new Lenis({
      duration: 0.45,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.15,
      touchMultiplier: 1.2,
    });
    (window as any).lenis = lenis;

    const updatePlayhead = (progress: number) => {
      const clampedProgress = Math.max(0, Math.min(1, progress));
      const frame = Math.min(
        Math.max(0, Math.floor(clampedProgress * (totalFrames - 1))),
        totalFrames - 1
      );

      // Fast-scroll origin clamp: when near the top, immediately snap to frame 0
      if (clampedProgress <= 0.008) {
        if (currentFrameRef.current !== 0 || lastReportedProgressRef.current !== 0) {
          currentFrameRef.current = 0;
          lastReportedProgressRef.current = 0;
          priorityLoad(0);
          renderFrame(0);
          onFrameUpdate?.(0, 0);
        }
        return;
      }

      if (
        frame === currentFrameRef.current &&
        Math.abs(clampedProgress - lastReportedProgressRef.current) < 0.002
      ) {
        return;
      }
      currentFrameRef.current = frame;
      lastReportedProgressRef.current = clampedProgress;
      priorityLoad(frame);
      renderFrame(frame);
      onFrameUpdate?.(frame, clampedProgress);
    };

    const handleScroll = () => {
      ScrollTrigger.update();
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable > 0) {
        const progress = -rect.top / totalScrollable;
        updatePlayhead(progress);
      }
    };

    // Both Lenis and native passive scroll listener to eliminate input lag
    lenis.on('scroll', handleScroll);
    window.addEventListener('scroll', handleScroll, { passive: true });

    const lenisRaf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(lenisRaf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      lenis.off('scroll', handleScroll);
      gsap.ticker.remove(lenisRaf);
      lenis.destroy();
    };
  }, [isReady, totalFrames]);

  return (
    <div
      id="canvas-scroller-container"
      ref={containerRef}
      className="relative w-full h-[650vh] bg-[#f8fafc] select-none"
    >
      {/* Sticky Canvas Viewport (Cinematic Color Grading: Vivid, crisp, non-dull) */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover block"
          style={{
            filter: 'contrast(1.08) saturate(1.22) brightness(1.02)',
          }}
        />
      </div>
    </div>
  );
};
