import React, { useState } from 'react';
import type { LetterData } from '../types/story';
import { soundscape } from '../audio/soundscape';

interface EnvelopeProps {
  letter: LetterData;
  isOpened: boolean;
  onOpen: (letter: LetterData) => void;
}

export const Envelope: React.FC<EnvelopeProps> = ({ letter, isOpened, onOpen }) => {
  const [breaking, setBreaking] = useState(false);

  const handleClick = () => {
    if (breaking) return;
    setBreaking(true);
    soundscape.playWaxBreak();
    window.setTimeout(() => {
      setBreaking(false);
      onOpen(letter);
    }, 520);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Open letter: ${letter.title}${isOpened ? ' (already read)' : ''}`}
      className="group relative flex w-full max-w-[290px] cursor-pointer flex-col items-center rounded-2xl border border-[#D7B778]/25 bg-[#0c1022]/75 p-5 text-center transition-all duration-500 hover:-translate-y-1.5 hover:border-[#D7B778]/65 hover:shadow-[0_18px_45px_rgba(0,0,0,0.7)]"
    >
      {/* Envelope SVG */}
      <div className="relative mb-4 w-full max-w-[210px]">
        <svg viewBox="0 0 220 148" className="w-full overflow-visible drop-shadow-[0_12px_25px_rgba(0,0,0,0.75)]">
          <defs>
            <linearGradient id={`envBody-${letter.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#261722" />
              <stop offset="50%" stopColor="#1b111c" />
              <stop offset="100%" stopColor="#110c16" />
            </linearGradient>
            <linearGradient id={`envFlap-${letter.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#351b28" />
              <stop offset="100%" stopColor="#1e111b" />
            </linearGradient>
            <radialGradient id={`wax-${letter.id}`} cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#a8243b" />
              <stop offset="65%" stopColor={letter.sealColor} />
              <stop offset="100%" stopColor="#2c060e" />
            </radialGradient>
          </defs>

          {/* Parchment peeking slightly when opened or breaking */}
          <rect
            x="18"
            y={breaking || isOpened ? '10' : '22'}
            width="184"
            height="100"
            rx="4"
            fill="#eadbc0"
            opacity={breaking || isOpened ? 0.92 : 0}
            style={{ transition: 'all 0.45s cubic-bezier(0.22, 1, 0.36, 1)' }}
          />

          {/* Envelope base */}
          <rect
            x="10"
            y="24"
            width="200"
            height="114"
            rx="8"
            fill={`url(#envBody-${letter.id})`}
            stroke="#D7B778"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />

          {/* Inner fold lines */}
          <path
            d="M12 135 L110 74 L208 135"
            fill="none"
            stroke="#D7B778"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <path
            d="M12 26 L92 84 M208 26 L128 84"
            fill="none"
            stroke="#D7B778"
            strokeOpacity="0.18"
            strokeWidth="1"
          />

          {/* Top flap (flips upward on break/open) */}
          <g
            style={{
              transformOrigin: '110px 24px',
              transform: breaking
                ? 'scaleY(-0.55)'
                : isOpened
                  ? 'scaleY(-0.45)'
                  : 'scaleY(1)',
              transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <path
              d="M10 26 L110 92 L210 26 Z"
              fill={`url(#envFlap-${letter.id})`}
              stroke="#D7B778"
              strokeOpacity="0.48"
              strokeWidth="1.2"
            />
          </g>

          {/* Wax Seal */}
          <g
            transform="translate(110, 88)"
            style={{
              opacity: breaking ? 0 : isOpened ? 0.55 : 1,
              transform: breaking ? 'translate(110px, 88px) scale(1.22)' : 'translate(110px, 88px) scale(1)',
              transition: 'all 0.35s ease',
            }}
          >
            {/* Irregular wax rim */}
            <path
              d="M0,-18 C9,-19 16,-13 18,-4 C20,5 15,15 5,18 C-4,20 -15,15 -18,6 C-20,-4 -13,-16 0,-18 Z"
              fill={`url(#wax-${letter.id})`}
              stroke="#D7B778"
              strokeOpacity="0.35"
              strokeWidth="0.8"
            />
            <circle cx="0" cy="0" r="12" fill="none" stroke="#e5c78c" strokeOpacity="0.4" strokeWidth="0.8" />
            <text
              x="0"
              y="4.5"
              textAnchor="middle"
              fill="#f1deb4"
              fontSize="12"
              fontFamily="Cinzel, Georgia, serif"
              fontWeight="600"
            >
              {letter.waxMark}
            </text>
          </g>
        </svg>
      </div>

      <span className="mb-1 font-sans text-[10px] uppercase tracking-[0.22em] text-[#D7B778]/75">
        {letter.subtitle}
      </span>
      <h3 className="font-display text-base tracking-wide text-[#EAD4A6] group-hover:text-[#fff5df] sm:text-lg">
        {letter.title}
      </h3>
      <span className="mt-2 font-serif text-sm italic text-[#E9DDE0]/70">
        {isOpened ? 'Read again ✦' : 'Open the seal'}
      </span>
    </button>
  );
};
