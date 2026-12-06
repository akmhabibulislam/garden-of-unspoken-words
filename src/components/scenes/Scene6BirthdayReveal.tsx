import React, { useCallback, useState } from 'react';
import { FLOWERS, SCENE_6_COPY } from '../../data/narrative';
import { useStory } from '../../state/storyContext';
import { soundscape } from '../../audio/soundscape';
import { BirthdayCake } from '../BirthdayCake';
import { Flower } from '../Flower';
import { NarratorText } from '../NarratorText';
import type { BurstEvent } from '../ParticleSystem';

interface Scene6BirthdayRevealProps {
  onBurst: (burst: Omit<BurstEvent, 'id'>) => void;
}

export const Scene6BirthdayReveal: React.FC<Scene6BirthdayRevealProps> = ({ onBurst }) => {
  const { state, dispatch } = useStory();
  const [allCandlesLit, setAllCandlesLit] = useState(state.candlesBlownOut);

  const handleIgniteComplete = useCallback(() => {
    setAllCandlesLit(true);
  }, []);

  const handleBlowOut = (coords?: { x: number; y: number }) => {
    if (!allCandlesLit || state.candlesBlownOut) return;
    soundscape.playCandleBlow();
    onBurst({
      x: coords?.x ?? 0.5,
      y: coords?.y ?? 0.42,
      color: '#EAD4A6',
    });
    dispatch({ type: 'BLOW_CANDLES' });
  };

  return (
    <section
      aria-label="Chapter VI: The Birthday Reveal"
      className="flex h-full w-full flex-col items-center overflow-y-auto px-4 pt-16 pb-24 sm:px-6 sm:py-16"
    >
      <div className="my-auto mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <p className="mb-1.5 font-sans text-[11px] uppercase tracking-[0.32em] text-[#D7B778]/90">
          {SCENE_6_COPY.eyebrow}
        </p>
        <h2 className="gold-shimmer-text m-0 font-display text-2xl leading-tight tracking-[0.12em] sm:text-4xl md:text-5xl">
          {SCENE_6_COPY.headline}
        </h2>

        {/* Illuminated garland of all 7 garden blossoms */}
        <div
          aria-hidden="true"
          className="mt-4 flex flex-wrap items-center justify-center gap-1 sm:gap-3"
        >
          {FLOWERS.map((f) => (
            <div key={f.id} className="scale-90 sm:scale-100">
              <Flower
                species={f.id}
                bloomed={true}
                illuminated={true}
                interactive={false}
                size={62}
                showStem={false}
              />
            </div>
          ))}
        </div>

        {/* Ornate Birthday Cake with sequential ignition & blow-out */}
        <div className="my-2">
          <BirthdayCake
            candlesBlownOut={state.candlesBlownOut}
            onIgniteComplete={handleIgniteComplete}
            onBlowOut={handleBlowOut}
          />
        </div>

        {!state.candlesBlownOut ? (
          <div className="mt-1 space-y-4">
            <p className="mx-auto max-w-lg font-serif text-base italic text-[#E9DDE0]/85 sm:text-lg">
              {SCENE_6_COPY.beforeBlow}
            </p>
            <button
              type="button"
              disabled={!allCandlesLit}
              onClick={() => handleBlowOut()}
              className="btn-gilded"
            >
              <span>
                {allCandlesLit ? SCENE_6_COPY.blowButton : SCENE_6_COPY.lightingLabel}
              </span>
            </button>
          </div>
        ) : (
          <div className="mt-2 w-full max-w-2xl space-y-5 text-left">
            <NarratorText
              eyebrow={SCENE_6_COPY.toastEyebrow}
              paragraphs={SCENE_6_COPY.afterBlowNarrator}
              compact
            />
            <div className="text-center">
              <button
                type="button"
                onClick={() => {
                  soundscape.playStarChime(0);
                  dispatch({ type: 'UNLOCK_AND_GO', scene: 7 });
                }}
                className="btn-gilded"
              >
                <span>{SCENE_6_COPY.continueCta}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
