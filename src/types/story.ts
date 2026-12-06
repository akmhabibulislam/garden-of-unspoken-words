export type SceneId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type FlowerSpecies =
  | 'red-rose'
  | 'white-lily'
  | 'pink-peony'
  | 'purple-lavender'
  | 'golden-sunflower'
  | 'blue-forget-me-not'
  | 'white-jasmine';

export type VisualFlowerSpecies = FlowerSpecies | 'eighth-crimson-rose';

export interface FlowerData {
  id: FlowerSpecies;
  name: string;
  latinName: string;
  meaning: string;
  accentColor: string;
  glowColor: string;
  narratorTitle: string;
  narratorStory: string[];
  /** Position percentages inside the garden clearing (desktop layout) */
  position: {
    x: number;
    y: number;
    scale: number;
  };
}

export type LetterId = 'remember' | 'negotiation' | 'unsaid';

export interface LetterData {
  id: LetterId;
  title: string;
  subtitle: string;
  waxMark: string;
  sealColor: string;
  dateLine: string;
  salutation: string;
  paragraphs: string[];
  signOff: string;
  narratorNote: string;
}

export interface ConstellationStar {
  id: string;
  letter: string;
  /** Normalized 0-100 coordinates inside the constellation SVG canvas */
  x: number;
  y: number;
  wish: string;
  isAnchor?: boolean;
}

export interface ConstellationEdge {
  from: string;
  to: string;
}

export interface SceneMeta {
  id: SceneId;
  roman: string;
  title: string;
  shortTitle: string;
}
