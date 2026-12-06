import React from 'react';
import type { SceneId } from '../types/story';

interface AtmosphericBackdropProps {
  scene: SceneId;
}

export const AtmosphericBackdrop: React.FC<AtmosphericBackdropProps> = ({ scene }) => {
  const isInvitation = scene === 1;
  const isEnding = scene === 8;
  const showGardenArch = scene >= 2 && scene <= 6;
  const showMoon = scene >= 2 && scene <= 7;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-all duration-1000"
      style={{
        background: isInvitation
          ? 'radial-gradient(circle at 50% 45%, #120915 0%, #060811 55%, #020308 100%)'
          : isEnding
            ? 'radial-gradient(circle at 50% 52%, #1d0914 0%, #080b18 52%, #03040a 100%)'
            : 'radial-gradient(ellipse at 50% 18%, #182040 0%, #0b1024 46%, #180917 82%, #080b18 100%)',
      }}
    >
      {/* Moonlight orb & atmospheric halo */}
      <div
        className="absolute right-[10%] top-[7%] transition-opacity duration-1000 md:right-[15%] md:top-[8%]"
        style={{ opacity: showMoon ? 0.9 : 0 }}
      >
        <div
          className="h-24 w-24 rounded-full md:h-32 md:w-32"
          style={{
            background:
              'radial-gradient(circle at 38% 38%, #fbf5ea 0%, #e9dde0 48%, rgba(215, 183, 120, 0.25) 75%, transparent 100%)',
            boxShadow:
              '0 0 70px rgba(233, 221, 224, 0.28), 0 0 150px rgba(215, 183, 120, 0.14)',
          }}
        />
      </div>

      {/* Velvet burgundy horizon aura */}
      <div
        className="absolute inset-x-0 bottom-0 h-[48vh] transition-opacity duration-1000"
        style={{
          opacity: isInvitation ? 0.22 : isEnding ? 0.35 : 0.72,
          background:
            'radial-gradient(ellipse at 50% 100%, rgba(48, 13, 27, 0.78) 0%, rgba(24, 9, 24, 0.4) 48%, transparent 78%)',
        }}
      />

      {/* Drifting nocturnal mist layers */}
      <div
        className="mist-layer-1 absolute -left-[12%] bottom-[6%] h-[36vh] w-[124%] transition-opacity duration-1000"
        style={{
          opacity: isInvitation ? 0.15 : isEnding ? 0.18 : 0.55,
          background:
            'radial-gradient(ellipse at 30% 60%, rgba(164, 174, 210, 0.11) 0%, transparent 62%), radial-gradient(ellipse at 72% 45%, rgba(215, 183, 120, 0.06) 0%, transparent 58%)',
          filter: 'blur(34px)',
        }}
      />
      <div
        className="mist-layer-2 absolute -left-[10%] bottom-0 h-[28vh] w-[120%] transition-opacity duration-1000"
        style={{
          opacity: isInvitation ? 0.1 : isEnding ? 0.12 : 0.45,
          background:
            'radial-gradient(ellipse at 55% 75%, rgba(233, 221, 224, 0.09) 0%, transparent 65%)',
          filter: 'blur(28px)',
        }}
      />

      {/* Distant Victorian wrought-iron arch & garden silhouette */}
      <svg
        viewBox="0 0 1440 500"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-x-0 bottom-0 h-[44vh] w-full transition-opacity duration-1000"
        style={{ opacity: showGardenArch ? 0.58 : 0 }}
      >
        <defs>
          <linearGradient id="gardenHorizon" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0e1328" stopOpacity="0.2" />
            <stop offset="65%" stopColor="#070914" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#04050c" stopOpacity="1" />
          </linearGradient>
        </defs>
        {/* Rolling garden hillside */}
        <path
          d="M0 360 Q 320 295 720 340 T 1440 315 L 1440 500 L 0 500 Z"
          fill="url(#gardenHorizon)"
        />
        {/* Distant Victorian iron fence & arch silhouette */}
        <g stroke="#1b223d" strokeWidth="2.2" fill="none" opacity="0.65">
          <path d="M520 340 L520 155 Q720 40 920 155 L920 340" />
          <path d="M540 340 L540 168 Q720 62 900 168 L900 340" strokeWidth="1.2" />
          <circle cx="720" cy="108" r="18" stroke="#d7b778" strokeOpacity="0.28" />
          <path d="M120 355 L520 335 M920 335 L1320 355" strokeWidth="2" />
          {[160, 220, 280, 340, 400, 460, 980, 1040, 1100, 1160, 1220, 1280].map((x) => (
            <line key={x} x1={x} y1="305" x2={x} y2="365" strokeWidth="1.6" />
          ))}
        </g>
      </svg>

      {/* Subtle cinematic vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, transparent 48%, rgba(3, 4, 10, 0.78) 100%)',
        }}
      />
    </div>
  );
};
