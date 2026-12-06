import { useEffect, useRef, useState } from 'react';
import { soundscape } from '../audio/soundscape';

interface TypewriterOptions {
  text: string;
  speedMs?: number;
  enabled?: boolean;
  instant?: boolean;
  playSound?: boolean;
}

export function useTypewriter({
  text,
  speedMs = 20,
  enabled = true,
  instant = false,
  playSound = false,
}: TypewriterOptions) {
  const [displayedCount, setDisplayedCount] = useState<number>(instant ? text.length : 0);
  const [completed, setCompleted] = useState<boolean>(instant);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled) return;

    if (instant) {
      setDisplayedCount(text.length);
      setCompleted(true);
      return;
    }

    setDisplayedCount(0);
    setCompleted(false);

    let current = 0;
    const step = () => {
      current += 1;
      setDisplayedCount(current);

      if (playSound && current % 3 === 0 && text[current - 1] !== ' ') {
        soundscape.playTypeTick();
      }

      if (current >= text.length) {
        setCompleted(true);
        return;
      }

      const char = text[current - 1];
      const pause = char === '.' || char === '—' || char === '\n' ? speedMs * 4 : speedMs;
      timerRef.current = window.setTimeout(step, pause);
    };

    timerRef.current = window.setTimeout(step, 120);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [text, speedMs, enabled, instant, playSound]);

  const finishImmediately = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setDisplayedCount(text.length);
    setCompleted(true);
  };

  return {
    visibleText: text.slice(0, displayedCount),
    completed,
    finishImmediately,
  };
}
