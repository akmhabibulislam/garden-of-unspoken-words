import React from 'react';
import { SCENE_2_COPY } from '../../data/narrative';
import { useStory } from '../../state/storyContext';
import { soundscape } from '../../audio/soundscape';
import { Flower } from '../Flower';
import { NarratorText } from '../NarratorText';
import type { BurstEvent } from '../ParticleSystem';

interface Scene2FirstFlowerProps {
  onBurst: (burst: Omit<BurstEvent, 'id'>) => void;
}

export const Scene2FirstFlower: React.FC<Scene2FirstFlowerProps> = ({ onBurst }) => {
  const { state, dispatch } = useStory();
  const bloomed = state.firstRoseBloomed;

  const handleBloom = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onBurst({
      x: (rect.left + rect.width / 2) / window.innerWidth,
      y: (rect.top + rect.height * 0.42) / window.innerHeight,
      color: '#D7B778',
    });

    if (!bloomed) {
      soundscape.playBloom();
      dispatch({ type: 'BLOOM_FIRST_ROSE' });
    }
  };

  return (
    <section
      aria-label="Chapter II: The First Flower"
      className="flex h-full w-full flex-col items-center overflow-y-auto px-4 pt-16 pb-24 sm:px-6 sm:py-16"
    >
      <div className="my-auto mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        <p className="mb-2 font-sans text-[11px] uppercase tracking-[0.28em] text-[#D7B778]/80">
          Chapter II · The First Flower
        </p>

        <div className="float-gentle my-1">
          <Flower
            species="red-rose"
            bloomed={bloomed}
            illuminated={bloomed}
            size={168}
            label={bloomed ? 'The open midnight rose' : 'Tap the red rose to open it'}
            onClick={handleBloom}
          />
        </div>

        {!bloomed ? (
          <div className="mt-2 space-y-2">
            <p className="font-serif text-xl italic text-[#EAD4A6] sm:text-2xl">
              {SCENE_2_COPY.prompt}
            </p>
            <p className="font-sans text-xs tracking-wider text-[#E9DDE0]/60">
              {SCENE_2_COPY.tapHint}
            </p>
          </div>
        ) : (
          <div className="mt-3 w-full space-y-5">
            <NarratorText
              eyebrow="The Narrator"
              title={SCENE_2_COPY.narratorTitle}
              paragraphs={SCENE_2_COPY.monologue}
              compact
            />
            <div>
              <button
                type="button"
                onClick={() => {
                  soundscape.playStarChime(2);
                  dispatch({ type: 'UNLOCK_AND_GO', scene: 3 });
                }}
                className="btn-gilded"
              >
                <span>{SCENE_2_COPY.continueLabel}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
