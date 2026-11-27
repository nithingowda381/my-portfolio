import React, { useState, useEffect } from 'react';
import { playAmbientDrone, stopAmbientDrone } from '../../utils/audio';

interface HUDProps {
  currentAct: number;
  scrollProgress: number;
}

export const CinematicHUD: React.FC<HUDProps> = ({ currentAct, scrollProgress }) => {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [actTitle, setActTitle] = useState('PROLOGUE');

  useEffect(() => {
    switch (currentAct) {
      case 1:
        setActTitle('01 // PROLOGUE — CALLSIGN');
        break;
      case 2:
        setActTitle('02 // CODEX — ARCHITECTURE & RUNTIME');
        break;
      case 3:
        setActTitle('03 // CHRONOLOGY — REELS & SYSTEMS');
        break;
      case 4:
        setActTitle('04 // SCHEMAS — ACADEMIA & VERIFICATION');
        break;
      case 5:
        setActTitle('05 // FINALE — IMPACT & DISPATCH');
        break;
      default:
        setActTitle('NG // SYSTEM 2026');
    }
  }, [currentAct]);

  const toggleAudio = () => {
    if (isAudioPlaying) {
      stopAmbientDrone();
      setIsAudioPlaying(false);
    } else {
      playAmbientDrone();
      setIsAudioPlaying(true);
    }
  };

  const scrollToAct = (actIndex: number) => {
    const actIds = ['act-1', 'act-2', 'act-3', 'act-4', 'act-5'];
    const el = document.getElementById(actIds[actIndex - 1]);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Header HUD */}
      <header className="fixed top-0 left-0 right-0 z-[100] px-6 md:px-12 py-5 flex items-center justify-between pointer-events-none mix-blend-difference text-white">
        <div className="flex items-center space-x-4 pointer-events-auto">
          <div className="w-2 h-2 bg-[#E5A93C]" />
          <div className="font-mono-cinema text-xs tracking-[0.3em] uppercase font-bold text-neutral-100">
            NITHIN GOWDA M S
          </div>
          <span className="hidden sm:inline-block text-neutral-600 font-mono-cinema text-xs">/</span>
          <span className="hidden sm:inline-block font-mono-cinema text-[10px] text-neutral-400 tracking-[0.2em] uppercase">
            REEL 2026 • 24 FPS
          </span>
        </div>

        {/* Minimal Audio Toggle */}
        <div className="flex items-center space-x-4 pointer-events-auto">
          <button
            onClick={toggleAudio}
            className="flex items-center space-x-2 px-3 py-1 border border-neutral-700 bg-black/60 hover:border-[#E5A93C] transition-colors text-[10px] font-mono-cinema tracking-widest text-neutral-300"
          >
            <span className={`w-1.5 h-1.5 ${isAudioPlaying ? 'bg-[#E5A93C]' : 'bg-neutral-600'}`} />
            <span>{isAudioPlaying ? 'DRONE: ACTIVE' : 'DRONE: MUTED'}</span>
          </button>
        </div>
      </header>

      {/* Floating Bottom Navigation Bar */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] flex items-center space-x-3 px-5 py-2.5 bg-[#0D0D12]/90 border border-neutral-800 backdrop-blur-xl pointer-events-auto">
        <div className="font-mono-cinema text-[10px] text-neutral-400 tracking-widest border-r border-neutral-800 pr-3 hidden sm:block">
          {actTitle}
        </div>

        <div className="flex items-center space-x-1.5">
          {[1, 2, 3, 4, 5].map((act) => (
            <button
              key={act}
              onClick={() => scrollToAct(act)}
              className={`w-7 h-7 flex items-center justify-center font-mono-cinema text-[10px] transition-all ${
                currentAct === act
                  ? 'bg-[#E5A93C] text-black font-bold'
                  : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
              }`}
            >
              0{act}
            </button>
          ))}
        </div>

        <div className="pl-3 border-l border-neutral-800 font-mono-cinema text-[10px] text-[#38BDF8] tracking-widest min-w-[36px] text-right">
          {Math.round(scrollProgress * 100)}%
        </div>
      </nav>

      {/* Thin Fixed Top Progress Line */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-neutral-900 z-[101] pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#E5A93C] to-[#38BDF8] transition-all duration-75"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>
    </>
  );
};
