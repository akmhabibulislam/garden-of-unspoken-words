import React from 'react';
import { X } from 'lucide-react';
import { FLOWERS, SCENE_3_COPY } from '../../data/narrative';
import type { FlowerData } from '../../types/story';
import { useStory } from '../../state/storyContext';
import { soundscape } from '../../audio/soundscape';
import { FlowerGarden } from '../FlowerGarden';
import { NarratorText } from '../NarratorText';
import type { BurstEvent } from '../ParticleSystem';

interface Scene3GardenOfWishesProps {
  onBurst: (burst: Omit<BurstEvent, 'id'>) => void;
}

export const Scene3GardenOfWishes: React.FC<Scene3GardenOfWishesProps> = ({ onBurst }) => {
  const { state, dispatch, eighthFlowerUnlocked } = useStory();
  const { bloomedFlowers, activeFlower, eighthFlowerDiscovered, eighthFlowerActive } = state;

  const selectedFlowerData = FLOWERS.find((f) => f.id === activeFlower) ?? null;
  const allBloomed = bloomedFlowers.length >= FLOWERS.length;

  const handleEighthAmbientSparkle = React.useCallback(
    (coords: { x: number; y: number }) => {
      onBurst({
        x: coords.x,
        y: coords.y,
        color: '#D7B778',
        count: 1,
        gentleDrift: true,
      });
    },
    [onBurst],
  );

  const handleSelectFlower = (flower: FlowerData, e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const alreadyBloomed = bloomedFlowers.includes(flower.id);
    if (!alreadyBloomed) {
      soundscape.playBloom();
      onBurst({
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height * 0.4) / window.innerHeight,
        color: flower.accentColor,
      });
    } else {
      soundscape.playStarChime(FLOWERS.findIndex((f) => f.id === flower.id));
    }
    dispatch({ type: 'BLOOM_FLOWER', flower: flower.id });
  };

  return (
    <section
      aria-label="Chapter III: The Garden of Wishes"
      className="flex h-full w-full flex-col items-center overflow-y-auto px-4 pt-16 pb-24 sm:px-6 sm:pt-18 sm:pb-12"
    >
      <div className="my-auto mx-auto flex w-full max-w-5xl flex-col items-center">
        {/* Header */}
        <div className="mb-3 text-center">
          <p className="mb-1 font-sans text-[11px] uppercase tracking-[0.28em] text-[#D7B778]/85">
            Chapter III · {bloomedFlowers.length} of {FLOWERS.length} Flowers Open
          </p>
          <h2 className="m-0 font-display text-2xl tracking-wider text-[#EAD4A6] sm:text-3xl">
            {SCENE_3_COPY.title}
          </h2>
          <p className="mt-1.5 max-w-xl font-serif text-base italic text-[#E9DDE0]/80 sm:text-lg">
            {SCENE_3_COPY.subtitle}
          </p>
        </div>

        {/* Interactive 7-flower clearing (with hidden eighth crimson rose) */}
        <FlowerGarden
          flowers={FLOWERS}
          bloomedIds={bloomedFlowers}
          activeId={activeFlower}
          onSelectFlower={handleSelectFlower}
          eighthUnlocked={eighthFlowerUnlocked}
          eighthDiscovered={eighthFlowerDiscovered}
          eighthActive={eighthFlowerActive}
          onSelectEighth={() => dispatch({ type: 'OPEN_EIGHTH_FLOWER' })}
          onEighthAmbientSparkle={handleEighthAmbientSparkle}
        />

        {/* Narrator story panel for the currently selected flower */}
        {selectedFlowerData ? (
          <div className="relative mt-4 w-full max-w-3xl">
            <button
              type="button"
              onClick={() => dispatch({ type: 'SELECT_FLOWER', flower: null })}
              aria-label="Close flower story"
              className="absolute top-3.5 right-3.5 z-10 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#D7B778]/30 bg-[#080B18]/80 text-[#EAD4A6] hover:border-[#D7B778]"
            >
              <X className="h-4 w-4" />
            </button>
            <NarratorText
              eyebrow={`${selectedFlowerData.name} · ${selectedFlowerData.meaning}`}
              title={selectedFlowerData.narratorTitle}
              paragraphs={selectedFlowerData.narratorStory}
              compact
            />
          </div>
        ) : (
          <p className="mt-3 text-center font-serif text-sm italic text-[#D7B778]/75">
            {allBloomed ? SCENE_3_COPY.allOpenHint : SCENE_3_COPY.idleHint}
          </p>
        )}

        {/* Continue button unlocked once all 7 flowers are bloomed */}
        {allBloomed && (
          <div className="mt-5">
            <button
              type="button"
              onClick={() => {
                soundscape.playStarChime(4);
                dispatch({ type: 'UNLOCK_AND_GO', scene: 4 });
              }}
              className="btn-gilded"
            >
              <span>{SCENE_3_COPY.unlockedCta}</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
