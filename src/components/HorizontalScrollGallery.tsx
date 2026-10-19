import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Compass, ShieldCheck, Sparkles, MapPin, Layers, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Curated high-resolution architectural photography optimized as high-fidelity WebP
const CURATED_PANORAMAS = [
  {
    id: 'living-pavilion',
    tag: 'GALLERY 01 / LIVING PAVILION',
    title: 'Double-Height Great Room',
    subtitle: '11.5-FT VOLUME & ILLUMINATED ONYX',
    description: 'Expansive open-plan reception salon seamlessly transitioning to poolside travertine through recessed motorized glass curtain walls.',
    image: './images/great-room.webp',
    specs: ['Finished Teak Ceilings', '12-Ft Linear Vapor Hearth', 'Concealed Sonance Matrix'],
  },
  {
    id: 'culinary-suite',
    tag: 'GALLERY 02 / CULINARY SUITE',
    title: 'Calacatta Marble Atelier',
    subtitle: 'CUSTOM SMOKED FRENCH OAK',
    description: 'Sculptural waterfall island carved from Italian Calacatta marble, equipped with full Miele MasterCool refrigeration and hidden preparation scullery.',
    image: './images/culinary-suite.webp',
    specs: ['Dual Convection Ovens', '148-Bottle Wine Gallery', 'Touch-Latch Millwork'],
  },
  {
    id: 'master-sanctuary',
    tag: 'GALLERY 03 / PRIMARY RETREAT',
    title: 'The Master Sanctuary Suite',
    subtitle: 'PANORAMIC SUNSET FAIRWAY VISTAS',
    description: 'Full-floor private wing featuring private cantilevered terrace, dual custom boutique dressing rooms, and book-matched stone spa bath.',
    image: './images/primary-retreat.webp',
    specs: ['1,850 Under-Roof Sq Ft', 'Freestanding Soaking Vessel', 'Automated Privacy Screens'],
  },
  {
    id: 'spa-bath',
    tag: 'GALLERY 04 / WELLNESS SPA',
    title: 'Honed Travertine Spa Bath',
    subtitle: 'CIRCADIAN 2700K CHROMATHERAPY',
    description: 'Monolithic zero-threshold rain room lined in hand-selected Italian travertine with frameless thermal glazing overlooking private bamboo garden.',
    image: './images/spa-bath.webp',
    specs: ['Steam Spa Enclosure', 'Unlacquered Brass Fixtures', 'Heated Limestone Flooring'],
  },
  {
    id: 'resort-terrace',
    tag: 'GALLERY 05 / OUTDOOR OASIS',
    title: 'Zero-Edge Pool & Sunken Spa',
    subtitle: '2,400 SQ FT SILVER TRAVERTINE',
    description: 'Southwest-oriented saltwater infinity edge pool terminating toward the 14th championship fairway and private Boca Raton waterway peninsula.',
    image: './images/resort-terrace.webp',
    specs: ['Heated Saltwater Matrix', 'Sunken Baja Sun Shelves', 'Full Summer Kitchen'],
  },
];

interface HorizontalScrollGalleryProps {
  onOpenInquiry: () => void;
}

