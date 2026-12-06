import React, { useEffect, useState } from 'react';
import { soundscape } from '../audio/soundscape';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface BirthdayCakeProps {
  candlesBlownOut: boolean;
  onIgniteComplete?: () => void;
  onBlowOut: (coords: { x: number; y: number }) => void;
}

const CANDLE_X = [104, 120, 136, 152, 168, 184, 200];

export const BirthdayCake: React.FC<BirthdayCakeProps> = ({
  candlesBlownOut,
  onIgniteComplete,
  onBlowOut,
}) => {
  const reducedMotion = useReducedMotion();
  const [litCount, setLitCount] = useState<number>(
    candlesBlownOut || reducedMotion ? CANDLE_X.length : 0,
  );

  useEffect(() => {
    if (candlesBlownOut) {
      setLitCount(CANDLE_X.length);
      return;
    }
    if (reducedMotion) {
      setLitCount(CANDLE_X.length);
      onIgniteComplete?.();
      return;
    }

    let current = 0;
    const interval = window.setInterval(() => {
      current += 1;
      setLitCount(current);
      soundscape.playCandleIgnite();
      if (current >= CANDLE_X.length) {
        window.clearInterval(interval);
        onIgniteComplete?.();
      }
    }, 340);

    return () => window.clearInterval(interval);
  }, [candlesBlownOut, reducedMotion, onIgniteComplete]);

  const allLit = litCount >= CANDLE_X.length;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!allLit || candlesBlownOut) return;
    const rect = e.currentTarget.getBoundingClientRect();
    onBlowOut({
      x: (rect.left + rect.width / 2) / window.innerWidth,
      y: (rect.top + rect.height * 0.25) / window.innerHeight,
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={!allLit || candlesBlownOut}
      aria-label={
        candlesBlownOut
          ? 'Birthday cake with blown out candles'
          : allLit
            ? 'Tap to blow out the seven birthday candles'
            : 'Candles are lighting one by one'
      }
      className={`group relative mx-auto flex flex-col items-center border-0 bg-transparent p-2 focus-visible:outline-none ${
        allLit && !candlesBlownOut ? 'cursor-pointer' : 'cursor-default'
      }`}
    >
      {/* Warm golden candlelight aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 h-44 w-72 rounded-full transition-opacity duration-1000"
        style={{
          opacity: candlesBlownOut ? 0.14 : allLit ? 0.78 : 0.4,
          background:
            'radial-gradient(ellipse at center, rgba(255, 214, 130, 0.38) 0%, rgba(215, 183, 120, 0.14) 52%, transparent 76%)',
          filter: 'blur(20px)',
        }}
      />

      <svg
        viewBox="0 0 304 250"
        className="relative h-56 w-72 overflow-visible sm:h-64 sm:w-80"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="cakeVelvet" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4c1327" />
            <stop offset="55%" stopColor="#2e0a19" />
            <stop offset="100%" stopColor="#1b050e" />
          </linearGradient>
          <linearGradient id="cakeGold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#9c7a3e" />
            <stop offset="50%" stopColor="#f3dda9" />
            <stop offset="100%" stopColor="#9c7a3e" />
          </linearGradient>
          <linearGradient id="frostingRim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f9f0e6" />
            <stop offset="100%" stopColor="#d8c3b4" />
          </linearGradient>
          <radialGradient id="candleFlame" cx="50%" cy="65%" r="55%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="40%" stopColor="#ffe58f" />
            <stop offset="80%" stopColor="#ea962c" />
            <stop offset="100%" stopColor="rgba(234,150,44,0)" />
          </radialGradient>
        </defs>

        {/* Pedestal stand */}
        <ellipse cx="152" cy="236" rx="76" ry="8" fill="#171019" stroke="#D7B778" strokeOpacity="0.45" />
        <path d="M138 208 L142 234 L162 234 L166 208 Z" fill="url(#cakeGold)" opacity="0.88" />
        <ellipse cx="152" cy="206" rx="112" ry="11" fill="#211822" stroke="url(#cakeGold)" strokeWidth="1.6" />

        {/* Bottom Tier */}
        <path
          d="M64 142 L64 202 Q152 215 240 202 L240 142 Z"
          fill="url(#cakeVelvet)"
          stroke="#D7B778"
          strokeOpacity="0.48"
          strokeWidth="1.2"
        />
        <ellipse cx="152" cy="142" rx="88" ry="10" fill="#59172e" stroke="#D7B778" strokeOpacity="0.4" />
        {/* Gold filigree swag on bottom tier */}
        <path
          d="M68 164 Q96 184 124 164 Q152 184 180 164 Q208 184 236 164"
          fill="none"
          stroke="url(#cakeGold)"
          strokeWidth="1.8"
          opacity="0.85"
        />
        {[82, 110, 138, 166, 194, 222].map((cx) => (
          <circle key={cx} cx={cx} cy="197" r="2.6" fill="#EAD4A6" opacity="0.82" />
        ))}

        {/* Top Tier */}
        <path
          d="M92 92 L92 142 Q152 152 212 142 L212 92 Z"
          fill="url(#cakeVelvet)"
          stroke="#D7B778"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        {/* Pearlescent frosting top */}
        <ellipse cx="152" cy="92" rx="60" ry="9" fill="url(#frostingRim)" stroke="#D7B778" strokeWidth="1.1" />
        <path
          d="M92 96 Q104 114 116 98 Q128 116 140 99 Q152 118 164 99 Q176 116 188 98 Q200 114 212 96"
          fill="url(#frostingRim)"
          opacity="0.92"
        />

        {/* Delicate crimson rose accents on tier ledge */}
        {[106, 152, 198].map((rx) => (
          <g key={rx} transform={`translate(${rx}, 144)`}>
            <circle cx="0" cy="0" r="6" fill="#8f1833" stroke="#D7B778" strokeOpacity="0.45" strokeWidth="0.7" />
            <circle cx="-1" cy="-1" r="2.6" fill="#d94e6a" />
          </g>
        ))}

        {/* Seven Candles */}
        {CANDLE_X.map((cx, idx) => {
          const isLit = idx < litCount && !candlesBlownOut;
          const heightOffset = idx === 3 ? -8 : idx === 2 || idx === 4 ? -4 : 0;
          const topY = 54 + heightOffset;
          const baseY = 90;

          return (
            <g key={cx}>
              {/* Candle stick */}
              <rect
                x={cx - 3.2}
                y={topY}
                width="6.4"
                height={baseY - topY}
                rx="2.5"
                fill="#f4ebd8"
                stroke="#d7b778"
                strokeWidth="0.7"
              />
              {/* Gold spiral stripe */}
              <line
                x1={cx - 2.5}
                y1={topY + 10}
                x2={cx + 2.5}
                y2={topY + 15}
                stroke="#d7b778"
                strokeWidth="0.9"
                opacity="0.7"
              />
              {/* Wick */}
              <line x1={cx} y1={topY} x2={cx} y2={topY - 5} stroke="#2a1c17" strokeWidth="1.2" />

              {/* Flame */}
              {isLit && (
                <g transform={`translate(${cx}, ${topY - 6})`}>
                  <circle cx="0" cy="-6" r="12" fill="url(#candleFlame)" opacity="0.42" />
                  <path
                    className="flame-flicker"
                    d="M0,0 C-4.2,-3 -3.8,-10 0,-15 C3.8,-10 4.2,-3 0,0 Z"
                    fill="#ffcf6b"
                  />
                  <path
                    className="flame-flicker"
                    d="M0,-1 C-2,-3.5 -1.8,-7.5 0,-11 C1.8,-7.5 2,-3.5 0,-1 Z"
                    fill="#fffbe0"
                  />
                </g>
              )}

              {/* Rising wisp of smoke when blown out */}
              {candlesBlownOut && (
                <path
                  className="smoke-rise"
                  d={`M${cx},${topY - 6} Q${cx - 4},${topY - 18} ${cx + 3},${topY - 30}`}
                  fill="none"
                  stroke="#e9dde0"
                  strokeOpacity="0.55"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              )}
            </g>
          );
        })}
      </svg>
    </button>
  );
};
