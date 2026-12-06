import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { FLOWERS } from '../data/narrative';
import type { FlowerSpecies, LetterId, SceneId } from '../types/story';
import { soundscape } from '../audio/soundscape';

const SESSION_KEY = 'garden_unspoken_words_session_v1';

interface StoryState {
  currentScene: SceneId;
  highestUnlockedScene: SceneId;
  firstRoseBloomed: boolean;
  bloomedFlowers: FlowerSpecies[];
  activeFlower: FlowerSpecies | null;
  openedLetters: LetterId[];
  activeLetter: LetterId | null;
  butterflyRevealed: boolean;
  candlesBlownOut: boolean;
  litAnchorStars: string[];
  reachedEnding: boolean;
  eighthFlowerDiscovered: boolean;
  eighthFlowerActive: boolean;
  musicEnabled: boolean;
  sfxEnabled: boolean;
  reducedMotionOverride: boolean | null;
}

type StoryAction =
  | { type: 'GO_TO_SCENE'; scene: SceneId }
  | { type: 'UNLOCK_AND_GO'; scene: SceneId }
  | { type: 'BLOOM_FIRST_ROSE' }
  | { type: 'BLOOM_FLOWER'; flower: FlowerSpecies }
  | { type: 'SELECT_FLOWER'; flower: FlowerSpecies | null }
  | { type: 'OPEN_LETTER'; letter: LetterId }
  | { type: 'CLOSE_LETTER' }
  | { type: 'REVEAL_BUTTERFLY' }
  | { type: 'BLOW_CANDLES' }
  | { type: 'LIGHT_STAR'; starId: string }
  | { type: 'LIGHT_ALL_STARS'; starIds: string[] }
  | { type: 'MARK_ENDING_REACHED' }
  | { type: 'OPEN_EIGHTH_FLOWER' }
  | { type: 'COMPLETE_EIGHTH_DISCOVERY' }
  | { type: 'RETURN_FROM_EIGHTH_FLOWER' }
  | { type: 'TOGGLE_MUSIC'; force?: boolean }
  | { type: 'TOGGLE_SFX'; force?: boolean }
  | { type: 'TOGGLE_REDUCED_MOTION' }
  | { type: 'REPLAY_STORY' };

const defaultState: StoryState = {
  currentScene: 1,
  highestUnlockedScene: 1,
  firstRoseBloomed: false,
  bloomedFlowers: [],
  activeFlower: null,
  openedLetters: [],
  activeLetter: null,
  butterflyRevealed: false,
  candlesBlownOut: false,
  litAnchorStars: [],
  reachedEnding: false,
  eighthFlowerDiscovered: false,
  eighthFlowerActive: false,
  musicEnabled: false,
  sfxEnabled: true,
  reducedMotionOverride: null,
};

function loadSessionState(): StoryState {
  if (typeof window === 'undefined') return defaultState;
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<StoryState>;
    return {
      ...defaultState,
      ...parsed,
      // Never autoplay music on reload, and never trap an active modal/overlay
      musicEnabled: false,
      eighthFlowerActive: false,
      activeFlower: null,
      activeLetter: null,
    };
  } catch {
    return defaultState;
  }
}

export function isEighthFlowerUnlocked(state: StoryState): boolean {
  return state.bloomedFlowers.length >= FLOWERS.length && state.reachedEnding;
}

