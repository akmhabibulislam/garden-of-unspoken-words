import React, { useEffect, useMemo } from 'react';
import { X, FastForward } from 'lucide-react';
import type { LetterData } from '../types/story';
import { useTypewriter } from '../hooks/useTypewriter';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface LetterProps {
  letter: LetterData;
  onClose: () => void;
}

export const Letter: React.FC<LetterProps> = ({ letter, onClose }) => {
  const reducedMotion = useReducedMotion();

  const fullBody = useMemo(
    () => [letter.salutation, '', ...letter.paragraphs, '', letter.signOff].join('\n'),
    [letter],
  );

  const { visibleText, completed, finishImmediately } = useTypewriter({
    text: fullBody,
    speedMs: 18,
    instant: reducedMotion,
    playSound: true,
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const lines = visibleText.split('\n');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="letter-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04050c]/85 p-3 backdrop-blur-md sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="parchment-sheet relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl p-6 sm:p-10">
        {/* Corner Victorian filigree */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-lg border border-[#8b6634]/30"
        />

        {/* Top bar */}
        <div className="relative z-10 mb-4 flex items-start justify-between gap-4 border-b border-[#8b6634]/25 pb-3">
          <div>
            <p className="m-0 font-sans text-[10px] uppercase tracking-[0.24em] text-[#6e4c23]">
              {letter.dateLine}
            </p>
            <h2
              id="letter-dialog-title"
              className="mt-1 font-display text-xl tracking-wide text-[#2d1a14] sm:text-2xl"
            >
              {letter.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close letter"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#8b6634]/35 bg-[#e7d6b5]/70 text-[#3c2419] transition-colors hover:bg-[#300D1B] hover:text-[#EAD4A6]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable parchment body */}
        <div className="relative z-10 flex-1 overflow-y-auto pr-2 font-serif text-[1.08rem] leading-[1.78] text-[#281b16] sm:text-[1.22rem]">
          {lines.map((line, i) => {
            if (!line) return <div key={i} className="h-3" />;
            const isSalutation = i === 0;
            const isSignOff = i === lines.length - 1 && completed;
            return (
              <p
                key={i}
                className={`m-0 ${isSalutation ? 'font-semibold italic text-[#4a1826]' : ''} ${
                  isSignOff ? 'pt-2 font-semibold italic text-[#4a1826]' : ''
                }`}
              >
                {line}
              </p>
            );
          })}
          {!completed && (
            <span
              aria-hidden="true"
              className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-[#5e1b2d] align-middle"
            />
          )}
        </div>

        {/* Footer controls & narrator whisper */}
        <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#8b6634]/25 pt-4">
          <p className="m-0 max-w-md font-serif text-sm italic text-[#543a27]">
            “{letter.narratorNote}”
          </p>
          <div className="flex items-center gap-2">
            {!completed && (
              <button
                type="button"
                onClick={finishImmediately}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#8b6634]/45 bg-[#ebd9b8] px-3.5 py-1.5 font-sans text-[11px] uppercase tracking-[0.14em] text-[#402618] transition-colors hover:bg-[#dec597]"
              >
                <FastForward className="h-3.5 w-3.5" />
                Show Full Letter
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex cursor-pointer items-center rounded-full border border-[#4f1726]/40 bg-[#300D1B] px-4 py-1.5 font-display text-[11px] uppercase tracking-[0.18em] text-[#EAD4A6] transition-colors hover:bg-[#491429]"
            >
              Close Letter
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
