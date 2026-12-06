import type { ConstellationEdge, ConstellationStar } from '../types/story';

/**
 * Coordinates (0-100 SVG viewBox) forming "M O H A R A N I" across the night sky.
 * Each star holds a unique, simple birthday wish.
 */
export const CONSTELLATION_STARS: ConstellationStar[] = [
  // M (x: 4 - 13)
  { id: 'M1', letter: 'M', x: 5, y: 62, wish: 'May you find the courage to start what excites you.', isAnchor: true },
  { id: 'M2', letter: 'M', x: 5.5, y: 36, wish: 'May your mornings start slowly and peacefully.' },
  { id: 'M3', letter: 'M', x: 9.2, y: 50, wish: 'May real laughter surprise you on normal days.', isAnchor: true },
  { id: 'M4', letter: 'M', x: 13, y: 36, wish: 'May you always be gentle with yourself.' },
  { id: 'M5', letter: 'M', x: 13.5, y: 62, wish: 'May your quiet strength carry you far.' },

  // O (x: 17 - 25)
  { id: 'O1', letter: 'O', x: 21, y: 36, wish: 'May good health stay with you every season.', isAnchor: true },
  { id: 'O2', letter: 'O', x: 17.5, y: 49, wish: 'May true friends stay close when life gets busy.' },
  { id: 'O3', letter: 'O', x: 21, y: 62, wish: 'May your heart stay calm even on stormy days.', isAnchor: true },
  { id: 'O4', letter: 'O', x: 24.5, y: 49, wish: 'May small daily joys always find you.' },

  // H (x: 29 - 37)
  { id: 'H1', letter: 'H', x: 29.5, y: 36, wish: 'May you always feel safe and understood.', isAnchor: true },
  { id: 'H2', letter: 'H', x: 29.5, y: 49, wish: 'May warm tea and good books fill your winter nights.' },
  { id: 'H3', letter: 'H', x: 29.5, y: 62, wish: 'May your hard work bring proud results.' },
  { id: 'H4', letter: 'H', x: 36.5, y: 36, wish: 'May people always speak honestly and kindly to you.' },
  { id: 'H5', letter: 'H', x: 36.5, y: 49, wish: 'May someone steady always hold your hand when needed.', isAnchor: true },
  { id: 'H6', letter: 'H', x: 36.5, y: 62, wish: 'May your favorite dreams slowly come true.' },

  // A (x: 41 - 49)
  { id: 'A1', letter: 'A', x: 41.5, y: 62, wish: 'May good music follow you everywhere you go.' },
  { id: 'A2', letter: 'A', x: 43.3, y: 49, wish: 'May patience bring you the best answers.' },
  { id: 'A3', letter: 'A', x: 45, y: 36, wish: 'May this year be brighter than the last one.', isAnchor: true },
  { id: 'A4', letter: 'A', x: 46.7, y: 49, wish: 'May you collect memories worth keeping forever.' },
  { id: 'A5', letter: 'A', x: 48.5, y: 62, wish: 'May happiness come to you without any worry.' },

  // R (x: 53 - 61)
  { id: 'R1', letter: 'R', x: 53.5, y: 62, wish: 'May your table always have good stories and warm light.' },
  { id: 'R2', letter: 'R', x: 53.5, y: 49, wish: 'May brave choices open new doors for you.' },
  { id: 'R3', letter: 'R', x: 53.5, y: 36, wish: 'May your curiosity never fade.', isAnchor: true },
  { id: 'R4', letter: 'R', x: 59.8, y: 40.5, wish: 'May you see new places that take your breath away.' },
  { id: 'R5', letter: 'R', x: 59.8, y: 49, wish: 'May you feel proud of how far you have come.' },
  { id: 'R6', letter: 'R', x: 60.5, y: 62, wish: 'May lucky moments meet you on ordinary streets.', isAnchor: true },

  // A (x: 65 - 73)
  { id: 'A2_1', letter: 'A', x: 65, y: 62, wish: 'May your evenings feel soft and unhurried.' },
  { id: 'A2_2', letter: 'A', x: 66.8, y: 49, wish: 'May you receive the same respect you give to others.' },
  { id: 'A2_3', letter: 'A', x: 68.5, y: 36, wish: 'May your heart stay light enough to dance.', isAnchor: true },
  { id: 'A2_4', letter: 'A', x: 70.2, y: 49, wish: 'May home always feel peaceful when you walk in.' },
  { id: 'A2_5', letter: 'A', x: 72, y: 62, wish: 'May every month bring one lovely surprise.' },

  // N (x: 76.5 - 84.5)
  { id: 'N1', letter: 'N', x: 77, y: 62, wish: 'May gentle rain cool your quiet afternoons.' },
  { id: 'N2', letter: 'N', x: 77, y: 36, wish: 'May wisdom and kindness walk with you.', isAnchor: true },
  { id: 'N3', letter: 'N', x: 84, y: 62, wish: 'May you never have to shrink yourself to fit in.' },
  { id: 'N4', letter: 'N', x: 84, y: 36, wish: 'May good news arrive right when you need it.' },

  // I (x: 89 - 95)
  { id: 'I1', letter: 'I', x: 89.5, y: 36, wish: 'May your quietest hopes find open doors.' },
  { id: 'I2', letter: 'I', x: 92.2, y: 36, wish: 'May your light shine brightly, Moharani.', isAnchor: true },
  { id: 'I3', letter: 'I', x: 95, y: 36, wish: 'Happy birthday on December seventh.' },
  { id: 'I4', letter: 'I', x: 92.2, y: 62, wish: 'May you never forget how special you are.' },
  { id: 'I5', letter: 'I', x: 89.5, y: 62, wish: 'May sleep come easily to you every night.' },
  { id: 'I6', letter: 'I', x: 95, y: 62, wish: 'May tomorrow always feel hopeful and bright.' },
];

