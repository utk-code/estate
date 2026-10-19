import React, { useEffect, useRef } from 'react';

export const LiquidGradientCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let animationFrameId: number;
    let isVisible = false;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = (container.offsetWidth || window.innerWidth) * dpr;
      canvas.height = (container.offsetHeight || 800) * dpr;
    };

    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      if (!isVisible) return;

      t += 0.007;
      const width = canvas.width;
      const height = canvas.height;

      // Base background: soft dark obsidian
      ctx.fillStyle = '#060709';
      ctx.fillRect(0, 0, width, height);

      // Create multiple harmonic fluid light orbs
      // Liquid Orb 1: Luminous soft ivory/white light that swells and rotates
      const x1 = width * 0.5 + Math.sin(t * 0.7) * (width * 0.28);
      const y1 = height * 0.45 + Math.cos(t * 0.9) * (height * 0.22);
      const r1 = Math.min(width, height) * 0.55;

      const grad1 = ctx.createRadialGradient(x1, y1, 0, x1, y1, r1);
      grad1.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
      grad1.addColorStop(0.35, 'rgba(245, 240, 230, 0.09)');
      grad1.addColorStop(0.7, 'rgba(212, 175, 55, 0.03)');
      grad1.addColorStop(1, 'rgba(6, 7, 9, 0)');

      ctx.fillStyle = grad1;
      ctx.beginPath();
      ctx.arc(x1, y1, r1, 0, Math.PI * 2);
      ctx.fill();

      // Liquid Orb 2: Counter-balancing gentle champagne liquid orb
      const x2 = width * 0.45 + Math.cos(t * 0.6) * (width * 0.25);
      const y2 = height * 0.55 + Math.sin(t * 0.8) * (height * 0.24);
      const r2 = Math.min(width, height) * 0.65;

      const grad2 = ctx.createRadialGradient(x2, y2, 0, x2, y2, r2);
      grad2.addColorStop(0, 'rgba(255, 255, 255, 0.12)');
      grad2.addColorStop(0.4, 'rgba(230, 225, 215, 0.06)');
      grad2.addColorStop(0.75, 'rgba(255, 255, 255, 0.02)');
      grad2.addColorStop(1, 'rgba(6, 7, 9, 0)');

      ctx.fillStyle = grad2;
      ctx.beginPath();
      ctx.arc(x2, y2, r2, 0, Math.PI * 2);
      ctx.fill();

      // Liquid Orb 3: Flowing center crest
      const x3 = width * 0.5 + Math.sin(t * 1.1) * (width * 0.15);
      const y3 = height * 0.5 + Math.cos(t * 0.95) * (height * 0.16);
      const r3 = Math.min(width, height) * 0.42;

      const grad3 = ctx.createRadialGradient(x3, y3, 0, x3, y3, r3);
      grad3.addColorStop(0, 'rgba(255, 255, 255, 0.18)');
      grad3.addColorStop(0.5, 'rgba(255, 255, 255, 0.05)');
      grad3.addColorStop(1, 'rgba(6, 7, 9, 0)');

      ctx.fillStyle = grad3;
      ctx.beginPath();
      ctx.arc(x3, y3, r3, 0, Math.PI * 2);
      ctx.fill();

      animationFrameId = requestAnimationFrame(render);
    };

    // IntersectionObserver pauses rendering when outside viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!isVisible) {
              isVisible = true;
              animationFrameId = requestAnimationFrame(render);
            }
          } else {
            isVisible = false;
            cancelAnimationFrame(animationFrameId);
          }
        });
      },
      { threshold: 0.05 }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <canvas
        ref={canvasRef}
        className="w-full h-full block filter blur-[50px] opacity-90 transition-opacity duration-1000"
        style={{ transform: 'translateZ(0)' }}
      />
      {/* Subtle organic vignette */}
      <div className="absolute inset-0 bg-radial from-transparent via-[#08090a]/40 to-[#08090a]/90 pointer-events-none" />
    </div>
  );
};

export default React.memo(LiquidGradientCanvas);
