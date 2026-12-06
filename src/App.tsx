import React, { useCallback, useRef, useState } from 'react';
import { StoryProvider, useStory } from './state/storyContext';
import { useReducedMotion } from './hooks/useReducedMotion';
import { AtmosphericBackdrop } from './components/AtmosphericBackdrop';
import { ParticleSystem, type BurstEvent } from './components/ParticleSystem';
import { SceneTransition } from './components/SceneTransition';
import { ChapterNav } from './components/ChapterNav';
import { AudioControls } from './components/AudioControls';
import { EighthFlowerSecret } from './components/EighthFlowerSecret';
import { Scene1Invitation } from './components/scenes/Scene1Invitation';
import { Scene2FirstFlower } from './components/scenes/Scene2FirstFlower';
import { Scene3GardenOfWishes } from './components/scenes/Scene3GardenOfWishes';
import { Scene4Letters } from './components/scenes/Scene4Letters';
import { Scene5Butterfly } from './components/scenes/Scene5Butterfly';
import { Scene6BirthdayReveal } from './components/scenes/Scene6BirthdayReveal';
import { Scene7ThousandWishes } from './components/scenes/Scene7ThousandWishes';
import { Scene8UnspokenEnding } from './components/scenes/Scene8UnspokenEnding';

const StoryStage: React.FC = () => {
  const { state } = useStory();
  const reducedMotion = useReducedMotion();
  const [burst, setBurst] = useState<BurstEvent | null>(null);
  const [endingDimmed, setEndingDimmed] = useState(false);
  const [petalsPaused, setPetalsPaused] = useState(false);
  const burstSeqRef = useRef(0);

  const handleBurst = useCallback((payload: Omit<BurstEvent, 'id'>) => {
    burstSeqRef.current += 1;
    setBurst({ ...payload, id: burstSeqRef.current });
  }, []);

  const particleConfig = (() => {
    switch (state.currentScene) {
      case 1:
        return { starDensity: 38, fireflyCount: 4, petalCount: 3, risingFireflies: false };
      case 2:
        return {
          starDensity: 60,
          fireflyCount: state.firstRoseBloomed ? 16 : 8,
          petalCount: state.firstRoseBloomed ? 8 : 4,
          risingFireflies: false,
        };
      case 3:
        return { starDensity: 70, fireflyCount: 22, petalCount: 11, risingFireflies: false };
      case 4:
        return { starDensity: 55, fireflyCount: 14, petalCount: 7, risingFireflies: false };
      case 5:
        return { starDensity: 68, fireflyCount: 24, petalCount: 10, risingFireflies: false };
      case 6:
        return { starDensity: 78, fireflyCount: 34, petalCount: 14, risingFireflies: true };
      case 7:
        return { starDensity: 90, fireflyCount: 20, petalCount: 5, risingFireflies: true };
      case 8:
        return {
          starDensity: 45,
          fireflyCount: endingDimmed ? 4 : 12,
          petalCount: endingDimmed ? 2 : 5,
          risingFireflies: false,
        };
    }
  })();

  const renderScene = () => {
    switch (state.currentScene) {
      case 1:
        return <Scene1Invitation />;
      case 2:
        return <Scene2FirstFlower onBurst={handleBurst} />;
      case 3:
        return <Scene3GardenOfWishes onBurst={handleBurst} />;
      case 4:
        return <Scene4Letters />;
      case 5:
        return <Scene5Butterfly onBurst={handleBurst} />;
      case 6:
        return <Scene6BirthdayReveal onBurst={handleBurst} />;
      case 7:
        return <Scene7ThousandWishes onBurst={handleBurst} />;
      case 8:
        return <Scene8UnspokenEnding onDimChange={setEndingDimmed} />;
    }
  };

  return (
    <main
      className={`relative h-screen w-screen overflow-hidden ${
        reducedMotion ? 'reduced-motion' : ''
      }`}
    >
      <AtmosphericBackdrop scene={state.currentScene} />

      <ParticleSystem
        starDensity={particleConfig.starDensity}
        fireflyCount={particleConfig.fireflyCount}
        petalCount={particleConfig.petalCount}
        risingFireflies={particleConfig.risingFireflies}
        pausePetals={petalsPaused}
        elevated={state.eighthFlowerActive}
        dimmed={state.currentScene === 8 && endingDimmed}
        burst={burst}
      />

      <ChapterNav />
      <AudioControls />

      <SceneTransition sceneKey={state.currentScene}>
        {renderScene()}
      </SceneTransition>

      {state.eighthFlowerActive && (
        <EighthFlowerSecret
          onBurst={handleBurst}
          onPetalsPauseChange={setPetalsPaused}
        />
      )}
    </main>
  );
};

export function App() {
  return (
    <StoryProvider>
      <StoryStage />
    </StoryProvider>
  );
}

export default App;
