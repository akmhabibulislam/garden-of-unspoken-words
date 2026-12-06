import React, { useEffect, useMemo, useRef, useState } from 'react';
import { EIGHTH_FLOWER_COPY } from '../data/narrative';
import { useStory } from '../state/storyContext';
import { soundscape } from '../audio/soundscape';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useTypewriter } from '../hooks/useTypewriter';
import { Flower } from './Flower';
import type { BurstEvent } from './ParticleSystem';

interface EighthFlowerSecretProps {
  onBurst: (burst: Omit<BurstEvent, 'id'>) => void;
  onPetalsPauseChange: (paused: boolean) => void;
}

export const EighthFlowerSecret: React.FC<EighthFlowerSecretProps> = ({
  onBurst,
  onPetalsPauseChange,
}) => {
  const { state, dispatch } = useStory();
  const reducedMotion = useReducedMotion();

  // Latch whether this is a revisit so completing discovery mid-overlay doesn't reset animations
  const alreadyDiscoveredRef = useRef<boolean>(state.eighthFlowerDiscovered);
  const roseContainerRef = useRef<HTMLDivElement | null>(null);

  const [darknessVisible, setDarknessVisible] = useState<boolean>(
    alreadyDiscoveredRef.current || reducedMotion,
  );
  const [roseIlluminated, setRoseIlluminated] = useState<boolean>(
    alreadyDiscoveredRef.current || reducedMotion,
  );
  const [roseBloomed, setRoseBloomed] = useState<boolean>(
    alreadyDiscoveredRef.current || reducedMotion,
  );
  const [typingStarted, setTypingStarted] = useState<boolean>(
    alreadyDiscoveredRef.current || reducedMotion,
  );

  const fullMessage = useMemo(() => EIGHTH_FLOWER_COPY.paragraphs.join('\n\n'), []);

  const { visibleText, completed, finishImmediately } = useTypewriter({
    text: fullMessage,
    speedMs: 24,
    enabled: typingStarted,
    instant: alreadyDiscoveredRef.current || reducedMotion,
    playSound: !alreadyDiscoveredRef.current && !reducedMotion,
  });

  useEffect(() => {
    soundscape.duckMusic(0.05, 2.4);

    if (alreadyDiscoveredRef.current || reducedMotion) {
      setDarknessVisible(true);
      setRoseIlluminated(true);
      setRoseBloomed(true);
      setTypingStarted(true);
      dispatch({ type: 'COMPLETE_EIGHTH_DISCOVERY' });
      return () => {
        onPetalsPauseChange(false);
      };
    }

    // Choreography for first-time discovery:
    // 1. Fade garden into darkness & pause falling petals briefly
    onPetalsPauseChange(true);
    const rafFade = window.requestAnimationFrame(() => setDarknessVisible(true));

    // 2. Slowly illuminate the hidden crimson rose
    const tIlluminate = window.setTimeout(() => {
      setRoseIlluminated(true);
    }, 650);

    // 3. Open petals one by one with hushed chime
    const tBloom = window.setTimeout(() => {
      soundscape.playEighthRoseChime();
      setRoseBloomed(true);
    }, 1250);

    // 4. Release a small cloud of golden particles around the rose
    const tCloud = window.setTimeout(() => {
      const rect = roseContainerRef.current?.getBoundingClientRect();
      onBurst({
        x: rect ? (rect.left + rect.width / 2) / window.innerWidth : 0.5,
        y: rect ? (rect.top + rect.height * 0.4) / window.innerHeight : 0.72,
        color: '#D7B778',
        count: 26,
        gentleDrift: true,
      });
    }, 1850);

    // 5. Begin parchment typewriter message
    const tType = window.setTimeout(() => {
      setTypingStarted(true);
    }, 2500);

    // 6. Resume gentle falling petals after the brief hushed pause
    const tResumePetals = window.setTimeout(() => {
      onPetalsPauseChange(false);
    }, 4200);

    return () => {
      window.cancelAnimationFrame(rafFade);
      window.clearTimeout(tIlluminate);
      window.clearTimeout(tBloom);
      window.clearTimeout(tCloud);
      window.clearTimeout(tType);
      window.clearTimeout(tResumePetals);
      onPetalsPauseChange(false);
    };
  }, [dispatch, onBurst, onPetalsPauseChange, reducedMotion]);

  useEffect(() => {
    if (completed) {
      dispatch({ type: 'COMPLETE_EIGHTH_DISCOVERY' });
    }
  }, [completed, dispatch]);

  const handleReturn = () => {
    onPetalsPauseChange(false);
    if (state.musicEnabled) {
      soundscape.restoreMusic(2.0);
    }
    dispatch({ type: 'RETURN_FROM_EIGHTH_FLOWER' });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && completed) {
        handleReturn();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const renderedParagraphs = visibleText ? visibleText.split('\n\n') : [];

  return (
    <>
      {/* Darkness veil fading the rest of the garden away (below ParticleSystem z-30) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-25 bg-[#03040a] transition-opacity duration-[1400ms]"
        style={{ opacity: darknessVisible ? 0.94 : 0 }}
      />

      {/* Foreground dialog above particles */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="The Eighth Flower"
        className="fixed inset-0 z-40 flex h-full w-full flex-col overflow-y-auto px-4 pt-16 pb-24 sm:px-6 sm:pt-18 sm:pb-12"
      >
        <div className="my-auto mx-auto flex w-full max-w-2xl flex-col items-center">
        {/* Parchment-style secret message */}
        <div
          className="parchment-sheet relative w-full rounded-xl px-6 py-6 transition-all duration-1000 sm:px-9 sm:py-8"
          style={{
            opacity: typingStarted ? 1 : 0,
            transform: typingStarted ? 'translateY(0)' : 'translateY(10px)',
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 rounded-lg border border-[#8b6634]/25"
          />

          <div
            aria-live="polite"
            className="relative z-10 space-y-3.5 font-serif text-[1.03rem] leading-[1.72] text-[#281b16] sm:text-[1.15rem]"
          >
            {renderedParagraphs.map((para, idx) => (
              <p
                key={idx}
                className={`m-0 ${
                  idx === EIGHTH_FLOWER_COPY.paragraphs.length - 1 && completed
                    ? 'pt-1 font-semibold italic text-[#4a1826]'
                    : ''
                }`}
              >
                {para}
              </p>
            ))}
            {typingStarted && !completed && (
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-[#5e1b2d] align-middle"
              />
            )}
          </div>

          {typingStarted && !completed && (
            <div className="relative z-10 mt-4 flex justify-end">
                <button
                type="button"
                onClick={finishImmediately}
                className="cursor-pointer rounded-full border border-[#8b6634]/40 bg-[#ebd9b8]/85 px-3 py-1 font-sans text-[10px] uppercase tracking-[0.16em] text-[#402618] transition-colors hover:bg-[#dec597]"
              >
                {EIGHTH_FLOWER_COPY.skipButton}
              </button>
            </div>
          )}

          {/* Final visual title & subtitle after typing completes */}
          {completed && (
            <div className="relative z-10 mt-6 border-t border-[#8b6634]/25 pt-5 text-center">
              <h2 className="m-0 font-display text-lg tracking-[0.26em] text-[#4a1826] sm:text-xl">
                {EIGHTH_FLOWER_COPY.finalTitle}
              </h2>
              <p className="mt-1.5 mb-0 font-serif text-base italic text-[#543a27] sm:text-lg">
                {EIGHTH_FLOWER_COPY.finalSubtitle}
              </p>
            </div>
          )}
        </div>

        {/* Hidden crimson rose remaining visible beneath the text */}
        <div
          ref={roseContainerRef}
          className="mt-5 flex flex-col items-center transition-all duration-[1400ms]"
          style={{
            opacity: roseIlluminated ? 1 : 0.12,
            transform: roseIlluminated ? 'scale(1)' : 'scale(0.92)',
          }}
        >
          <div className={reducedMotion ? '' : 'float-gentle'}>
            <Flower
              species="eighth-crimson-rose"
              bloomed={roseBloomed}
              illuminated={roseIlluminated}
              interactive={false}
              size={132}
              suppressPulseRing
            />
          </div>
        </div>

        {/* Return to the garden button */}
        {completed && (
          <div className="mt-3">
            <button
              type="button"
              onClick={handleReturn}
              className="btn-subtle px-5 py-2 font-serif text-sm normal-case tracking-wide text-[#EAD4A6]"
            >
              {EIGHTH_FLOWER_COPY.returnLabel}
            </button>
          </div>
        )}
        </div>
      </div>
    </>
  );
};
