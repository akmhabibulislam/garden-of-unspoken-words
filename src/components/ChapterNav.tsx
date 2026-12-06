import React from 'react';
import { SCENES } from '../data/narrative';
import { useStory } from '../state/storyContext';
import type { SceneId } from '../types/story';

export const ChapterNav: React.FC = () => {
  const { state, dispatch } = useStory();
  const { currentScene, highestUnlockedScene, eighthFlowerActive } = state;

  if (currentScene === 1 || eighthFlowerActive) return null;

  const activeMeta = SCENES.find((s) => s.id === currentScene);

  return (
    <nav
      aria-label="Story chapters"
      className="fixed top-3 left-3 right-3 z-40 flex items-center justify-between gap-2 sm:top-5 sm:left-6 sm:right-auto"
    >
      <div className="flex items-center gap-1.5 rounded-full border border-[#D7B778]/25 bg-[#080B18]/78 px-3 py-1.5 backdrop-blur-md">
        {SCENES.map((scene) => {
          const isUnlocked = scene.id <= highestUnlockedScene;
          const isCurrent = scene.id === currentScene;

          return (
            <button
              key={scene.id}
              type="button"
              disabled={!isUnlocked}
              onClick={() => dispatch({ type: 'GO_TO_SCENE', scene: scene.id as SceneId })}
              title={isUnlocked ? `${scene.roman}. ${scene.title}` : `${scene.roman}. Locked`}
              aria-label={`Chapter ${scene.roman}: ${scene.title}${
                isCurrent ? ' (current)' : isUnlocked ? ' (revisit)' : ' (locked)'
              }`}
              aria-current={isCurrent ? 'step' : undefined}
              className={`relative flex h-6 w-6 items-center justify-center rounded-full font-display text-[10px] transition-all duration-300 ${
                isCurrent
                  ? 'border border-[#D7B778] bg-[#300D1B] text-[#fff2d4] shadow-[0_0_12px_rgba(215,183,120,0.45)]'
                  : isUnlocked
                    ? 'cursor-pointer text-[#D7B778]/85 hover:bg-[#D7B778]/15 hover:text-[#fff2d4]'
                    : 'cursor-not-allowed text-[#E9DDE0]/25'
              }`}
            >
              {scene.roman}
            </button>
          );
        })}

        {activeMeta && (
          <span className="ml-1.5 hidden border-l border-[#D7B778]/20 pl-2.5 font-serif text-xs italic tracking-wide text-[#EAD4A6]/90 md:inline">
            {activeMeta.title}
          </span>
        )}
      </div>
    </nav>
  );
};