function storyReducer(state: StoryState, action: StoryAction): StoryState {
  switch (action.type) {
    case 'GO_TO_SCENE':
      if (action.scene > state.highestUnlockedScene) return state;
      return {
        ...state,
        currentScene: action.scene,
        activeFlower: null,
        activeLetter: null,
        eighthFlowerActive: false,
        reachedEnding: state.reachedEnding || action.scene === 8,
      };
    case 'UNLOCK_AND_GO':
      return {
        ...state,
        currentScene: action.scene,
        highestUnlockedScene: Math.max(state.highestUnlockedScene, action.scene) as SceneId,
        activeFlower: null,
        activeLetter: null,
        eighthFlowerActive: false,
        reachedEnding: state.reachedEnding || action.scene === 8,
      };
    case 'BLOOM_FIRST_ROSE':
      return {
        ...state,
        firstRoseBloomed: true,
      };
    case 'BLOOM_FLOWER': {
      const exists = state.bloomedFlowers.includes(action.flower);
      return {
        ...state,
        bloomedFlowers: exists ? state.bloomedFlowers : [...state.bloomedFlowers, action.flower],
        activeFlower: action.flower,
      };
    }
    case 'SELECT_FLOWER':
      return { ...state, activeFlower: action.flower };
    case 'OPEN_LETTER': {
      const exists = state.openedLetters.includes(action.letter);
      return {
        ...state,
        openedLetters: exists ? state.openedLetters : [...state.openedLetters, action.letter],
        activeLetter: action.letter,
      };
    }
    case 'CLOSE_LETTER':
      return { ...state, activeLetter: null };
    case 'REVEAL_BUTTERFLY':
      return { ...state, butterflyRevealed: true };
    case 'BLOW_CANDLES':
      return { ...state, candlesBlownOut: true };
    case 'LIGHT_STAR':
      if (state.litAnchorStars.includes(action.starId)) return state;
      return {
        ...state,
        litAnchorStars: [...state.litAnchorStars, action.starId],
      };
    case 'LIGHT_ALL_STARS':
      return {
        ...state,
        litAnchorStars: action.starIds,
      };
    case 'MARK_ENDING_REACHED':
      if (state.reachedEnding) return state;
      return { ...state, reachedEnding: true };
    case 'OPEN_EIGHTH_FLOWER':
      if (!isEighthFlowerUnlocked(state) || state.eighthFlowerActive) return state;
      return {
        ...state,
        activeFlower: null,
        eighthFlowerActive: true,
      };
    case 'COMPLETE_EIGHTH_DISCOVERY':
      if (state.eighthFlowerDiscovered) return state;
      return {
        ...state,
        eighthFlowerDiscovered: true,
      };
    case 'RETURN_FROM_EIGHTH_FLOWER':
      return {
        ...state,
        currentScene: 3,
        activeFlower: null,
        eighthFlowerActive: false,
      };
    case 'TOGGLE_MUSIC': {
      const next = action.force !== undefined ? action.force : !state.musicEnabled;
      return { ...state, musicEnabled: next };
    }
    case 'TOGGLE_SFX': {
      const next = action.force !== undefined ? action.force : !state.sfxEnabled;
      return { ...state, sfxEnabled: next };
    }
    case 'TOGGLE_REDUCED_MOTION':
      return {
        ...state,
        reducedMotionOverride: state.reducedMotionOverride === null ? true : !state.reducedMotionOverride,
      };
    case 'REPLAY_STORY':
      try {
        window.sessionStorage.removeItem(SESSION_KEY);
      } catch {
        // Ignore storage restrictions
      }
      return {
        ...defaultState,
        musicEnabled: state.musicEnabled,
        sfxEnabled: state.sfxEnabled,
        reducedMotionOverride: state.reducedMotionOverride,
      };
    default:
      return state;
  }
}

interface StoryContextValue {
  state: StoryState;
  dispatch: React.Dispatch<StoryAction>;
  enterGarden: () => void;
  eighthFlowerUnlocked: boolean;
}

const StoryContext = createContext<StoryContextValue | null>(null);

export const StoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(storyReducer, undefined, loadSessionState);

  useEffect(() => {
    try {
      const toPersist: Partial<StoryState> = {
        currentScene: state.currentScene,
        highestUnlockedScene: state.highestUnlockedScene,
        firstRoseBloomed: state.firstRoseBloomed,
        bloomedFlowers: state.bloomedFlowers,
        openedLetters: state.openedLetters,
        butterflyRevealed: state.butterflyRevealed,
        candlesBlownOut: state.candlesBlownOut,
        litAnchorStars: state.litAnchorStars,
        reachedEnding: state.reachedEnding,
        eighthFlowerDiscovered: state.eighthFlowerDiscovered,
        sfxEnabled: state.sfxEnabled,
        reducedMotionOverride: state.reducedMotionOverride,
      };
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(toPersist));
    } catch {
      // Ignore storage restrictions
    }
  }, [state]);

  useEffect(() => {
    soundscape.setSfxEnabled(state.sfxEnabled);
  }, [state.sfxEnabled]);

  useEffect(() => {
    if (state.musicEnabled) {
      if (!soundscape.isPlaying() && (state.currentScene !== 8 || !state.reachedEnding)) {
        soundscape.startMusic();
      }
    } else {
      soundscape.stopMusic(1.0);
    }
  }, [state.musicEnabled, state.currentScene, state.reachedEnding]);

  const enterGarden = () => {
    // User gesture unlocks Web Audio cleanly
    soundscape.setSfxEnabled(state.sfxEnabled);
    dispatch({ type: 'TOGGLE_MUSIC', force: true });
    if (state.sfxEnabled) {
      soundscape.playBloom();
    }
    dispatch({ type: 'UNLOCK_AND_GO', scene: 2 });
  };

  const eighthFlowerUnlocked = isEighthFlowerUnlocked(state);

  return (
    <StoryContext.Provider value={{ state, dispatch, enterGarden, eighthFlowerUnlocked }}>
      {children}
    </StoryContext.Provider>
  );
};

export function useStory(): StoryContextValue {
  const ctx = useContext(StoryContext);
  if (!ctx) {
    throw new Error('useStory must be used within a StoryProvider');
  }
  return ctx;
}
