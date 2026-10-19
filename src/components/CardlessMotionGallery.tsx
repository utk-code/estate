import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { ArrowUpRight, Compass, Sparkles } from 'lucide-react';

interface CardlessMotionGalleryProps {
  onOpenInquiry: () => void;
}

interface ArchitecturalVisual {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  dimension: string;
  imgUrl: string;
}

// 7 Curated Architectural Images organized into balanced, aligned editorial rows (WebP compressed)
const VISUALS_ROW_1: ArchitecturalVisual[] = [
  {
    id: 'foyer',
    title: 'The Great Atrium',
    subtitle: 'Double-height cathedral volume framed in floor-to-ceiling acoustic glass',
    tag: 'PORTAL 01',
    dimension: '34FT VOID',
    imgUrl: './images/atrium.webp',
  },
  {
    id: 'cantilever',
    title: 'Twilight Overhang',
    subtitle: 'Post-tensioned concrete loggia projecting 18 feet over the reflecting basin',
    tag: 'ELEVATION 02',
    dimension: '18FT CANTILEVER',
    imgUrl: './images/twilight-overhang.webp',
  },
];

const VISUAL_HERO: ArchitecturalVisual = {
  id: 'living',
  title: 'The Great Room Vista',
  subtitle: 'Unbroken panoramic threshold blending interior terrazzo seamlessly into water',
  tag: 'PANORAMA 03',
  dimension: 'ZERO THRESHOLD',
  imgUrl: './images/great-room.webp',
};

const VISUALS_ROW_2: ArchitecturalVisual[] = [
  {
    id: 'facade',
    title: 'Curvilinear Monolith',
    subtitle: 'Hydrated lime stucco swept in unbroken organic sweeps along the south axis',
    tag: 'FACADE 04',
    dimension: 'SOUTH PROFILE',
    imgUrl: './images/facade.webp',
  },
  {
    id: 'lounge',
    title: 'Subterranean Salon',
    subtitle: 'Fluted travertine coffered ceiling and recessed 2700K perimeter aura illumination',
    tag: 'INTERIOR 05',
    dimension: '2700K CHROMA',
    imgUrl: './images/subterranean-salon.webp',
  },
];

const VISUALS_ROW_3: ArchitecturalVisual[] = [
  {
    id: 'stair',
    title: 'Helical Ascent',
    subtitle: 'Continuous bronze stringer and floating cast-stone treads suspended by tension rods',
    tag: 'CORE 06',
    dimension: 'SOLID BRONZE',
    imgUrl: './images/primary-retreat.webp',
  },
  {
    id: 'pavilion',
    title: 'Solar Solarium',
    subtitle: 'Floor plate oriented to capture the winter solstice solar path with micro-louvers',
    tag: 'HORIZON 07',
    dimension: 'SOLAR ALIGNED',
    imgUrl: './images/resort-terrace.webp',
  },
];

