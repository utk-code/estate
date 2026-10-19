import React, { useEffect, useRef } from 'react';

interface SoundAmbianceProps {
  isPlaying: boolean;
  progress: number;
}

export const SoundAmbiance: React.FC<SoundAmbianceProps> = ({ isPlaying, progress }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<number | null>(null);

  // Handle Play/Pause with smooth volume ramping
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Clear any ongoing fade intervals
    if (fadeIntervalRef.current) {
      window.clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }

    if (isPlaying) {
      audio.volume = 0.02;
      const playPromise = audio.play();

      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            // Smooth luxury fade-in to 0.38 volume over ~1.2s
            let currentVol = 0.02;
            const targetVol = 0.38;
            fadeIntervalRef.current = window.setInterval(() => {
              currentVol = Math.min(targetVol, currentVol + 0.03);
              if (audioRef.current) {
                audioRef.current.volume = currentVol;
              }
              if (currentVol >= targetVol) {
                if (fadeIntervalRef.current) window.clearInterval(fadeIntervalRef.current);
                fadeIntervalRef.current = null;
              }
            }, 60);
          })
          .catch((err) => {
            console.warn('Playback deferred until user interaction:', err);
          });
      }
    } else {
      // Smooth fade-out before pausing
      let currentVol = audio.volume;
      fadeIntervalRef.current = window.setInterval(() => {
        currentVol = Math.max(0, currentVol - 0.05);
        if (audioRef.current) {
          audioRef.current.volume = currentVol;
        }
        if (currentVol <= 0) {
          if (fadeIntervalRef.current) window.clearInterval(fadeIntervalRef.current);
          fadeIntervalRef.current = null;
          audio.pause();
        }
      }, 50);
    }

    return () => {
      if (fadeIntervalRef.current) {
        window.clearInterval(fadeIntervalRef.current);
      }
    };
  }, [isPlaying]);

  const audioSrc = `${(import.meta.env.BASE_URL || './').replace(/\/$/, '')}/audio/luxury-beat.mp3`;

  return (
    <audio
      ref={audioRef}
      src={audioSrc}
      loop
      preload="auto"
      className="hidden"
      aria-hidden="true"
    />
  );
};

export default SoundAmbiance;
