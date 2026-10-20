import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, 
  SunMedium, 
  Trees, 
  Sparkles, 
  Star, 
  ChevronDown, 
  ArrowRight, 
  Check, 
  ShieldCheck, 
  ExternalLink 
} from 'lucide-react';

interface EditorialBrandExperienceProps {
  onOpenInquiry: () => void;
}

export const EditorialBrandExperience: React.FC<EditorialBrandExperienceProps> = ({ onOpenInquiry }) => {
  const [selectedSpec, setSelectedSpec] = useState<'12400' | 'grounds' | 'pool'>('12400');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const faqItems = [
    {
      q: 'WHAT STRUCTURAL CODE AND WIND LOAD STANDARDS WERE USED?',
      a: 'The residence is engineered with cast-in-place post-tensioned concrete slabs and continuous reinforced structural pilings down to bedrock. Rated to withstand 185 MPH Category 5 sustained coastal hurricane wind loads with 10-ft laminated acoustic impact glazing.',
    },
    {
      q: 'CAN INTERIOR MILLWORK AND AUTOMATED SCENES BE CUSTOMIZED PRIOR TO DEED TRANSFER?',
      a: 'Yes. The primary residence is delivered turnkey with custom white-oiled French oak joinery, but buyers retain the option to collaborate with the commissioning architectural studio to customize bespoke stone slabs, private art gallery rigging, and Lutron HomeWorks illumination scenes.',
    },
    {
      q: 'WHAT ARE THE PRIVATE AVIATION AND SECURITY LOGISTICS?',
      a: 'Boca Raton Executive Airport (BCT) is situated 11 minutes away, accommodating global private aviation up to Gulfstream G700 and Bombardier Global 7500. The property features biometric perimeter gates, subterranean vehicle turntable, and fully isolated guest/security quarters.',
    },
    {
      q: 'HOW IS A PRIVATE VIEWING OR DEED CONVEYANCE ARRANGED?',
      a: 'All private viewings require accredited proof of funds and are conducted under mutual non-disclosure agreements. Deed conveyance is handled via Chicago Title Commercial Escrow with direct broker representation.',
    },
  ];

  return (
    <div className="w-full bg-[#f8fafc] text-[#0f172a] select-text">
      {/* ──────────────────────────────────────────────────────────── */}
      {/* 1. 4-COLUMN VALUE PROPOSITION BAR */}
      {/* ──────────────────────────────────────────────────────────── */}
      <section id="estate-pillars" className="w-full bg-white border-y border-[#e2e8f0] py-14 px-6 sm:px-10 lg:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          <div className="flex flex-col items-center text-center space-y-3 group">
            <div className="w-12 h-12 rounded-full bg-[#f1f5f9] border border-[#cbd5e1] flex items-center justify-center text-[#0f172a] group-hover:bg-[#0f172a] group-hover:text-white transition-all duration-300">
              <Building2 className="w-5 h-5" />
            </div>
            <h3 className="font-cinzel text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-[#0f172a]">
              POURED CONCRETE
            </h3>
            <p className="text-xs text-[#475569] leading-relaxed font-sans max-w-xs">
              Continuous post-tensioned slabs engineered to Category 5 hurricane wind thresholds.
            </p>
          </div>

          <div className="flex flex-col items-center text-center space-y-3 group">
            <div className="w-12 h-12 rounded-full bg-[#f1f5f9] border border-[#cbd5e1] flex items-center justify-center text-[#0f172a] group-hover:bg-[#0f172a] group-hover:text-white transition-all duration-300">
              <SunMedium className="w-5 h-5" />
            </div>
            <h3 className="font-cinzel text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-[#0f172a]">
              NATURAL LIGHT HARVEST
            </h3>
            <p className="text-xs text-[#475569] leading-relaxed font-sans max-w-xs">
              10-foot motorized pivot glass portals with optical clarity and acoustic isolation.
            </p>
          </div>

          <div className="flex flex-col items-center text-center space-y-3 group">
            <div className="w-12 h-12 rounded-full bg-[#f1f5f9] border border-[#cbd5e1] flex items-center justify-center text-[#0f172a] group-hover:bg-[#0f172a] group-hover:text-white transition-all duration-300">
              <Trees className="w-5 h-5" />
            </div>
            <h3 className="font-cinzel text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-[#0f172a]">
              SUBTROPICAL GROUNDS
            </h3>
            <p className="text-xs text-[#475569] leading-relaxed font-sans max-w-xs">
              0.85 acres of sculptural tropical zoysia, frangipani palms, and private water terraces.
            </p>
          </div>

          <div className="flex flex-col items-center text-center space-y-3 group">
            <div className="w-12 h-12 rounded-full bg-[#f1f5f9] border border-[#cbd5e1] flex items-center justify-center text-[#0f172a] group-hover:bg-[#0f172a] group-hover:text-white transition-all duration-300">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-cinzel text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-[#0f172a]">
              SUSTAINABLY CRAFTED
            </h3>
            <p className="text-xs text-[#475569] leading-relaxed font-sans max-w-xs">
              Geothermal radiant cooling paired with integrated rooftop solar micro-grid array.
            </p>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────── */}
      {/* 2. FULL-WIDTH CINEMATIC PANORAMA BANNER (FIXED: Florida Pool Terrace, NO Fake Pill, NO Snow) */}
      {/* ──────────────────────────────────────────────────────────── */}
      <section className="relative w-full h-[55vh] sm:h-[65vh] overflow-hidden flex items-center justify-center">
        {/* Authentic Florida Pool Terrace image matching drone footage */}
        <img
          src="./images/florida-estate-pool.webp"
          alt="Florida Modern Estate Pool & Cantilevered Terrace"
          className="absolute inset-0 w-full h-full object-cover brightness-[0.78] contrast-[1.05]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/40" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white space-y-4">
          <h2 className="font-cinzel text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-[0.05em] leading-tight drop-shadow-md">
            DESIGNED TO DISAPPEAR INTO NATURE, AND ENDURE FOR CENTURIES.
          </h2>
          <p className="text-xs sm:text-sm md:text-base font-sans text-white/90 max-w-2xl mx-auto font-medium leading-relaxed">
            Every millimeter calculated to orchestrate morning light, ocean cross-breezes, and complete privacy across 0.85 acres of Boca Raton deepwater frontage.
          </p>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────── */}
      {/* 3. ESTATE BUY-BOX & SPECIFICATION SELECTOR */}
      {/* ──────────────────────────────────────────────────────────── */}
      <section id="estate-dossier" className="w-full py-20 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Dual Architectural Photographs (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative aspect-[4/5] rounded-xs overflow-hidden border border-[#cbd5e1] bg-white shadow-xs group">
              <img
                src="./images/florida-estate-facade.webp"
                alt="The Sanctuary Exterior Elevation & Water Terrace"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 text-[9px] font-sans font-semibold tracking-widest uppercase border border-[#e2e8f0] text-[#0f172a]">
                FIG. 01 — CANTILEVERED POOL TERRACE
              </div>
            </div>

            <div className="relative aspect-[4/5] rounded-xs overflow-hidden border border-[#cbd5e1] bg-white shadow-xs group">
              <img
                src="./images/great-room.webp"
                alt="The Sanctuary Gallery Pavilion"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 text-[9px] font-sans font-semibold tracking-widest uppercase border border-[#e2e8f0] text-[#0f172a]">
                FIG. 02 — 14-FT LIVING PAVILION
              </div>
            </div>
          </div>

          {/* Right: Architectural Dossier & Acquisition Box (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] font-sans font-bold tracking-[0.25em] text-[#64748b] uppercase">
                COASTAL RESIDENTIAL MONOGRAPH · LOT 04
              </span>
              <h2 className="font-cinzel text-3xl sm:text-4xl font-bold uppercase tracking-[0.03em] text-[#0f172a]">
                THE SANCTUARY RESIDENCE
              </h2>
              <div className="flex items-center gap-2 pt-1">
                <div className="flex items-center text-[#0f172a]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#0f172a] text-[#0f172a]" />
                  ))}
                </div>
                <span className="text-xs font-semibold text-[#475569] tracking-wider">
                  5.0 ARCHITECTURAL REVIEWS
                </span>
              </div>
            </div>

            <p className="text-sm text-[#475569] leading-relaxed font-sans">
              Commissioned as an uncompromising exploration of contemporary brutalism. 
              Featuring 6 master suites, 8 travertine baths, a 10-car subterranean gallery, 
              and a 75-foot cantilevered infinity lap pool overlooking native Florida flora.
            </p>

            {/* Specification Selection Tabs */}
            <div className="space-y-2 pt-2">
              <label className="text-[10px] font-semibold tracking-widest text-[#64748b] uppercase">
                SELECT MONOGRAPH CONFIGURATION:
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setSelectedSpec('12400')}
                  className={`py-2.5 px-3 border text-[11px] font-semibold tracking-wider uppercase transition-all cursor-pointer rounded-xs ${
                    selectedSpec === '12400'
                      ? 'border-[#0f172a] bg-[#0f172a] text-white shadow-xs'
                      : 'border-[#cbd5e1] bg-white text-[#475569] hover:border-[#0f172a]'
                  }`}
                >
                  12,400 SQ FT
                </button>
                <button
                  onClick={() => setSelectedSpec('grounds')}
                  className={`py-2.5 px-3 border text-[11px] font-semibold tracking-wider uppercase transition-all cursor-pointer rounded-xs ${
                    selectedSpec === 'grounds'
                      ? 'border-[#0f172a] bg-[#0f172a] text-white shadow-xs'
                      : 'border-[#cbd5e1] bg-white text-[#475569] hover:border-[#0f172a]'
                  }`}
                >
                  0.85 ACRES
                </button>
                <button
                  onClick={() => setSelectedSpec('pool')}
                  className={`py-2.5 px-3 border text-[11px] font-semibold tracking-wider uppercase transition-all cursor-pointer rounded-xs ${
                    selectedSpec === 'pool'
                      ? 'border-[#0f172a] bg-[#0f172a] text-white shadow-xs'
                      : 'border-[#cbd5e1] bg-white text-[#475569] hover:border-[#0f172a]'
                  }`}
                >
                  75-FT POOL
                </button>
              </div>
            </div>

            {/* Valuation & Acquisition Button */}
            <div className="pt-4 space-y-3">
              <div className="flex items-baseline justify-between border-b border-[#e2e8f0] pb-3">
                <span className="text-xs font-sans text-[#64748b] uppercase tracking-wider">OFFERED AT:</span>
                <span className="font-cinzel text-2xl font-bold text-[#0f172a] tracking-tight">$15,000,000 USD</span>
              </div>

              <button
                onClick={onOpenInquiry}
                className="w-full bg-[#0f172a] hover:bg-[#1e293b] active:scale-[0.99] text-white py-4 px-6 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] transition-all duration-200 cursor-pointer shadow-md rounded-xs flex items-center justify-center gap-3"
              >
                <span>REQUEST PRIVATE DOSSIER</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-6 pt-2 text-[10px] text-[#64748b] uppercase tracking-widest font-sans">
                <span className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#0f172a]" /> ACCREDITED BUYERS
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#0f172a]" /> NON-DISCLOSURE
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────── */}
      {/* 4. EXPLODED / ANATOMICAL BLUEPRINT SECTION */}
      {/* ──────────────────────────────────────────────────────────── */}
      <section id="estate-anatomy" className="w-full bg-white border-y border-[#e2e8f0] py-24 px-6 sm:px-10 lg:px-16">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-[10px] font-sans font-bold tracking-[0.25em] text-[#64748b] uppercase">
              STRUCTURAL DISSECTION & ANATOMY
            </span>
            <h2 className="font-cinzel text-2xl sm:text-4xl font-bold uppercase tracking-[0.03em] text-[#0f172a]">
              ORGANIC SPECIFICATIONS DESIGNED TO ENDURE FOR CENTURIES
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] font-sans">
              Engineered with physical materials extracted from earth, honed by master stonemasons, and framed in structural glass.
            </p>
          </div>

          {/* Exploded Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left 3 Callouts */}
            <div className="lg:col-span-3 space-y-8 text-left lg:text-right">
              <div className="space-y-1.5">
                <span className="text-[11px] font-sans font-bold text-[#0f172a] uppercase tracking-wider block">
                  POST-TENSIONED SLABS
                </span>
                <p className="text-xs text-[#475569] leading-relaxed">
                  24-inch cantilevered floor plates with zero interior structural columns.
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="text-[11px] font-sans font-bold text-[#0f172a] uppercase tracking-wider block">
                  HONED SILVER TRAVERTINE
                </span>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Tuscan stone slabs hand-selected for low thermal absorption under intense sun.
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="text-[11px] font-sans font-bold text-[#0f172a] uppercase tracking-wider block">
                  ACOUSTIC ISOLATION
                </span>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Concealed micro-perforated ceiling panels providing library-grade silence.
                </p>
              </div>
            </div>

            {/* Center Monograph Visual */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-md aspect-[3/4] rounded-xs overflow-hidden border border-[#cbd5e1] bg-[#f1f5f9] p-3 shadow-md">
                <img
                  src="./images/florida-estate-facade.webp"
                  alt="Anatomical Architecture Core"
                  className="w-full h-full object-cover rounded-xs"
                  loading="lazy"
                />
                <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-md px-3 py-1 border border-[#cbd5e1] text-[9px] font-sans font-bold tracking-widest uppercase text-[#0f172a]">
                  SECTION 03 // STRUCTURAL CORE
                </div>
              </div>
            </div>

            {/* Right 3 Callouts */}
            <div className="lg:col-span-3 space-y-8 text-left">
              <div className="space-y-1.5">
                <span className="text-[11px] font-sans font-bold text-[#0f172a] uppercase tracking-wider block">
                  10-FT PIVOT GLASS
                </span>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Low-iron laminated acoustic glazing engineered for unobstructed panoramic views.
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="text-[11px] font-sans font-bold text-[#0f172a] uppercase tracking-wider block">
                  MARINE BRONZE HARDWARE
                </span>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Custom patinated architectural hardware resistant to coastal salinity.
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="text-[11px] font-sans font-bold text-[#0f172a] uppercase tracking-wider block">
                  BIOMETRIC AUTOMATION
                </span>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Discrete sub-wall sensors with seamless Lutron HomeWorks illumination scenes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────── */}
      {/* 5. MACRO MATERIALITY TEXTURE GRID (FIXED: Real Travertine, Real Stucco, Real Bronze) */}
      {/* ──────────────────────────────────────────────────────────── */}
      <section id="estate-materiality" className="w-full py-24 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-2">
          <span className="text-[10px] font-sans font-bold tracking-[0.25em] text-[#64748b] uppercase">
            PHYSICAL ELEMENTS
          </span>
          <h2 className="font-cinzel text-2xl sm:text-4xl font-bold uppercase tracking-[0.03em] text-[#0f172a]">
            HOW THE RESIDENCE BREATHES — NATURALLY
          </h2>
          <p className="text-xs sm:text-sm text-[#475569] font-sans">
            Three core architectural materials that maintain tactile thermal comfort throughout the coastal seasons.
          </p>
        </div>

        {/* 3 Real Texture Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Real Travertine Stone */}
          <div className="group relative rounded-2xl overflow-hidden border border-[#cbd5e1] bg-white shadow-xs hover:shadow-lg transition-all duration-300">
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src="./images/real-travertine.webp"
                alt="Honed Silver Travertine Stone Texture"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5">
                <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#cbd5e1] font-semibold">
                  ELEMENT 01
                </span>
                <h3 className="font-cinzel text-lg font-bold tracking-wide uppercase">
                  HONED TRAVERTINE
                </h3>
                <p className="text-xs text-white/80 line-clamp-2">
                  Porous unpolished limestone maintaining cool barefoot temperatures under midday Florida sun.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2: Real White Mineral Stucco */}
          <div className="group relative rounded-2xl overflow-hidden border border-[#cbd5e1] bg-white shadow-xs hover:shadow-lg transition-all duration-300">
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src="./images/real-stucco.webp"
                alt="Hand-Troweled White Mineral Stucco"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5">
                <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#cbd5e1] font-semibold">
                  ELEMENT 02
                </span>
                <h3 className="font-cinzel text-lg font-bold tracking-wide uppercase">
                  CURVED MINERAL STUCCO
                </h3>
                <p className="text-xs text-white/80 line-clamp-2">
                  Seamless hand-troweled lime plaster that creates soft shadow diffusion across exterior facade curves.
                </p>
              </div>
            </div>
          </div>

          {/* Card 3: Real Architectural Bronze */}
          <div className="group relative rounded-2xl overflow-hidden border border-[#cbd5e1] bg-white shadow-xs hover:shadow-lg transition-all duration-300">
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src="./images/real-bronze.webp"
                alt="Architectural Patinated Bronze Metal"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5">
                <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#cbd5e1] font-semibold">
                  ELEMENT 03
                </span>
                <h3 className="font-cinzel text-lg font-bold tracking-wide uppercase">
                  PATINATED BRONZE
                </h3>
                <p className="text-xs text-white/80 line-clamp-2">
                  Marine-alloy architectural bronze hardware that develops an organic protective patina against ocean salinity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────── */}
      {/* 6. CRITICAL ACCLAIM & REVIEWS */}
      {/* ──────────────────────────────────────────────────────────── */}
      <section className="w-full bg-white border-y border-[#e2e8f0] py-24 px-6 sm:px-10 lg:px-16">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-2">
            <span className="text-[10px] font-sans font-bold tracking-[0.25em] text-[#64748b] uppercase">
              CRITICAL MONOGRAPHS & PRESS
            </span>
            <h2 className="font-cinzel text-2xl sm:text-4xl font-bold uppercase tracking-[0.03em] text-[#0f172a]">
              WHAT THE DIALOGUE CELEBRATES
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#f1f5f9] border border-[#cbd5e1] rounded-2xl p-8 space-y-4 shadow-xs flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center text-[#0f172a]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#0f172a] text-[#0f172a]" />
                  ))}
                </div>
                <h4 className="font-cinzel text-base font-bold uppercase tracking-wider text-[#0f172a]">
                  MASTERCLASS IN BRUTALISM
                </h4>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed font-sans">
                  "The cantilevered overhangs redefine tropical modernism. Poured concrete is handled with the delicate refinement usually reserved for classical marble sculpture."
                </p>
              </div>

              <div className="pt-4 border-t border-[#cbd5e1] flex items-center justify-between text-xs font-semibold text-[#0f172a]">
                <span>ARCHITECTURAL DIGEST</span>
                <span className="text-[10px] font-sans text-[#64748b]">EDITORIAL SELECTION</span>
              </div>
            </div>

            <div className="bg-[#f1f5f9] border border-[#cbd5e1] rounded-2xl p-8 space-y-4 shadow-xs flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center text-[#0f172a]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#0f172a] text-[#0f172a]" />
                  ))}
                </div>
                <h4 className="font-cinzel text-base font-bold uppercase tracking-wider text-[#0f172a]">
                  UNPRECEDENTED LIGHT HARVEST
                </h4>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed font-sans">
                  "Light behaves differently inside this residence. The spatial sequence from the monolithic entry portal out to the sunken pool terrace is completely cinematic."
                </p>
              </div>

              <div className="pt-4 border-t border-[#cbd5e1] flex items-center justify-between text-xs font-semibold text-[#0f172a]">
                <span>DWELL MONOGRAPH</span>
                <span className="text-[10px] font-sans text-[#64748b]">ARCHITECTURAL ESSAY</span>
              </div>
            </div>

            <div className="bg-[#f1f5f9] border border-[#cbd5e1] rounded-2xl p-8 space-y-4 shadow-xs flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center text-[#0f172a]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#0f172a] text-[#0f172a]" />
                  ))}
                </div>
                <h4 className="font-cinzel text-base font-bold uppercase tracking-wider text-[#0f172a]">
                  LIBRARY-GRADE SILENCE
                </h4>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed font-sans">
                  "Step inside, and coastal acoustic noise immediately evaporates into pure silence. One of the rarest structural engineering achievements in South Florida."
                </p>
              </div>

              <div className="pt-4 border-t border-[#cbd5e1] flex items-center justify-between text-xs font-semibold text-[#0f172a]">
                <span>ROBB REPORT PRIVATE</span>
                <span className="text-[10px] font-sans text-[#64748b]">ESTATE CRITIC</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────── */}
      {/* 7. ACQUISITION FAQ ACCORDION */}
      {/* ──────────────────────────────────────────────────────────── */}
      <section id="estate-faq" className="w-full py-24 px-6 sm:px-10 lg:px-16 max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-2">
          <span className="text-[10px] font-sans font-bold tracking-[0.25em] text-[#64748b] uppercase">
            COMMISSION INQUIRIES
          </span>
          <h2 className="font-cinzel text-2xl sm:text-4xl font-bold uppercase tracking-[0.03em] text-[#0f172a]">
            YOU MIGHT STILL BE WONDERING...
          </h2>
        </div>

        <div className="border-t border-[#cbd5e1]">
          {faqItems.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="border-b border-[#cbd5e1]">
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full py-5 sm:py-6 flex items-center justify-between text-left group cursor-pointer"
                >
                  <span className="font-cinzel text-xs sm:text-sm font-bold tracking-wider text-[#0f172a] group-hover:text-[#64748b] transition-colors pr-4">
                    {item.q}
                  </span>
                  <span className="w-6 h-6 rounded-full border border-[#cbd5e1] flex items-center justify-center shrink-0 text-[#0f172a] group-hover:border-[#0f172a] transition-all">
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-xs sm:text-sm text-[#475569] leading-relaxed font-sans pr-8">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────── */}
      {/* 8. FINAL VIP CONCIERGE BANNER (FIXED: Florida Architectural Facade Background) */}
      {/* ──────────────────────────────────────────────────────────── */}
      <section className="relative w-full py-28 px-6 overflow-hidden flex items-center justify-center">
        {/* Real modern Florida estate architecture with pool & palms */}
        <img
          src="./images/florida-estate-facade.webp"
          alt="Estate Grounds"
          className="absolute inset-0 w-full h-full object-cover brightness-[0.72] contrast-[1.08]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[#0f172a]/35" />

        {/* Framed White Card */}
        <div className="relative z-10 max-w-2xl w-full bg-white/95 backdrop-blur-md rounded-2xl p-8 sm:p-12 text-center space-y-6 shadow-2xl border border-white/50">
          <span className="text-[10px] font-sans font-bold tracking-[0.25em] text-[#64748b] uppercase block">
            PRIVATE COMMISSIONS & SHOWINGS
          </span>
          <h2 className="font-cinzel text-2xl sm:text-4xl font-bold uppercase tracking-[0.03em] text-[#0f172a] leading-tight">
            ACQUIRE THE SANCTUARY — COMMENCE YOUR ARCHITECTURAL MONOGRAPH
          </h2>
          <p className="text-xs sm:text-sm text-[#475569] font-sans max-w-lg mx-auto">
            A discreet consultation and private property walkthrough arranged with the commissioning architect and legal representative.
          </p>

          <button
            onClick={onOpenInquiry}
            className="w-full sm:w-auto bg-[#0f172a] hover:bg-[#1e293b] active:scale-[0.99] text-white px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] transition-all cursor-pointer shadow-md rounded-xs inline-flex items-center justify-center gap-3"
          >
            <span>SCHEDULE PRIVATE VIEWING</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────── */}
      {/* 9. OVERHAULED ARCHITECTURAL MONOGRAPH FOOTER (FIXED: Proper 4-Col Layout) */}
      {/* ──────────────────────────────────────────────────────────── */}
      <footer className="w-full bg-[#f1f5f9] border-t border-[#cbd5e1] pt-16 pb-12 px-6 sm:px-10 lg:px-16 text-[#64748b]">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Main 4-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Col 1: Brand & Monograph Credits (4 cols) */}
            <div className="lg:col-span-4 space-y-4">
              <span className="font-cinzel text-lg sm:text-xl font-bold tracking-[0.25em] text-[#0f172a] uppercase block">
                THE SANCTUARY
              </span>
              <p className="text-xs font-sans text-[#475569] leading-relaxed max-w-sm">
                An ultra-luxury residential commission exploring structural brutalism, post-tensioned concrete, and tropical minimalism.
              </p>
              <div className="pt-2 text-xs font-sans text-[#475569] space-y-1.5 tracking-wide">
                <p><span className="font-semibold text-[#0f172a]">LOCATION:</span> BOCA RATON, FLORIDA 33432</p>
                <p><span className="font-semibold text-[#0f172a]">BROKERAGE:</span> PRIVATE CLIENT RESIDENTIAL PARTNERS</p>
                <p><span className="font-semibold text-[#0f172a]">ESCROW:</span> CHICAGO TITLE COMMERCIAL GROUP</p>
              </div>
            </div>

            {/* Col 2: Spatial Index (3 cols) */}
            <div className="lg:col-span-3 space-y-3">
              <span className="text-[11px] font-sans font-bold uppercase tracking-[0.2em] text-[#0f172a] block border-b border-[#cbd5e1] pb-2">
                SPATIAL MONOGRAPH
              </span>
              <ul className="space-y-2 text-xs font-sans text-[#475569]">
                <li><a href="#canvas-scroller-container" className="hover:text-[#0f172a] transition-colors">01 / The Residence Drone Flyover</a></li>
                <li><a href="#estate-pillars" className="hover:text-[#0f172a] transition-colors">02 / Structural Pillars & Engineering</a></li>
                <li><a href="#estate-dossier" className="hover:text-[#0f172a] transition-colors">03 / Architectural Dossier (12,400 Sq Ft)</a></li>
                <li><a href="#estate-anatomy" className="hover:text-[#0f172a] transition-colors">04 / Anatomical Dissection & Slabs</a></li>
                <li><a href="#estate-materiality" className="hover:text-[#0f172a] transition-colors">05 / Materiality (Travertine & Bronze)</a></li>
              </ul>
            </div>

            {/* Col 3: Technical Specifications (3 cols) */}
            <div className="lg:col-span-3 space-y-3">
              <span className="text-[11px] font-sans font-bold uppercase tracking-[0.2em] text-[#0f172a] block border-b border-[#cbd5e1] pb-2">
                TECHNICAL DATA
              </span>
              <div className="space-y-2 text-xs font-sans text-[#475569]">
                <p className="flex justify-between"><span>LIVING AREA:</span> <span className="font-semibold text-[#0f172a]">12,400 SQ FT</span></p>
                <p className="flex justify-between"><span>PRIVATE GROUNDS:</span> <span className="font-semibold text-[#0f172a]">0.85 ACRES</span></p>
                <p className="flex justify-between"><span>WATERFRONT FRONTAGE:</span> <span className="font-semibold text-[#0f172a]">180 LINEAR FT</span></p>
                <p className="flex justify-between"><span>WIND THRESHOLD:</span> <span className="font-semibold text-[#0f172a]">185 MPH (CAT 5)</span></p>
                <p className="flex justify-between"><span>AIRPORT PROXIMITY:</span> <span className="font-semibold text-[#0f172a]">11 MIN (BCT)</span></p>
              </div>
            </div>

            {/* Col 4: Private Showing Action (2 cols) */}
            <div className="lg:col-span-2 space-y-3">
              <span className="text-[11px] font-sans font-bold uppercase tracking-[0.2em] text-[#0f172a] block border-b border-[#cbd5e1] pb-2">
                ACQUISITIONS
              </span>
              <p className="text-xs text-[#475569] leading-relaxed">
                Private showings arranged exclusively under mutual non-disclosure.
              </p>
              <button
                onClick={onOpenInquiry}
                className="w-full bg-[#0f172a] hover:bg-[#1e293b] text-white py-2.5 px-3 text-[10px] font-bold uppercase tracking-[0.16em] transition-all rounded-xs cursor-pointer shadow-xs"
              >
                REQUEST VIEWING
              </button>
            </div>
          </div>

          {/* Bottom Hairline Bar */}
          <div className="pt-8 border-t border-[#cbd5e1] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-[#64748b]">
            <p className="font-medium tracking-wide">© 2026 THE SANCTUARY MONOGRAPH. ALL RIGHTS RESERVED.</p>
            <div className="flex items-center gap-6 text-[#64748b] text-[11px] font-semibold tracking-wider">
              <span>CONFIDENTIAL MEMORANDUM</span>
              <span>•</span>
              <span>EQUAL HOUSING OPPORTUNITY</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default EditorialBrandExperience;
