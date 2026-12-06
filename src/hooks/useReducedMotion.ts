import { useEffect, useState } from 'react';
import { useStory } from '../state/storyContext';

export function useReducedMotion(): boolean {
  const { state } = useStory();
  const [osPrefersReduced, setOsPrefersReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setOsPrefersReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  if (state.reducedMotionOverride !== null) {
    return state.reducedMotionOverride;
  }
  return osPrefersReduced;
}
