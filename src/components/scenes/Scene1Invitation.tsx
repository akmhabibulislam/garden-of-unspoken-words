import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SCENE_1_COPY } from '../../data/narrative';
import { useStory } from '../../state/storyContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Flower } from '../Flower';

export const Scene1Invitation: React.FC = () => {
  const { enterGarden } = useStory();
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [secondHandDeg, setSecondHandDeg] = useState(0);

  // Subtle visual midnight clock hand ambience (silent until user interaction)
  useEffect(() => {
    if (reducedMotion) return;
    const interval = window.setInterval(() => {
      setSecondHandDeg((prev) => (prev + 6) % 360);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.inv-rose', {
        opacity: 0,
        scale: 0.84,
        duration: 2.0,
        delay: 0.25,
        ease: 'power2.out',
      });
      gsap.from('.inv-reveal', {
        opacity: 0,
        y: 16,
        duration: 1.2,
        stagger: 0.22,
        delay: 0.6,
        ease: 'power2.out',
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={rootRef}
      aria-label="Chapter I: The Invitation"
      className="relative flex h-full w-full flex-col items-center overflow-y-auto px-5 pt-12 pb-24 text-center sm:py-12"
    >
      <div className="my-auto flex w-full flex-col items-center">
      {/* Subtle antique pocket-watch dial behind the rose */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative mb-3 flex items-center justify-center"
      >
        <svg viewBox="0 0 180 180" className="h-44 w-44 opacity-40 sm:h-52 sm:w-52">
          <circle
            cx="90"
            cy="90"
            r="82"
            fill="none"
            stroke="#D7B778"
            strokeOpacity="0.32"
            strokeWidth="0.9"
          />
          <circle
            cx="90"
            cy="90"
            r="74"
            fill="none"
            stroke="#D7B778"
            strokeOpacity="0.18"
            strokeWidth="0.6"
            strokeDasharray="1.5 4.5"
          />
          {/* 12 hour ticks */}
          {Array.from({ length: 12 }).map((_, i) => {
            const rad = ((i * 30 - 90) * Math.PI) / 180;
            const x1 = 90 + Math.cos(rad) * 76;
            const y1 = 90 + Math.sin(rad) * 76;
            const x2 = 90 + Math.cos(rad) * 82;
            const y2 = 90 + Math.sin(rad) * 82;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#D7B778"
                strokeOpacity={i === 0 ? 0.85 : 0.4}
                strokeWidth={i === 0 ? 1.6 : 0.9}
              />
            );
          })}
          {/* Sweeping midnight hand */}
          <g
            transform={`rotate(${secondHandDeg} 90 90)`}
            style={{ transition: 'transform 0.25s cubic-bezier(0.3, 1.5, 0.5, 1)' }}
          >
            <line
              x1="90"
              y1="95"
              x2="90"
              y2="24"
              stroke="#D7B778"
              strokeOpacity="0.55"
              strokeWidth="0.9"
            />
          </g>
        </svg>

        {/* Materializing single red rose centered in the dial */}
        <div className="inv-rose absolute">
          <Flower species="red-rose" bloomed={false} interactive={false} size={118} showStem={false} />
        </div>
      </div>

      <p className="inv-reveal mb-2 font-sans text-[11px] uppercase tracking-[0.32em] text-[#D7B778]/85 sm:text-xs">
        {SCENE_1_COPY.eyebrow}
      </p>

      <h1 className="inv-reveal gold-shimmer-text m-0 max-w-3xl font-display text-2xl leading-tight tracking-[0.08em] sm:text-4xl md:text-5xl">
        {SCENE_1_COPY.title}
      </h1>

      <p className="inv-reveal mt-3 font-serif text-lg italic tracking-wide text-[#E9DDE0]/85 sm:text-xl">
        {SCENE_1_COPY.subtitle}
      </p>

      <p className="inv-reveal mt-5 max-w-xl font-serif text-base leading-relaxed text-[#E9DDE0]/75 sm:text-lg">
        “{SCENE_1_COPY.whisper}”
      </p>

      <div className="inv-reveal mt-8">
        <button type="button" onClick={enterGarden} className="btn-gilded">
          <span>{SCENE_1_COPY.cta}</span>
          <span aria-hidden="true" className="text-xs">
            ✦
          </span>
        </button>
      </div>
      </div>
    </section>
  );
};
