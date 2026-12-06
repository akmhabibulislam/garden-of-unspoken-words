import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import type { SceneId } from '../types/story';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface SceneTransitionProps {
  sceneKey: SceneId;
  children: React.ReactNode;
}

export const SceneTransition: React.FC<SceneTransitionProps> = ({ sceneKey, children }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (reducedMotion) {
      gsap.set(el, { opacity: 1, y: 0, scale: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 12, scale: 0.992 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.95,
          ease: 'power2.out',
          clearProps: 'transform',
        },
      );
    }, containerRef);

    return () => ctx.revert();
  }, [sceneKey, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="relative z-20 flex h-full w-full flex-col items-center justify-center"
    >
      {children}
    </div>
  );
};