export const CONSTELLATION_EDGES: ConstellationEdge[] = [
  // M
  { from: 'M1', to: 'M2' },
  { from: 'M2', to: 'M3' },
  { from: 'M3', to: 'M4' },
  { from: 'M4', to: 'M5' },
  // O
  { from: 'O1', to: 'O2' },
  { from: 'O2', to: 'O3' },
  { from: 'O3', to: 'O4' },
  { from: 'O4', to: 'O1' },
  // H
  { from: 'H1', to: 'H2' },
  { from: 'H2', to: 'H3' },
  { from: 'H2', to: 'H5' },
  { from: 'H4', to: 'H5' },
  { from: 'H5', to: 'H6' },
  // A1
  { from: 'A1', to: 'A2' },
  { from: 'A2', to: 'A3' },
  { from: 'A3', to: 'A4' },
  { from: 'A4', to: 'A5' },
  { from: 'A2', to: 'A4' },
  // R
  { from: 'R1', to: 'R2' },
  { from: 'R2', to: 'R3' },
  { from: 'R3', to: 'R4' },
  { from: 'R4', to: 'R5' },
  { from: 'R5', to: 'R2' },
  { from: 'R5', to: 'R6' },
  // A2
  { from: 'A2_1', to: 'A2_2' },
  { from: 'A2_2', to: 'A2_3' },
  { from: 'A2_3', to: 'A2_4' },
  { from: 'A2_4', to: 'A2_5' },
  { from: 'A2_2', to: 'A2_4' },
  // N
  { from: 'N1', to: 'N2' },
  { from: 'N2', to: 'N3' },
  { from: 'N3', to: 'N4' },
  // I
  { from: 'I1', to: 'I2' },
  { from: 'I2', to: 'I3' },
  { from: 'I2', to: 'I4' },
  { from: 'I5', to: 'I4' },
  { from: 'I4', to: 'I6' },
];

export const FLOATING_WISHES: string[] = [
  'Peace in your quiet hours',
  'Laughter that comes easily',
  'Strength for any hard morning',
  'Friends who truly listen',
  'Warm sunlight on cold days',
  'Dreams that slowly come true',
  'Kindness returned ten times over',
  'A year you will always remember',
];
