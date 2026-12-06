import React, { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { SCENE_8_COPY } from '../../data/narrative';
import { useStory } from '../../state/storyContext';
import { soundscape } from '../../audio/soundscape';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Flower } from '../Flower';

interface Scene8UnspokenEndingProps {
  onDimChange: (dimmed: boolean) => void;
}

export const Scene8UnspokenEnding: React.FC<Scene8UnspokenEndingProps> = ({ onDimChange }) => {
  const { state, dispatch } = useStory();
  const reducedMotion = useReducedMotion();
  const musicEnabledRef = React.useRef(state.musicEnabled);
  musicEnabledRef.current = state.musicEnabled;

  const [visibleLines, setVisibleLines] = useState<number>(
    reducedMotion ? SCENE_8_COPY.monologue.length + 1 : 1,
  );

  const allShown = visibleLines > SCENE_8_COPY.monologue.length;

  useEffect(() => {
    if (reducedMotion) {
      setVisibleLines(SCENE_8_COPY.monologue.length + 1);
      onDimChange(true);
      return;
    }

    onDimChange(false);
    const total = SCENE_8_COPY.monologue.length;
    let current = 1;

    const timer = window.setInterval(() => {
      current += 1;
      setVisibleLines(current);
      if (current > total) {
        window.clearInterval(timer);
        onDimChange(true);
        if (musicEnabledRef.current) {
          soundscape.fadeOutMusic(7);
        }
      }
    }, 3400);

    return () => {
      window.clearInterval(timer);
      onDimChange(false);
    };
  }, [reducedMotion, onDimChange]);

  const handleRevealAll = () => {
    setVisibleLines(SCENE_8_COPY.monologue.length + 1);
    onDimChange(true);
    if (state.musicEnabled) {
      soundscape.fadeOutMusic(6);
    }
  };

  return (
    <section
      aria-label="Chapter VIII: The Unspoken Ending"
      className="flex h-full w-full flex-col items-center overflow-y-auto px-5 pt-20 pb-24 sm:px-8 sm:py-16"
    >
      <div className="my-auto mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        {/* Monologue gently fading away when final silence settles, or lingering softly */}
        <div
          className="space-y-4 font-serif text-[1.06rem] leading-relaxed text-[#E9DDE0]/90 transition-opacity duration-1000 sm:text-[1.2rem]"
          style={{ opacity: allShown ? 0.65 : 1 }}
        >
          {SCENE_8_COPY.monologue.map((paragraph, idx) => {
            const shown = idx < visibleLines;
            return (
              <p
                key={idx}
                className="m-0 transition-all duration-1000"
                style={{
                  opacity: shown ? 1 : 0,
                  transform: shown ? 'translateY(0)' : 'translateY(10px)',
                }}
              >
                {paragraph}
              </p>
            );
          })}
        </div>

        {!allShown && (
          <button
            type="button"
            onClick={handleRevealAll}
            className="btn-subtle mt-6"
          >
            {SCENE_8_COPY.skipButton}
          </button>
        )}

        {/* Single glowing red rose & final dedication */}
        <div
          className="mt-7 flex flex-col items-center transition-all duration-1000"
          style={{
            opacity: allShown ? 1 : 0,
            transform: allShown ? 'translateY(0)' : 'translateY(12px)',
            pointerEvents: allShown ? 'auto' : 'none',
          }}
        >
          <div className="float-gentle">
            <Flower
              species="red-rose"
              bloomed={true}
              illuminated={true}
              interactive={false}
              size={128}
            />
          </div>

          <p className="gold-shimmer-text mt-2 font-display text-xl tracking-[0.12em] sm:text-2xl">
            {SCENE_8_COPY.finalLine}
          </p>
          <p className="mt-1.5 font-sans text-xs uppercase tracking-[0.28em] text-[#D7B778]/70">
            {SCENE_8_COPY.dateStamp}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => dispatch({ type: 'GO_TO_SCENE', scene: 3 })}
              className="btn-subtle"
            >
              {SCENE_8_COPY.revisitButton}
            </button>
            <button
              type="button"
              onClick={() => dispatch({ type: 'REPLAY_STORY' })}
              className="btn-subtle"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {SCENE_8_COPY.replayButton}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
