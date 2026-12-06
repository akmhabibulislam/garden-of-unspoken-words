import React, { useMemo, useState } from 'react';
import { CONSTELLATION_STARS } from '../../data/constellation';
import { SCENE_7_COPY } from '../../data/narrative';
import { useStory } from '../../state/storyContext';
import { soundscape } from '../../audio/soundscape';
import { ConstellationSky } from '../ConstellationSky';
import { NarratorText } from '../NarratorText';
import type { BurstEvent } from '../ParticleSystem';

interface Scene7ThousandWishesProps {
  onBurst: (burst: Omit<BurstEvent, 'id'>) => void;
}

export const Scene7ThousandWishes: React.FC<Scene7ThousandWishesProps> = ({ onBurst }) => {
  const { state, dispatch } = useStory();
  const [latestWish, setLatestWish] = useState<string | null>(null);

  const anchorIds = useMemo(
    () => CONSTELLATION_STARS.filter((s) => s.isAnchor).map((s) => s.id),
    [],
  );

  const isComplete = state.litAnchorStars.length >= anchorIds.length;

  const handleLightStar = (
    starId: string,
    wish: string,
    coords: { x: number; y: number },
  ) => {
    setLatestWish(wish);
    onBurst({
      x: coords.x,
      y: coords.y,
      color: '#fff3d1',
    });
    dispatch({ type: 'LIGHT_STAR', starId });
  };

  const handleRevealAll = () => {
    onBurst({ x: 0.5, y: 0.45, color: '#D7B778' });
    dispatch({ type: 'LIGHT_ALL_STARS', starIds: anchorIds });
    setLatestWish(SCENE_7_COPY.allLitWhisper);
  };

  return (
    <section
      aria-label="Chapter VII: A Thousand Wishes"
      className="flex h-full w-full flex-col items-center overflow-y-auto px-4 pt-16 pb-24 sm:px-6 sm:py-16"
    >
      <div className="my-auto mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <p className="mb-1 font-sans text-[11px] uppercase tracking-[0.28em] text-[#D7B778]/85">
          Chapter VII · A Thousand Wishes
        </p>
        <h2 className="m-0 font-display text-2xl tracking-wider text-[#EAD4A6] sm:text-3xl">
          {SCENE_7_COPY.title}
        </h2>
        <p className="mt-1.5 max-w-xl font-serif text-base italic text-[#E9DDE0]/80 sm:text-lg">
          {SCENE_7_COPY.subtitle}
        </p>

        <div className="mt-4 w-full">
          <ConstellationSky
            litAnchorIds={state.litAnchorStars}
            onLightStar={handleLightStar}
            onRevealAll={handleRevealAll}
          />
        </div>

        {/* Wish whisper display */}
        <div className="mt-3 min-h-[2rem]">
          {latestWish && (
            <p
              aria-live="polite"
              className="m-0 rounded-full border border-[#D7B778]/30 bg-[#300D1B]/65 px-5 py-1.5 font-serif text-base italic text-[#fff2d4]"
            >
              ✦ “{latestWish}”
            </p>
          )}
        </div>

        <div className="mt-3 w-full max-w-2xl text-left">
          <NarratorText
            eyebrow="The Narrator"
            paragraphs={[
              isComplete ? SCENE_7_COPY.narratorComplete : SCENE_7_COPY.narratorBefore,
            ]}
            compact
          />
        </div>

        {isComplete && (
          <div className="mt-5">
            <button
              type="button"
              onClick={() => {
                soundscape.playStarChime(5);
                dispatch({ type: 'UNLOCK_AND_GO', scene: 8 });
              }}
              className="btn-gilded"
            >
              <span>{SCENE_7_COPY.continueCta}</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
