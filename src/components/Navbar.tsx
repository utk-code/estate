import React from 'react';
import { Volume2, VolumeX, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  onOpenInquiry: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const Navbar: React.FC<NavbarProps> = React.memo(({
  onOpenInquiry,
  isMuted,
  onToggleMute,
}) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all pointer-events-auto">
      {/* Top Thin Announcement Bar */}
      <div className="bg-[#0f172a] text-white text-[9px] sm:text-[10px] tracking-[0.24em] font-semibold py-1.5 px-4 flex items-center justify-center gap-2 uppercase border-b border-[#1e293b]">
        <ShieldCheck className="w-3 h-3 text-[#94a3b8]" />
        <span>PRIVATE COMMISSIONS & SHOWINGS BY INVITATION ONLY • BOCA RATON, FL • 12,400 SQ FT</span>
      </div>

      {/* Main Editorial Header */}
      <nav className="backdrop-blur-md bg-white/95 border-b border-[#e2e8f0] px-4 py-3 sm:px-8 md:px-12 flex items-center justify-between shadow-xs">
        {/* Left: Brand Monogram & Editorial Navigation Links */}
        <div className="flex items-center gap-6 sm:gap-8">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-cinzel text-sm sm:text-base font-bold tracking-[0.22em] text-[#0f172a] uppercase select-none cursor-pointer hover:opacity-80 transition-opacity"
          >
            THE SANCTUARY
          </button>

          <div className="hidden lg:flex items-center gap-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#475569]">
            <button 
              onClick={() => scrollToSection('estate-pillars')}
              className="hover:text-[#0f172a] transition-colors cursor-pointer"
            >
              PILLARS
            </button>
            <button 
              onClick={() => scrollToSection('estate-dossier')}
              className="hover:text-[#0f172a] transition-colors cursor-pointer"
            >
              SPECIFICATIONS
            </button>
            <button 
              onClick={() => scrollToSection('estate-anatomy')}
              className="hover:text-[#0f172a] transition-colors cursor-pointer"
            >
              ANATOMY
            </button>
            <button 
              onClick={() => scrollToSection('estate-materiality')}
              className="hover:text-[#0f172a] transition-colors cursor-pointer"
            >
              MATERIALITY
            </button>
          </div>
        </div>

        {/* Right: Audio Toggle & Rectangular Dark Steel CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            onClick={onToggleMute}
            className="flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 min-h-[36px] border border-[#cbd5e1] bg-[#f8fafc] hover:bg-[#f1f5f9] text-[10px] font-semibold tracking-widest uppercase text-[#475569] hover:text-[#0f172a] transition-all cursor-pointer rounded-xs"
            aria-label={isMuted ? 'Unmute Sound' : 'Mute Sound'}
          >
            {isMuted ? (
              <>
                <VolumeX className="w-3.5 h-3.5 text-[#64748b]" />
                <span className="hidden md:inline">AUDIO OFF</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#0f172a]" />
                <span className="hidden md:inline">AUDIO ON</span>
              </>
            )}
          </button>

          <button
            onClick={onOpenInquiry}
            className="bg-[#0f172a] hover:bg-[#1e293b] active:scale-[0.99] text-white px-3.5 sm:px-5 py-2 min-h-[36px] text-[10px] sm:text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-200 cursor-pointer flex items-center shadow-xs rounded-xs"
          >
            SCHEDULE VIEWING
          </button>
        </div>
      </nav>
    </header>
  );
});

export default Navbar;
