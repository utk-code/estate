import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROPERTY_SPECS } from '../data/chapters';
import { LiquidGradientCanvas } from './LiquidGradientCanvas';
import { 
  ArrowUpRight, 
  Layers, 
  ShieldCheck, 
  Check, 
  MapPin, 
  Sun,
  Award,
  Sparkles,
  Sliders,
  Maximize2
} from 'lucide-react';

interface SpecsSectionProps {
  onOpenInquiry: () => void;
}

// Curated Materiality Palette with Authentic High-Fidelity WebP Textures
const MATERIALS = [
  {
    name: 'Honed Silver Travertine',
    origin: 'Tivoli, Italy',
    spec: 'Slip-resistant natural stone slabs lining the entire 2,400 sq ft zero-edge terrace & pool coping.',
    image: './images/travertine-swatch.webp',
    colorHex: '#b5aca2',
  },
  {
    name: 'Book-Matched Calacatta',
    origin: 'Carrara, Italy',
    spec: 'Select 3cm continuous marble slabs featuring dramatic taupe & charcoal veining across the chef island.',
    image: './images/calacatta-swatch.webp',
    colorHex: '#d9d4cc',
  },
  {
    name: 'Smoked French White Oak',
    origin: 'Vosges, France',
    spec: 'Wire-brushed custom millwork panels finished with ultra-matte architectural non-reflective sealant.',
    image: './images/french-oak-swatch.webp',
    colorHex: '#8c7662',
  },
  {
    name: 'Brushed Architectural Bronze',
    origin: 'Munich, Germany',
    spec: 'Custom extruded bronze door portals and hardware featuring bespoke hand-rubbed patination.',
    image: './images/bronze-swatch.webp',
    colorHex: '#a38054',
  },
];

// Architectural Wings Matrix
const ARCHITECTURAL_WINGS = [
  {
    code: 'WING-01',
    name: 'The Primary Sanctuary Suite',
    level: 'Upper West Level',
    area: '1,850 SQ FT',
    description: 'Private cantilevered terrace, dual boutique dressing salons, and spa bath with zero-threshold rain room.',
    specs: ['Panoramic Sunset View', 'Freestanding Soaking Vessel', 'Private Morning Bar'],
  },
  {
    code: 'WING-02',
    name: 'The Great Reception Salon',
    level: 'Main Ground Level',
    area: '2,600 SQ FT',
    description: '11.5-foot finished ceilings, 12-foot linear clean vapor hearth, and pocketing glass walls connecting to the pool.',
    specs: ['Illuminated Honey Onyx', 'Concealed Sonance Matrix', 'Zero-Threshold Transitions'],
  },
  {
    code: 'WING-03',
    name: 'The Culinary Atelier & Cellar',
    level: 'Main East Level',
    area: '1,100 SQ FT',
    description: 'Curved Calacatta waterfall island, Miele MasterCool appliance suite, and 148-bottle climate-regulated wine vault.',
    specs: ['Catering Prep Scullery', 'Induction Cooking Matrix', 'Smoked Oak Millwork'],
  },
  {
    code: 'WING-04',
    name: 'Four-Bay Climate Gallery',
    level: 'Arrival Court Level',
    area: '1,250 SQ FT',
    description: 'Fully insulated and air-conditioned automobile gallery with epoxy terrazzo floors and dual EV superchargers.',
    specs: ['4-Vehicle Capacity', 'Custom Architectural Lighting', 'Integrated Workshop'],
  },
];

