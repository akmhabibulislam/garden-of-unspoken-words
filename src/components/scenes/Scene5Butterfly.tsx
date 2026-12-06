import React from 'react';
import { SCENE_5_COPY } from '../../data/narrative';
import { useStory } from '../../state/storyContext';
import { soundscape } from '../../audio/soundscape';
import { Butterfly } from '../Butterfly';
import { Flower } from '../Flower';
import { NarratorText } from '../NarratorText';
import type { BurstEvent } from '../ParticleSystem';

interface Scene5ButterflyProps {
  onBurst: (burst: Omit<BurstEvent, 'id'>) => void;
}

export const Scene5Butterfly: React.FC<Scene5ButterflyProps> = ({ onBurst }) => {
  const { state, dispatch } = useStory();
  const revealed = state.butterflyRevealed;

  const handleCatch = (coords: { x: number; y: number }) => {
    soundscape.playButterflyChime();
    onBurst({
      x: coords.x,
      y: coords.y,
      color: '#f2c8d8',
    });
    if (!revealed) {
      dispatch({ type: 'REVEAL_BUTTERFLY' });
    }
  };

  return (
    <section
      aria-label="Chapter V: The Butterfly"
      className="flex h-full w-full flex-col items-center overflow-y-auto px-4 pt-16 pb-24 sm:px-6 sm:py-16"
    >
      <div className="my-auto mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <p className="mb-1 font-sans text-[11px] uppercase tracking-[0.28em] text-[#D7B778]/85">
          Chapter V · The Butterfly
        </p>
        <h2 className="m-0 font-display text-2xl tracking-wider text-[#EAD4A6] sm:text-3xl">
          {SCENE_5_COPY.title}
        </h2>
        <p className="mt-2 max-w-xl font-serif text-base italic text-[#E9DDE0]/80 sm:text-lg">
          {SCENE_5_COPY.subtitle}
        </p>

        {/* Flight stage with resting blossom underneath */}
        <div className="relative mt-2 flex w-full flex-col items-center">
          <div className="pointer-events-none absolute top-[54%] left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-75">
            <Flower species="white-jasmine" bloomed={true} interactive={false} size={115} />
          </div>

          <Butterfly caught={revealed} onCatch={handleCatch} />
        </div>

        {!revealed ? (
          <div className="mt-1 w-full space-y-4 text-left">
            <NarratorText
              eyebrow="The Narrator"
              paragraphs={SCENE_5_COPY.narratorBefore}
              compact
            />
            <p className="text-center font-serif text-sm italic text-[#D7B778]/85">
              {SCENE_5_COPY.perchHint}
            </p>
          </div>
        ) : (
          <div className="mt-2 w-full space-y-5 text-left">
            <NarratorText
              eyebrow="A Quiet Note"
              title={SCENE_5_COPY.hiddenMessageTitle}
              paragraphs={SCENE_5_COPY.hiddenMessage}
              compact
            />
            <div className="text-center">
              <button
                type="button"
                onClick={() => {
                  soundscape.playBloom();
                  dispatch({ type: 'UNLOCK_AND_GO', scene: 6 });
                }}
                className="btn-gilded"
              >
                <span>{SCENE_5_COPY.continueCta}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
