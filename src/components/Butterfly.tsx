import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface ButterflyProps {
  caught: boolean;
  onCatch: (coords: { x: number; y: number }) => void;
}

export const Butterfly: React.FC<ButterflyProps> = ({ caught, onCatch }) => {
  const reducedMotion = useReducedMotion();
  const [pos, setPos] = useState({ x: 50, y: 46, angle: 0 });
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (caught || reducedMotion) {
      setPos({ x: 50, y: 46, angle: -8 });
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - start) / 1000;
      // Smooth figure-eight / Lissajous garden flight path bounded safely inside viewport
      const nextX = 50 + Math.sin(elapsed * 0.65) * 28 + Math.cos(elapsed * 1.15) * 6;
      const nextY = 44 + Math.sin(elapsed * 1.3) * 18 + Math.cos(elapsed * 0.5) * 7;

      const dx = 28 * 0.65 * Math.cos(elapsed * 0.65) - 6 * 1.15 * Math.sin(elapsed * 1.15);
      const dy = 18 * 1.3 * Math.cos(elapsed * 1.3) - 7 * 0.5 * Math.sin(elapsed * 0.5);
      const heading = (Math.atan2(dy, dx) * 180) / Math.PI + 90;

      setPos({ x: nextX, y: nextY, angle: heading * 0.35 });
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [caught, reducedMotion]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (rect.left + rect.width / 2) / window.innerWidth;
    const normY = (rect.top + rect.height / 2) / window.innerHeight;
    onCatch({ x: normX, y: normY });
  };

  return (
    <div ref={containerRef} className="relative h-[280px] w-full max-w-3xl sm:h-[340px]">
      {/* Subtle luminous trail ring */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
      >
        <path
          d="M20,52 C32,22 68,78 80,44 C88,24 58,18 48,46 C38,72 14,70 20,52 Z"
          fill="none"
          stroke="#D7B778"
          strokeWidth="0.35"
          strokeDasharray="1.5 2.5"
        />
      </svg>

      <button
        type="button"
        onClick={handleClick}
        aria-label={
          caught
            ? 'Glowing butterfly resting on a flower'
            : 'Follow and tap the glowing butterfly'
        }
        style={{
          left: `${pos.x}%`,
          top: `${pos.y}%`,
          transform: `translate(-50%, -50%) rotate(${pos.angle}deg)`,
          transition: caught ? 'all 0.9s cubic-bezier(0.22, 1, 0.36, 1)' : undefined,
        }}
        className="group absolute flex h-24 w-24 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent focus-visible:outline-none"
      >
        {/* Warm aura */}
        <span
          aria-hidden="true"
          className="glow-pulse pointer-events-none absolute h-20 w-20 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(215, 183, 120, 0.45) 0%, rgba(232, 155, 176, 0.2) 55%, transparent 78%)',
          }}
        />

        {/* Custom Iridescent Butterfly SVG */}
        <svg viewBox="0 0 100 100" className="relative h-20 w-20 overflow-visible">
          <defs>
            <radialGradient id="bfWingTop" cx="35%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#fff2cf" />
              <stop offset="45%" stopColor="#d7b778" />
              <stop offset="85%" stopColor="#94314c" />
              <stop offset="100%" stopColor="#300d1b" />
            </radialGradient>
            <radialGradient id="bfWingLow" cx="40%" cy="40%" r="70%">
              <stop offset="0%" stopColor="#f5dbe2" />
              <stop offset="55%" stopColor="#b96d89" />
              <stop offset="100%" stopColor="#3c1125" />
            </radialGradient>
          </defs>

          {/* Left Wings */}
          <g className={reducedMotion ? '' : 'wing-left'}>
            <path
              d="M50,47 C36,22 10,16 14,42 C17,56 36,56 50,51 Z"
              fill="url(#bfWingTop)"
              stroke="#f5e4bc"
              strokeOpacity="0.65"
              strokeWidth="0.9"
            />
            <path
              d="M50,53 C34,54 20,68 28,80 C36,88 47,74 50,56 Z"
              fill="url(#bfWingLow)"
              stroke="#f5e4bc"
              strokeOpacity="0.45"
              strokeWidth="0.8"
            />
            <circle cx="27" cy="40" r="2.6" fill="#fff6de" opacity="0.85" />
            <circle cx="34" cy="68" r="1.8" fill="#fff6de" opacity="0.7" />
          </g>

          {/* Right Wings */}
          <g className={reducedMotion ? '' : 'wing-right'}>
            <path
              d="M50,47 C64,22 90,16 86,42 C83,56 64,56 50,51 Z"
              fill="url(#bfWingTop)"
              stroke="#f5e4bc"
              strokeOpacity="0.65"
              strokeWidth="0.9"
            />
            <path
              d="M50,53 C66,54 80,68 72,80 C64,88 53,74 50,56 Z"
              fill="url(#bfWingLow)"
              stroke="#f5e4bc"
              strokeOpacity="0.45"
              strokeWidth="0.8"
            />
            <circle cx="73" cy="40" r="2.6" fill="#fff6de" opacity="0.85" />
            <circle cx="66" cy="68" r="1.8" fill="#fff6de" opacity="0.7" />
          </g>

          {/* Body & Antennae */}
          <ellipse cx="50" cy="54" rx="2.4" ry="12" fill="#21121a" stroke="#D7B778" strokeWidth="0.7" />
          <path d="M49,42 Q44,32 39,30" fill="none" stroke="#D7B778" strokeWidth="0.9" strokeLinecap="round" />
          <path d="M51,42 Q56,32 61,30" fill="none" stroke="#D7B778" strokeWidth="0.9" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
};