export const SpecsSection: React.FC<SpecsSectionProps> = React.memo(({ onOpenInquiry }) => {
  const [activeMaterial, setActiveMaterial] = useState(0);
  const [activeWing, setActiveWing] = useState(0);

  return (
    <div className="relative z-20 bg-[#08090a] text-white selection:bg-[#d4af37] selection:text-black">
      {/* SECTION 1: Architectural Manifesto & Key Metrics Bento Grid */}
      <section className="px-4 sm:px-8 md:px-14 py-20 sm:py-28 md:py-36 max-w-7xl mx-auto space-y-14 sm:space-y-20">
        {/* Header Block with Extreme Typographic Contrast */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 sm:gap-10 border-b border-white/10 pb-10 sm:pb-14">
          <div className="space-y-4 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#d4af37]" />
              <span className="font-['Syne'] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.28em] text-[#d4af37]">
                Architectural Monograph & Dossier
              </span>
            </div>
            <h2 className="font-cinzel font-bold text-3xl sm:text-6xl md:text-7xl lg:text-8xl text-white uppercase leading-[1.02] sm:leading-[0.98] tracking-tight">
              Monolithic Grace & Quiet Luxury
            </h2>
          </div>
          <div className="max-w-md space-y-4">
            <p className="font-['Plus_Jakarta_Sans'] text-sm sm:text-base text-white/80 font-normal leading-relaxed">
              Constructed with poured post-tension concrete and Category 5 thermal impact glass. Every elevation was sculpted to capture southwest Florida sunsets over championship fairways.
            </p>
            <div className="flex items-center gap-3 text-xs font-semibold text-[#d4af37]">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>The Sanctuary Enclave · Boca Raton, Florida</span>
            </div>
          </div>
        </div>

        {/* Bento Grid Specifications */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          {/* Bento Cell 1: Valuation Card (5 cols) */}
          <div className="md:col-span-5 bg-gradient-to-b from-[#121317] to-[#0c0d10] border border-white/15 p-6 sm:p-8 md:p-10 flex flex-col justify-between space-y-6 sm:space-y-8 hover:border-white/30 transition-all duration-300">
            <div className="space-y-3 sm:space-y-4">
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.25em] text-[#d4af37] block font-['Syne']">
                Confidential Offering
              </span>
              <div className="flex items-baseline gap-2">
                <span className="font-['Cinzel'] text-3xl sm:text-5xl md:text-6xl text-white font-bold tracking-tight">
                  $14,850,000
                </span>
              </div>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed font-['Plus_Jakarta_Sans']">
                Offered fully bespoke with customized Italian furnishings, four-bay climate gallery, and deeded deepwater peninsula frontage.
              </p>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-2">
              <div className="text-xs font-semibold text-white/90 uppercase tracking-wider font-['Syne']">
                Security & Credentialing
              </div>
              <p className="text-xs text-white/60 font-['Plus_Jakarta_Sans']">
                24/7 Armed Guard-Gated Patrol · Private Deepwater Access · Zero Public Thoroughfare
              </p>
            </div>
          </div>

          {/* Bento Cell 2: Primary Numbers Matrix (7 cols) - Cleanly Aligned 2x2 Grid */}
          <div className="md:col-span-7 bg-gradient-to-b from-[#121317] to-[#0c0d10] border border-white/15 p-6 sm:p-8 md:p-10 grid grid-cols-2 gap-x-5 sm:gap-x-8 gap-y-8 sm:gap-y-10 hover:border-white/30 transition-all duration-300">
            {/* Metric 1 */}
            <div className="flex flex-col justify-between space-y-2 sm:space-y-3 pb-3 sm:pb-4 border-b border-white/10">
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#d4af37] font-bold block font-['Syne']">
                Living Volume
              </span>
              <div className="flex items-baseline gap-1.5 sm:gap-2">
                <span className="font-['Cinzel'] text-3xl sm:text-4xl md:text-5xl text-white font-bold tabular-nums tracking-tight">
                  8,450
                </span>
                <span className="text-[10px] sm:text-xs uppercase tracking-wider text-white/50 font-['Syne']">SQ FT</span>
              </div>
              <span className="text-[11px] sm:text-xs text-white/70 font-normal font-['Plus_Jakarta_Sans'] block">
                Under-Roof Architectural Footprint
              </span>
            </div>

            {/* Metric 2 */}
            <div className="flex flex-col justify-between space-y-2 sm:space-y-3 pb-3 sm:pb-4 border-b border-white/10">
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#d4af37] font-bold block font-['Syne']">
                Accommodations
              </span>
              <div className="flex items-baseline gap-1.5 sm:gap-2">
                <span className="font-['Cinzel'] text-3xl sm:text-4xl md:text-5xl text-white font-bold tabular-nums tracking-tight">
                  05
                </span>
                <span className="text-[10px] sm:text-xs uppercase tracking-wider text-white/50 font-['Syne']">SUITES</span>
              </div>
              <span className="text-[11px] sm:text-xs text-white/70 font-normal font-['Plus_Jakarta_Sans'] block">
                All En-Suite Luxury Bedrooms
              </span>
            </div>

            {/* Metric 3 */}
            <div className="flex flex-col justify-between space-y-2 sm:space-y-3 pt-2">
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#d4af37] font-bold block font-['Syne']">
                Baths & Powder
              </span>
              <div className="flex items-baseline gap-1.5 sm:gap-2">
                <span className="font-['Cinzel'] text-3xl sm:text-4xl md:text-5xl text-white font-bold tabular-nums tracking-tight">
                  6.5
                </span>
                <span className="text-[10px] sm:text-xs uppercase tracking-wider text-white/50 font-['Syne']">BATHS</span>
              </div>
              <span className="text-[11px] sm:text-xs text-white/70 font-normal font-['Plus_Jakarta_Sans'] block">
                Honed Stone Spa Suites
              </span>
            </div>

            {/* Metric 4 */}
            <div className="flex flex-col justify-between space-y-2 sm:space-y-3 pt-2">
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#d4af37] font-bold block font-['Syne']">
                Peninsula Site
              </span>
              <div className="flex items-baseline gap-1.5 sm:gap-2">
                <span className="font-['Cinzel'] text-3xl sm:text-4xl md:text-5xl text-white font-bold tabular-nums tracking-tight">
                  0.85
                </span>
                <span className="text-[10px] sm:text-xs uppercase tracking-wider text-white/50 font-['Syne']">ACRES</span>
              </div>
              <span className="text-[11px] sm:text-xs text-white/70 font-normal font-['Plus_Jakarta_Sans'] block">
                Lake & Championship Fairway
              </span>
            </div>
          </div>

          {/* Bento Cell 3: Structural & Smart Engineering (6 cols) */}
          <div className="md:col-span-6 bg-gradient-to-b from-[#111216] to-[#0a0b0d] border border-white/10 p-6 sm:p-8 space-y-5 sm:space-y-6 hover:border-white/25 transition-all duration-300">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-[#d4af37] shrink-0">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <h3 className="font-cinzel font-bold text-xl sm:text-2xl text-white tracking-wide uppercase">
                Structural & Automation Engineering
              </h3>
            </div>
            <ul className="space-y-3.5 text-xs sm:text-[13px] text-white/80 font-['Plus_Jakarta_Sans']">
              <li className="flex items-start gap-3">
                <Check className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                <span>Poured monolithic post-tension foundation with Miami-Dade Category 5 impact glazing envelope.</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                <span>Crestron centralized smart ecosystem orchestrating Lutron architectural lighting and shades.</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                <span>Multi-zone HEPA filtration with commercial humidity-regulation closed-loop chillers.</span>
              </li>
            </ul>
          </div>

          {/* Bento Cell 4: Outdoor Leisure (6 cols) */}
          <div className="md:col-span-6 bg-gradient-to-b from-[#111216] to-[#0a0b0d] border border-white/10 p-6 sm:p-8 space-y-5 sm:space-y-6 hover:border-white/25 transition-all duration-300">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-[#d4af37] shrink-0">
                <Sun className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <h3 className="font-cinzel font-bold text-xl sm:text-2xl text-white tracking-wide uppercase">
                Resort Living & Orientation
              </h3>
            </div>
            <ul className="space-y-3.5 text-xs sm:text-[13px] text-white/80 font-['Plus_Jakarta_Sans']">
              <li className="flex items-start gap-3">
                <Check className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                <span>Southwest sunset axis overlooking championship fairway and private water canal frontage.</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                <span>Zero-edge heated saltwater swimming pool with integrated gas spa and sunken baja sunbeds.</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                <span>Full outdoor summer kitchen equipped with Alfresco 42" grill, ice machine, and Sonance matrix.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Hairline subtle divider */}
      <div className="w-full h-[1px] bg-white/10" />

      {/* SECTION 2: Materiality & European Quarry Sourcing Palette */}
      <section className="px-4 sm:px-8 md:px-14 py-20 sm:py-28 md:py-36 max-w-7xl mx-auto space-y-12 sm:space-y-16">
        <div className="max-w-2xl space-y-3">
          <span className="font-['Syne'] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.28em] text-[#d4af37] block">
            Authentic Sourcing
          </span>
          <h2 className="font-cinzel font-bold text-3xl sm:text-5xl md:text-7xl text-white uppercase leading-tight tracking-tight">
            Material Sourcing & Tactility
          </h2>
          <p className="text-white/75 text-xs sm:text-sm md:text-base font-['Plus_Jakarta_Sans'] leading-relaxed pt-2">
            Directly quarried and milled in Europe. Zero composite imitations—each surface celebrates authentic mineral grain, tactile warmth, and timeless permanence.
          </p>
        </div>

        {/* Materials Swatch Bento Grid with Photography */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {MATERIALS.map((mat, idx) => (
            <div
              key={idx}
              onClick={() => setActiveMaterial(idx)}
              className={`group overflow-hidden border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                activeMaterial === idx
                  ? 'border-white/70 bg-[#15161b] shadow-2xl'
                  : 'border-white/10 bg-[#0e0f12] hover:border-white/30'
              }`}
            >
              {/* Image Preview */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                <img
                  src={mat.image}
                  alt={mat.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ filter: 'contrast(1.08) saturate(1.15) brightness(1.02)' }}
                />
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2.5 py-1 text-[10px] font-['Syne'] font-bold text-[#d4af37] uppercase tracking-wider">
                  {mat.origin}
                </div>
              </div>

              {/* Text Meta */}
              <div className="p-5 sm:p-6 space-y-2 sm:space-y-3">
                <h4 className="font-cinzel font-bold text-xl sm:text-2xl text-white uppercase leading-snug">
                  {mat.name}
                </h4>
                <p className="text-xs text-white/75 font-['Plus_Jakarta_Sans'] leading-relaxed">
                  {mat.spec}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hairline subtle divider */}
      <div className="w-full h-[1px] bg-white/10" />

      {/* SECTION 3: Spatial Floor Program & Wings Breakdown */}
      <section className="px-4 sm:px-8 md:px-14 py-20 sm:py-28 md:py-36 max-w-7xl mx-auto space-y-10 sm:space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 border-b border-white/10 pb-6 sm:pb-8">
          <div className="space-y-2">
            <span className="font-['Syne'] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.28em] text-[#d4af37] block">
              Spatial Program
            </span>
            <h2 className="font-cinzel font-bold text-3xl sm:text-5xl md:text-7xl text-white uppercase tracking-tight">
              The Four Residential Wings
            </h2>
          </div>
          <div className="text-[10px] sm:text-xs font-['Syne'] text-white/60 uppercase tracking-widest font-bold">
            8,450 SQ FT ENCLOSED · CAD SCHEMATICS AVAILABLE
          </div>
        </div>

        {/* Spatial Wings Interactive Rows */}
        <div className="divide-y divide-white/10 border-b border-white/10">
          {ARCHITECTURAL_WINGS.map((wing, idx) => (
            <div
              key={wing.code}
              onClick={() => setActiveWing(idx)}
              className={`py-6 sm:py-8 px-3 sm:px-6 transition-all duration-150 cursor-pointer flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6 ${
                activeWing === idx
                  ? 'bg-white/[0.05]'
                  : 'hover:bg-white/[0.02]'
              }`}
            >
              <div className="flex items-start sm:items-center gap-4 sm:gap-6">
                <span className="text-[11px] sm:text-xs font-mono tracking-widest text-[#d4af37] w-16 sm:w-20 shrink-0 font-bold">
                  {wing.code}
                </span>
                <div>
                  <h3 className="font-cinzel font-bold text-xl sm:text-2xl md:text-3xl text-white uppercase">
                    {wing.name}
                  </h3>
                  <span className="text-xs text-white/60 font-['Plus_Jakarta_Sans'] block mt-1">
                    {wing.level} · {wing.description}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:gap-6 lg:justify-end pl-20 sm:pl-0">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  {wing.specs.map((sp, i) => (
                    <span
                      key={i}
                      className="px-2.5 sm:px-3 py-1 bg-white/5 border border-white/10 text-[10px] sm:text-[11px] text-white/85 font-medium"
                    >
                      {sp}
                    </span>
                  ))}
                </div>
                <div className="font-cinzel font-bold text-xl sm:text-2xl text-[#d4af37] shrink-0">
                  {wing.area}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hairline subtle divider */}
      <div className="w-full h-[1px] bg-white/10" />

      {/* SECTION 4: Private Acquisition & Concierge CTA Section with Moving Liquid Gradient Canvas Loop */}
      <section className="relative px-4 sm:px-8 md:px-14 py-24 sm:py-36 md:py-48 overflow-hidden border-t border-white/10">
        {/* Moving White Gradient Liquid Loop Background */}
        <LiquidGradientCanvas />

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8 sm:space-y-10">
          <div className="space-y-4">
            <span className="font-['Syne'] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.3em] text-[#d4af37] block">
              Private Acquisition
            </span>
            <h2 className="font-cinzel font-bold text-3xl sm:text-5xl md:text-7xl lg:text-8xl text-white uppercase leading-[1.02] sm:leading-[0.96] tracking-tight max-w-4xl mx-auto drop-shadow-sm">
              Experience The Sanctuary In Person
            </h2>
            <p className="font-['Plus_Jakarta_Sans'] text-sm sm:text-base md:text-lg text-white/85 font-normal max-w-xl mx-auto leading-relaxed pt-2">
              Confidential on-site showings and complete architectural prospectus are furnished exclusively to vetted principals and licensed representation.
            </p>
          </div>

          <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">
            <button
              onClick={onOpenInquiry}
              className="w-full sm:w-auto min-h-[48px] px-8 sm:px-10 py-3.5 sm:py-4.5 bg-white text-black font-['Syne'] text-xs font-bold uppercase tracking-[0.2em] transition-all duration-150 active:scale-[0.98] hover:bg-[#d4af37] shadow-[0_4px_35px_rgba(255,255,255,0.25)] cursor-pointer"
            >
              Request Private Walkthrough
            </button>
            <a
              href="tel:+15615550198"
              className="w-full sm:w-auto min-h-[48px] px-8 sm:px-10 py-3.5 sm:py-4.5 bg-black/40 backdrop-blur-md border border-white/30 hover:border-white/70 text-white font-['Syne'] text-xs font-bold uppercase tracking-[0.2em] transition-all duration-150 active:scale-[0.98] cursor-pointer flex items-center justify-center"
            >
              Direct Representation: (561) 555-0198
            </a>
          </div>

          {/* Quiet Luxury Footer Line */}
          <div className="pt-16 sm:pt-24 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4 font-['Plus_Jakarta_Sans'] text-center sm:text-left">
            <div>© 2026 The Sanctuary Estate · Boca Raton, Florida</div>
            <div className="flex flex-wrap justify-center sm:justify-end items-center gap-4 sm:gap-6">
              <span>Confidential Prospectus</span>
              <span>Architectural Dossier</span>
              <span>Private Offering Terms</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
});

export default SpecsSection;
