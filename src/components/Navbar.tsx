import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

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
  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/40 border-b border-white/15 px-4 py-2.5 sm:px-8 sm:py-3.5 md:px-14 flex items-center justify-between transition-all pointer-events-auto">
      {/* Left: Brand Identity & Location */}
      <div className="flex items-center gap-2.5 sm:gap-3.5">
        <span
          className="text-white text-[11px] sm:text-xs md:text-sm font-bold tracking-[0.22em] sm:tracking-[0.28em] uppercase select-none"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          THE SANCTUARY
        </span>
        <span className="hidden sm:inline-block w-[1px] h-3 bg-white/20" />
        <span className="hidden sm:inline-block text-[11px] font-mono tracking-widest text-white/50 uppercase">
          BOCA RATON · FL
        </span>
      </div>

      {/* Right: Sound toggle and rectangular outline INQUIRE button */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={onToggleMute}
          className="flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-3 min-h-[36px] border border-white/25 bg-white/5 hover:border-white/50 hover:bg-white/10 text-[9px] sm:text-[10px] tracking-widest uppercase text-white/75 hover:text-white transition-all cursor-pointer"
          aria-label={isMuted ? 'Unmute Sound' : 'Mute Sound'}
          title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
        >
          {isMuted ? (
            <>
              <VolumeX className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">AUDIO OFF</span>
            </>
          ) : (
            <>
              <Volume2 className="w-3.5 h-3.5 text-white" />
              <span className="hidden sm:inline">AUDIO ON</span>
            </>
          )}
        </button>

        <button
          onClick={onOpenInquiry}
          className="border border-white/60 bg-white/5 hover:bg-white text-white hover:text-black px-3.5 sm:px-5 py-1.5 min-h-[36px] text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 cursor-pointer flex items-center"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          INQUIRE
        </button>
      </div>
    </header>
  );
});

export default Navbar;


