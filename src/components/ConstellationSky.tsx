import React, { useMemo } from 'react';
import { CONSTELLATION_EDGES, CONSTELLATION_STARS, FLOATING_WISHES } from '../data/constellation';
import { soundscape } from '../audio/soundscape';

interface ConstellationSkyProps {
  litAnchorIds: string[];
  onLightStar: (starId: string, wish: string, coords: { x: number; y: number }) => void;
  onRevealAll: () => void;
}

export const ConstellationSky: React.FC<ConstellationSkyProps> = ({
  litAnchorIds,
  onLightStar,
  onRevealAll,
}) => {
  const anchorStars = useMemo(() => CONSTELLATION_STARS.filter((s) => s.isAnchor), []);

  // Determine which letters have at least one lit anchor star
  const litLetters = useMemo(() => {
    const map = new Set<string>();
    const letterIndexMap: Record<string, string[]> = {
      M: ['M1', 'M3'],
      O: ['O1', 'O3'],
      H: ['H1', 'H5'],
      A1: ['A3'],
      R: ['R3', 'R6'],
      A2: ['A2_3'],
      N: ['N2'],
      I: ['I2'],
    };

    Object.entries(letterIndexMap).forEach(([key, ids]) => {
      if (ids.some((id) => litAnchorIds.includes(id))) {
        map.add(key);
      }
    });
    return map;
  }, [litAnchorIds]);

  const isStarIlluminated = (starId: string): boolean => {
    if (litAnchorIds.includes(starId)) return true;
    if (starId.startsWith('M') && litLetters.has('M')) return true;
    if (starId.startsWith('O') && litLetters.has('O')) return true;
    if (starId.startsWith('H') && litLetters.has('H')) return true;
    if ((starId === 'A1' || starId === 'A2' || starId === 'A3' || starId === 'A4' || starId === 'A5') && litLetters.has('A1'))
      return true;
    if (starId.startsWith('R') && litLetters.has('R')) return true;
    if (starId.startsWith('A2_') && litLetters.has('A2')) return true;
    if (starId.startsWith('N') && litLetters.has('N')) return true;
    if (starId.startsWith('I') && litLetters.has('I')) return true;
    return false;
  };

  const starById = useMemo(() => {
    const record: Record<string, (typeof CONSTELLATION_STARS)[number]> = {};
    CONSTELLATION_STARS.forEach((s) => {
      record[s.id] = s;
    });
    return record;
  }, []);

  const allAnchorsLit = litAnchorIds.length >= anchorStars.length;

  return (
    <div className="relative w-full max-w-4xl">
      {/* Floating whisper tags on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none mb-2 hidden flex-wrap items-center justify-center gap-x-5 gap-y-1.5 sm:flex"
      >
        {FLOATING_WISHES.slice(0, 4).map((w, i) => (
          <span
            key={i}
            className="float-gentle font-serif text-xs italic text-[#D7B778]/65"
            style={{ animationDelay: `${i * 0.9}s` }}
          >
            ✦ {w}
          </span>
        ))}
      </div>

      {/* Starlight Constellation Canvas */}
      <div className="relative mx-auto aspect-[16/9] w-full max-w-4xl overflow-hidden rounded-2xl border border-[#D7B778]/20 bg-[#050814]/65 shadow-[inset_0_0_60px_rgba(8,11,24,0.9)]">
        <svg viewBox="0 0 100 84" className="h-full w-full select-none" aria-hidden="true">
          <defs>
            <filter id="starGlow" filterUnits="userSpaceOnUse" x="-10" y="-10" width="120" height="104">
              <feGaussianBlur stdDeviation="0.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle guide arcs */}
          <path
            d="M4,68 Q50,76 96,68"
            fill="none"
            stroke="#D7B778"
            strokeOpacity="0.12"
            strokeWidth="0.25"
            strokeDasharray="1 1.5"
          />

          {/* Constellation connecting edges */}
          {CONSTELLATION_EDGES.map((edge, idx) => {
            const from = starById[edge.from];
            const to = starById[edge.to];
            if (!from || !to) return null;
            const lit = isStarIlluminated(from.id) && isStarIlluminated(to.id);
            return (
              <line
                key={idx}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={lit ? '#D7B778' : '#7382b8'}
                strokeOpacity={lit ? 0.88 : 0.14}
                strokeWidth={lit ? 0.55 : 0.25}
                filter={lit ? 'url(#starGlow)' : undefined}
                style={{ transition: 'all 0.7s ease' }}
              />
            );
          })}

          {/* Structural & illuminated stars */}
          {CONSTELLATION_STARS.map((star) => {
            const lit = isStarIlluminated(star.id);
            return (
              <g key={star.id}>
                {lit && (
                  <circle
                    cx={star.x}
                    cy={star.y}
                    r={star.isAnchor ? 2.2 : 1.3}
                    fill="#D7B778"
                    opacity="0.32"
                  />
                )}
                <circle
                  cx={star.x}
                  cy={star.y}
                  r={lit ? (star.isAnchor ? 0.95 : 0.65) : star.isAnchor ? 0.72 : 0.35}
                  fill={lit ? '#fff3d1' : '#a8b7e3'}
                  opacity={lit ? 1 : star.isAnchor ? 0.85 : 0.35}
                  style={{ transition: 'all 0.5s ease' }}
                />
              </g>
            );
          })}
        </svg>

        {/* Accessible clickable buttons overlaid on Anchor Stars */}
        {anchorStars.map((star, idx) => {
          const isLit = litAnchorIds.includes(star.id);
          return (
            <button
              key={star.id}
              type="button"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                soundscape.playStarChime(idx);
                onLightStar(star.id, star.wish, {
                  x: (rect.left + rect.width / 2) / window.innerWidth,
                  y: (rect.top + rect.height / 2) / window.innerHeight,
                });
              }}
              aria-label={`Star in letter ${star.letter}${isLit ? `, ${star.wish}` : ', tap to light'}`}
              style={{
                left: `${star.x}%`,
                top: `${(star.y / 84) * 100}%`,
              }}
              className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border-0 bg-transparent p-3 focus-visible:outline-none sm:p-4"
            >
              <span
                className={`block h-3 w-3 rounded-full transition-all duration-300 ${
                  isLit
                    ? 'scale-110 bg-[#fff3d1] shadow-[0_0_14px_#D7B778]'
                    : 'glow-pulse bg-[#D7B778]/75 shadow-[0_0_10px_rgba(215,183,120,0.6)] group-hover:scale-125 group-hover:bg-[#fff3d1]'
                }`}
              />
            </button>
          );
        })}

        {/* Bottom sky caption */}
        <div className="pointer-events-none absolute inset-x-0 bottom-2.5 flex items-center justify-between px-4 text-[10px] tracking-[0.18em] uppercase text-[#D7B778]/75 sm:text-xs">
          <span>
            {litAnchorIds.length} / {anchorStars.length} Stars Lit
          </span>
          {!allAnchorsLit && (
            <button
              type="button"
              onClick={() => {
                soundscape.playBloom();
                onRevealAll();
              }}
              className="pointer-events-auto cursor-pointer rounded-full border border-[#D7B778]/35 bg-[#080B18]/80 px-3 py-1 font-sans text-[10px] uppercase tracking-[0.14em] text-[#EAD4A6] hover:border-[#D7B778]"
            >
              Light All Stars
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
