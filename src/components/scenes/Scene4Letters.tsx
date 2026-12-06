import React from 'react';
import { LETTERS } from '../../data/letters';
import { SCENE_4_COPY } from '../../data/narrative';
import type { LetterData } from '../../types/story';
import { useStory } from '../../state/storyContext';
import { soundscape } from '../../audio/soundscape';
import { Envelope } from '../Envelope';
import { Letter } from '../Letter';
import { NarratorText } from '../NarratorText';

export const Scene4Letters: React.FC = () => {
  const { state, dispatch } = useStory();
  const { openedLetters, activeLetter } = state;

  const currentLetterData = LETTERS.find((l) => l.id === activeLetter) ?? null;
  const allRead = openedLetters.length >= LETTERS.length;

  const handleOpenLetter = (letter: LetterData) => {
    dispatch({ type: 'OPEN_LETTER', letter: letter.id });
  };

  return (
    <section
      aria-label="Chapter IV: The Letters Nobody Sent"
      className="flex h-full w-full flex-col items-center overflow-y-auto px-4 pt-16 pb-24 sm:px-6 sm:py-16"
    >
      <div className="my-auto mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <p className="mb-1 font-sans text-[11px] uppercase tracking-[0.28em] text-[#D7B778]/85">
          Chapter IV · {openedLetters.length} of {LETTERS.length} Letters Opened
        </p>
        <h2 className="m-0 font-display text-2xl tracking-wider text-[#EAD4A6] sm:text-3xl">
          {SCENE_4_COPY.title}
        </h2>
        <p className="mt-2 max-w-xl font-serif text-base italic text-[#E9DDE0]/80 sm:text-lg">
          {SCENE_4_COPY.subtitle}
        </p>

        {/* Three sealed Victorian envelopes */}
        <div className="mt-7 grid w-full grid-cols-1 place-items-center gap-5 sm:grid-cols-3">
          {LETTERS.map((letter) => (
            <Envelope
              key={letter.id}
              letter={letter}
              isOpened={openedLetters.includes(letter.id)}
              onOpen={handleOpenLetter}
            />
          ))}
        </div>

        {/* Narrator aside */}
        <div className="mt-6 w-full max-w-2xl text-left">
          <NarratorText
            eyebrow="The Narrator"
            paragraphs={[SCENE_4_COPY.narratorIntro]}
            compact
          />
        </div>

        {allRead ? (
          <div className="mt-6">
            <button
              type="button"
              onClick={() => {
                soundscape.playButterflyChime();
                dispatch({ type: 'UNLOCK_AND_GO', scene: 5 });
              }}
              className="btn-gilded"
            >
              <span>{SCENE_4_COPY.continueCta}</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        ) : (
          <p className="mt-4 font-serif text-sm italic text-[#D7B778]/75">
            {SCENE_4_COPY.remainingHint}
          </p>
        )}
      </div>

      {currentLetterData && (
        <Letter
          letter={currentLetterData}
          onClose={() => dispatch({ type: 'CLOSE_LETTER' })}
        />
      )}
    </section>
  );
};