// Single Cardless Visual Item: Strictly Level, Clean Grid Alignment with 3D Mouse Physics & Inner Scroll Parallax
const AlignedVisualItem: React.FC<{
  item: ArchitecturalVisual;
  onOpenInquiry: () => void;
  heightClass?: string;
  className?: string;
}> = ({ item, onOpenInquiry, heightClass = 'h-[320px] sm:h-[420px] md:h-[540px]', className = '' }) => {
  const itemRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Inner image scroll parallax (window effect: container stays locked in grid, inner image glides smoothly)
  const { scrollYProgress } = useScroll({
    target: itemRef,
    offset: ['start end', 'end start'],
  });
  const innerImgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  // Mouse spring 3D tilt coordinates (only active on hover, 100% level at rest)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 260, damping: 24 });
  const springY = useSpring(mouseY, { stiffness: 260, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // Disable heavy 3D tilt on touch/coarse devices
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (!itemRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x * 10);
    mouseY.set(y * -10);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={itemRef}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`relative group will-change-transform ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* 3D Perspective Container - 100% Plumb & Level at rest */}
      <motion.div
        style={{
          rotateX: springY,
          rotateY: springX,
          transformPerspective: 1200,
        }}
        className="relative overflow-hidden cursor-pointer"
        onClick={onOpenInquiry}
      >
        {/* Cardless Image Viewport with Shared Fixed Height for Strict Row Alignment */}
        <div className={`w-full ${heightClass} overflow-hidden relative bg-[#0d0e12]`}>
          <motion.img
            src={item.imgUrl}
            alt={item.title}
            loading="lazy"
            decoding="async"
            style={{
              y: innerImgY,
              scale: 1.14,
            }}
            animate={{
              filter: isHovered ? 'brightness(1.04) contrast(1.05)' : 'brightness(0.92) contrast(1.02)',
            }}
            transition={{ duration: 0.5 }}
            className="w-full h-full object-cover will-change-transform"
          />

          {/* Optical Vignette & Lighting Gradients (No card borders) */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/30 pointer-events-none opacity-85 group-hover:opacity-65 transition-opacity duration-700" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-black/25 pointer-events-none" />

          {/* Subtle Golden Glow on Hover */}
          <motion.div
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 pointer-events-none ring-1 ring-[#d4af37]/40"
          />

          {/* Perfectly Aligned Top Metadata Dossier */}
          <div className="absolute top-0 left-0 right-0 h-12 sm:h-16 px-4 sm:px-6 md:px-8 z-20 flex items-center justify-between border-b border-white/5">
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37]" />
              <span className="font-['Syne',sans-serif] text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#d4af37] font-bold">
                {item.tag}
              </span>
            </div>
            <div className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-white/50">
              {item.dimension}
            </div>
          </div>

          {/* Perfectly Aligned Bottom Typography & Interactive Trigger */}
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8 z-20 flex items-end justify-between gap-3 sm:gap-4">
            <div className="max-w-xl">
              <motion.h3
                animate={{
                  color: isHovered ? '#d4af37' : '#ffffff',
                }}
                transition={{ duration: 0.3 }}
                className="font-cinzel font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl text-white tracking-wide leading-none mb-1.5"
              >
                {item.title}
              </motion.h3>
              <p className="text-[11px] sm:text-xs md:text-sm text-white/70 font-['Plus_Jakarta_Sans',sans-serif] leading-relaxed line-clamp-1 font-light">
                {item.subtitle}
              </p>
            </div>

            <motion.div
              animate={{
                scale: isHovered ? 1.08 : 1,
                backgroundColor: isHovered ? '#d4af37' : 'rgba(255, 255, 255, 0.1)',
                color: isHovered ? '#000000' : '#ffffff',
              }}
              transition={{ duration: 0.3 }}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex-shrink-0 flex items-center justify-center backdrop-blur-md transition-colors"
            >
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const CardlessMotionGallery: React.FC<CardlessMotionGalleryProps> = React.memo(({
  onOpenInquiry,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const textDriftLeft = useTransform(scrollYProgress, [0, 1], ['5%', '-25%']);
  const textDriftRight = useTransform(scrollYProgress, [0, 1], ['-20%', '15%']);

  return (
    <section
      ref={containerRef}
      className="relative bg-[#08090a] py-20 sm:py-32 md:py-44 px-4 sm:px-8 lg:px-16 overflow-hidden border-t border-white/5"
    >
      {/* Background Kinetic Marquee Typography */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
        <motion.div
          style={{ x: textDriftLeft }}
          className="whitespace-nowrap font-cinzel text-[20vw] sm:text-[15vw] leading-none text-white/[0.025] tracking-tighter uppercase font-bold"
        >
          WEIGHTLESS STONE &bull; PURE VOID &bull; LIGHT
        </motion.div>
        <motion.div
          style={{ x: textDriftRight }}
          className="whitespace-nowrap font-cinzel text-[20vw] sm:text-[15vw] leading-none text-[#d4af37]/[0.02] tracking-tighter uppercase font-bold mt-64 sm:mt-96"
        >
          MONOLITHIC ATMOSPHERE &bull; SANCTUARY
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Editorial Section Header: Perfectly Aligned Grid */}
        <div className="mb-12 sm:mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8 border-b border-white/10 pb-8 sm:pb-12">
          <div>
            <div className="flex items-center space-x-2.5 sm:space-x-3 mb-3 sm:mb-4">
              <span className="w-2 h-2 rounded-full bg-[#d4af37]" />
              <span className="font-['Syne',sans-serif] text-[10px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[#d4af37] font-bold">
                KINETIC ARCHIVE &bull; VOLUMETRIC FOLIO
              </span>
            </div>
            <h2 className="font-cinzel font-bold text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-white tracking-wide leading-[0.98]">
              Living Monoliths
            </h2>
          </div>

          <div className="max-w-md">
            <p className="font-['Plus_Jakarta_Sans',sans-serif] text-xs sm:text-sm md:text-base text-white/70 leading-relaxed font-light mb-4 sm:mb-6">
              An unbordered architectural study in cast mineral concrete, suspended glass portals, and light-sculpted voids. Every vantage is calibrated to a rigorous structural grid.
            </p>
            <div className="flex items-center space-x-4 sm:space-x-6 text-[10px] sm:text-xs text-white/40 font-mono">
              <span className="flex items-center space-x-1.5">
                <Compass className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>26.3683° N, 80.1289° W</span>
              </span>
              <span>&bull;</span>
              <span className="flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>7 PERSPECTIVES</span>
              </span>
            </div>
          </div>
        </div>

        {/* PROPERLY ALIGNED CARDLESS ARCHITECTURAL ROWS */}
        <div className="space-y-12 md:space-y-16">
          {/* ROW 1: Perfectly Aligned Symmetrical Pair (6 cols + 6 cols, matched height) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
            <AlignedVisualItem
              item={VISUALS_ROW_1[0]}
              onOpenInquiry={onOpenInquiry}
              heightClass="h-[460px] md:h-[560px]"
              className="md:col-span-6"
            />
            <AlignedVisualItem
              item={VISUALS_ROW_1[1]}
              onOpenInquiry={onOpenInquiry}
              heightClass="h-[460px] md:h-[560px]"
              className="md:col-span-6"
            />
          </div>

          {/* ROW 2: Monumental Full-Width Panoramic Bleed */}
          <div className="w-full">
            <AlignedVisualItem
              item={VISUAL_HERO}
              onOpenInquiry={onOpenInquiry}
              heightClass="h-[380px] md:h-[520px]"
              className="w-full"
            />
          </div>

          {/* ROW 3: Perfectly Aligned Symmetrical Pair (6 cols + 6 cols, matched height) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
            <AlignedVisualItem
              item={VISUALS_ROW_2[0]}
              onOpenInquiry={onOpenInquiry}
              heightClass="h-[460px] md:h-[560px]"
              className="md:col-span-6"
            />
            <AlignedVisualItem
              item={VISUALS_ROW_2[1]}
              onOpenInquiry={onOpenInquiry}
              heightClass="h-[460px] md:h-[560px]"
              className="md:col-span-6"
            />
          </div>

          {/* ROW 4: Perfectly Aligned Symmetrical Pair (6 cols + 6 cols, matched height) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
            <AlignedVisualItem
              item={VISUALS_ROW_3[0]}
              onOpenInquiry={onOpenInquiry}
              heightClass="h-[460px] md:h-[560px]"
              className="md:col-span-6"
            />
            <AlignedVisualItem
              item={VISUALS_ROW_3[1]}
              onOpenInquiry={onOpenInquiry}
              heightClass="h-[460px] md:h-[560px]"
              className="md:col-span-6"
            />
          </div>
        </div>

        {/* Section Bottom Interactive Trigger */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-28 pt-12 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center space-x-4">
            <div className="w-3 h-3 rounded-full border border-[#d4af37] flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-[#d4af37]" />
            </div>
            <span className="font-['Syne',sans-serif] text-xs uppercase tracking-[0.25em] text-white/80">
              EXPLORE FULL ARCHITECTURAL DOSSIER & VALUATION
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenInquiry}
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#d4af37] to-[#e6d5bc] text-black font-['Syne',sans-serif] text-xs uppercase tracking-[0.2em] font-semibold flex items-center space-x-2.5 shadow-xl shadow-[#d4af37]/20 hover:shadow-[#d4af37]/40 transition-shadow duration-300"
          >
            <span>SCHEDULE CURATED TOUR</span>
            <ArrowUpRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
});

export default CardlessMotionGallery;
