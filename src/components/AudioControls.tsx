import React from 'react';
import { Music, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { useStory } from '../state/storyContext';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const AudioControls: React.FC = () => {
  const { state, dispatch } = useStory();
  const reducedMotion = useReducedMotion();

  return (
    <div className="fixed bottom-3 right-3 z-40 flex items-center gap-1.5 sm:top-5 sm:bottom-auto sm:right-6">
      <button
        type="button"
        onClick={() => dispatch({ type: 'TOGGLE_MUSIC' })}
        aria-pressed={state.musicEnabled}
        aria-label={state.musicEnabled ? 'Mute ambient music' : 'Play ambient music'}
        className={`btn-subtle ${
          state.musicEnabled ? 'border-[#D7B778]/60 text-[#EAD4A6]' : 'text-[#E9DDE0]/60'
        }`}
      >
        <Music className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">{state.musicEnabled ? 'Music On' : 'Music Off'}</span>
      </button>

      <button
        type="button"
        onClick={() => dispatch({ type: 'TOGGLE_SFX' })}
        aria-pressed={state.sfxEnabled}
        aria-label={state.sfxEnabled ? 'Turn off sound effects' : 'Turn on sound effects'}
        className={`btn-subtle ${
          state.sfxEnabled ? 'border-[#D7B778]/60 text-[#EAD4A6]' : 'text-[#E9DDE0]/60'
        }`}
      >
        {state.sfxEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
        <span className="hidden sm:inline">{state.sfxEnabled ? 'Sound On' : 'Sound Off'}</span>
      </button>

      <button
        type="button"
        onClick={() => dispatch({ type: 'TOGGLE_REDUCED_MOTION' })}
        aria-pressed={reducedMotion}
        aria-label={reducedMotion ? 'Turn on full animations' : 'Use less motion'}
        title={reducedMotion ? 'Less motion is on' : 'Use less motion'}
        className={`btn-subtle ${
          reducedMotion ? 'border-[#D7B778]/60 text-[#EAD4A6]' : 'text-[#E9DDE0]/55'
        }`}
      >
        <Sparkles className="h-3.5 w-3.5" />
        <span className="sr-only sm:not-sr-only sm:inline">
          {reducedMotion ? 'Calm' : 'Motion'}
        </span>
      </button>
    </div>
  );
};