export const HorizontalScrollGallery: React.FC<HorizontalScrollGalleryProps> = React.memo(({ onOpenInquiry }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const scrollDistance = () => track.scrollWidth - window.innerWidth + 60;

      const tween = gsap.to(track, {
        x: () => -scrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          start: 'top top',
          end: () => `+=${scrollDistance()}`,
          invalidateOnRefresh: true,
        },
      });

      // Subtle parallax on image inner cards
      gsap.utils.toArray<HTMLElement>('.gallery-image-inner').forEach((img) => {
        gsap.to(img, {
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${track.scrollWidth}`,
            scrub: 1.5,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative w-full h-screen bg-[#070709] overflow-hidden select-none z-20 border-t border-b border-white/10"
    >
      {/* Top Section Header Bar */}
      <div className="absolute top-5 sm:top-8 left-4 sm:left-8 md:left-14 right-4 sm:right-8 md:right-14 z-30 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <span className="w-2 h-2 rounded-full bg-[#d4af37] animate-pulse" />
          <span className="font-['Syne'] text-[10px] sm:text-[11px] font-bold tracking-[0.22em] sm:tracking-[0.25em] text-[#d4af37] uppercase">
            Curated Spaces / Horizontal Walkthrough
          </span>
        </div>
        <div className="text-[10px] sm:text-[11px] font-['Plus_Jakarta_Sans'] text-white/50 tracking-widest uppercase hidden sm:block">
          Scroll Down to Glide Through Galleries →
        </div>
      </div>

      {/* Horizontal Pinned Track */}
      <div
        ref={trackRef}
        className="flex items-center h-full pl-4 sm:pl-8 md:pl-14 pr-16 sm:pr-24 gap-5 sm:gap-8 md:gap-12 will-change-transform pt-12 sm:pt-14"
      >
        {/* Intro Monograph Column */}
        <div className="w-[280px] sm:w-[360px] md:w-[420px] shrink-0 space-y-4 sm:space-y-6">
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.28em] text-white/50 block font-['Syne']">
            ARCHITECTURAL MONOGRAPH
          </span>
          <h2 className="font-cinzel font-bold text-2xl sm:text-4xl md:text-6xl text-white uppercase leading-[1.08] tracking-wide">
            Spatial Poetics & Light
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-white/75 font-['Plus_Jakarta_Sans'] leading-relaxed">
            Every room framed as a living cinematic gallery. Floor-to-ceiling acoustic glass walls capture Florida subtropical sunbeams and deepwater panoramas.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenInquiry}
              className="inline-flex items-center gap-2.5 sm:gap-3 px-5 sm:px-6 py-3 sm:py-3.5 bg-white text-black font-['Syne'] text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] transition-all duration-150 active:scale-[0.98] hover:bg-[#d4af37] cursor-pointer"
            >
              <span>Schedule VIP Showing</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Gallery Cards */}
        {CURATED_PANORAMAS.map((item, idx) => (
          <div
            key={item.id}
            className="group relative w-[86vw] sm:w-[60vw] md:w-[50vw] lg:w-[42vw] h-[68vh] sm:h-[72vh] shrink-0 flex flex-col justify-between p-5 sm:p-7 md:p-8 bg-gradient-to-b from-[#111216] to-[#0c0d10] border border-white/10 hover:border-white/30 transition-all duration-300 rounded-none shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
          >
            {/* Top Tag & Index */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 sm:pb-4">
              <span className="text-[10px] sm:text-[11px] font-['Syne'] font-bold uppercase tracking-[0.22em] text-[#d4af37]">
                {item.tag}
              </span>
              <span className="font-cinzel font-bold text-xl sm:text-2xl text-white/60">
                0{idx + 1}
              </span>
            </div>

            {/* Middle Image Container with overflow hidden for parallax */}
            <div className="relative flex-1 my-3 sm:my-5 overflow-hidden border border-white/10 bg-black">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="gallery-image-inner w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                style={{ filter: 'contrast(1.08) saturate(1.12) brightness(1.02)' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-2.5 sm:bottom-3 left-3 sm:left-4 text-[11px] sm:text-xs font-['Plus_Jakarta_Sans'] font-medium text-white/90">
                {item.subtitle}
              </div>
            </div>

            {/* Bottom Content & Specs */}
            <div className="space-y-2 sm:space-y-3 pt-1 sm:pt-2">
              <h3 className="font-cinzel font-bold text-lg sm:text-xl md:text-2xl text-white uppercase tracking-wide">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-white/70 font-['Plus_Jakarta_Sans'] line-clamp-2 leading-relaxed">
                {item.description}
              </p>
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-2 border-t border-white/10 text-[10px] sm:text-[11px] text-white/80 font-['Plus_Jakarta_Sans']">
                {item.specs.map((spec, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-2.5 py-1 bg-white/5 border border-white/10 text-white/85 text-[10px] uppercase tracking-wider font-medium"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

export default HorizontalScrollGallery;
