import type { FlowerData, SceneMeta } from '../types/story';

export const SCENES: SceneMeta[] = [
  { id: 1, roman: 'I', title: 'The Invitation', shortTitle: 'Invitation' },
  { id: 2, roman: 'II', title: 'The First Flower', shortTitle: 'First Flower' },
  { id: 3, roman: 'III', title: 'The Garden of Wishes', shortTitle: 'The Garden' },
  { id: 4, roman: 'IV', title: 'The Letters Nobody Sent', shortTitle: 'Letters' },
  { id: 5, roman: 'V', title: 'The Butterfly', shortTitle: 'Butterfly' },
  { id: 6, roman: 'VI', title: 'Your Birthday', shortTitle: 'Birthday' },
  { id: 7, roman: 'VII', title: 'A Thousand Wishes', shortTitle: 'Stars' },
  { id: 8, roman: 'VIII', title: 'Before We Say Goodnight', shortTitle: 'Ending' },
];

export const SCENE_1_COPY = {
  eyebrow: 'December 7, 2026 · Midnight',
  title: 'The Garden of a Thousand Unspoken Words',
  subtitle: 'A quiet midnight story for Moharani',
  whisper:
    'Eight billion people. Thousands of cities. Millions of stories. And tonight, Moharani, this little story belongs to you.',
  cta: 'Enter the Garden',
};

export const SCENE_2_COPY = {
  prompt: 'Touch the rose to wake the garden.',
  tapHint: 'Tap the red bud in the moonlight',
  narratorTitle: 'Why Midnight Matters',
  monologue: [
    'I once knew an old clockmaker in Prague who refused to fix clocks that chimed at noon. He said daytime was too noisy. Everyone was rushing, talking too fast, and trying too hard to be noticed.',
    '"Midnight," he told me over a bad cup of coffee, "is the only honest hour. All the noise goes to sleep. Only the real things stay awake."',
    'Look at this rose, Moharani. It did not open for the bright afternoon sun. It waited for December seventh. It waited for you.',
  ],
  continueLabel: 'Walk Into the Garden',
};

export const FLOWERS: FlowerData[] = [
  {
    id: 'red-rose',
    name: 'Red Rose',
    latinName: 'Quiet Care & Brave Heart',
    meaning: 'Quiet Care and Brave Heart',
    accentColor: '#c9344f',
    glowColor: 'rgba(201, 52, 79, 0.45)',
    narratorTitle: 'Why the Rose Has Thorns',
    position: { x: 50, y: 40, scale: 1.06 },
    narratorStory: [
      'A man once asked me why people still give roses when everyone knows they have sharp thorns. He thought nature had made a mistake.',
      'I told him the thorns are not a mistake at all. They are there to protect something good. They make sure nobody picks the rose with careless hands.',
      'You are a little like that, Moharani. You are warm and kind, yet you know your own worth. You do not ask for loud praise. Still, people notice when you walk into a room. My wish for you is simple. May you always meet people who treat your heart gently.',
    ],
  },
  {
    id: 'white-lily',
    name: 'White Lily',
    latinName: 'Clear Mind & Calm Strength',
    meaning: 'Clear Mind and Calm Strength',
    accentColor: '#f3eef2',
    glowColor: 'rgba(233, 221, 224, 0.42)',
    narratorTitle: 'After the Storm',
    position: { x: 20, y: 28, scale: 0.96 },
    narratorStory: [
      'Many years ago, I was on a small wooden boat near Lisbon when a sudden storm hit us. The wind shouted for two hours. Then, around three in the morning, everything stopped. The dark water became as smooth as glass.',
      'In that quiet hour, my captain smiled and said, anybody can look brave on a sunny day. The real test is staying calm when the sky gets dark.',
      'I see that same calm strength in you, Moharani. Even on hard days, you keep going with grace. May this new year bring you clear skies and peaceful mornings.',
    ],
  },
  {
    id: 'pink-peony',
    name: 'Pink Peony',
    latinName: 'Gentle Heart & True Strength',
    meaning: 'Gentle Heart and True Strength',
    accentColor: '#e89bb0',
    glowColor: 'rgba(232, 155, 176, 0.42)',
    narratorTitle: 'The Strength of Being Soft',
    position: { x: 78, y: 28, scale: 0.96 },
    narratorStory: [
      'People often think soft things are weak. I once knew an old baker in Vienna who made tiny sugar cakes. Serious men in suits used to laugh at his little shop. Ten years later, he owned half the street, and those same men waited in line for his bread.',
      'Being gentle is not a weakness, Moharani. It takes real strength to stay kind in a world that can be cold and rushed.',
      'Never hide your soft heart. Your kindness makes life warmer for everyone lucky enough to stand near you.',
    ],
  },
  {
    id: 'purple-lavender',
    name: 'Purple Lavender',
    latinName: 'Restful Nights & Peaceful Thoughts',
    meaning: 'Restful Nights and Peaceful Thoughts',
    accentColor: '#a682d6',
    glowColor: 'rgba(166, 130, 214, 0.42)',
    narratorTitle: 'When the Day Ends',
    position: { x: 14, y: 69, scale: 0.94 },
    narratorStory: [
      'In a small French village, there is an old garden where workers only pick lavender in the evening. I asked an old woman why they waited all day.',
      'She laughed and said, in the hot sun, the flower is busy working. Only at night does it finally breathe out and rest.',
      'I think you carry too many worries for other people, Moharani. You try to make everyone else feel comfortable, and you forget to rest yourself. Tonight, put those heavy thoughts down. May your nights be deep, quiet, and full of easy sleep.',
    ],
  },
  {
    id: 'golden-sunflower',
    name: 'Golden Sunflower',
    latinName: 'Warm Light & Honest Joy',
    meaning: 'Warm Light and Honest Joy',
    accentColor: '#eab853',
    glowColor: 'rgba(234, 184, 83, 0.48)',
    narratorTitle: 'On Cloudy Days',
    position: { x: 85, y: 69, scale: 0.96 },
    narratorStory: [
      'Everyone knows that sunflowers turn their faces toward the sun. Most people do not know what they do on cloudy days, when there is no sun in the sky.',
      'They turn toward each other. They share whatever warmth they have left.',
      'I think that is one of the best lessons in nature. You have a quiet way of bringing light to tired rooms, Moharani. People feel better just talking to you. This year, I hope you are surrounded by good people who bring that same bright light back to you.',
    ],
  },
  {
    id: 'blue-forget-me-not',
    name: 'Blue Forget-Me-Not',
    latinName: 'Small Moments That Stay',
    meaning: 'Small Moments That Stay',
    accentColor: '#72a8e8',
    glowColor: 'rgba(114, 168, 232, 0.44)',
    narratorTitle: 'The Broken Cup',
    position: { x: 33, y: 74, scale: 0.94 },
    narratorStory: [
      'An old shopkeeper in Japan once showed me a simple tea cup. It was cracked years ago, and someone fixed the broken line with real gold. He told me the cup became more valuable after it was repaired.',
      'Life is funny like that. We rarely remember big, noisy speeches. Instead, we remember small things. A quick laugh at the wrong time. A quiet walk. A kind look that lasted one extra second.',
      'You have given more of those golden moments than you know, Moharani. None of them have been forgotten.',
    ],
  },
  {
    id: 'white-jasmine',
    name: 'White Jasmine',
    latinName: 'Quiet Magic & Sweet Memory',
    meaning: 'Quiet Magic and Sweet Memory',
    accentColor: '#f5efe6',
    glowColor: 'rgba(215, 183, 120, 0.44)',
    narratorTitle: 'The Night Flower',
    position: { x: 67, y: 74, scale: 0.95 },
    narratorStory: [
      'Night jasmine has a clever little secret. During the afternoon, it looks very small and ordinary. You could walk right past it and never look twice.',
      'Then the sun goes down, and suddenly the whole garden smells sweet. It waits for the quiet hours to show what it really is.',
      'You remind me of that flower, Moharani. You never try to be the loudest person in the room. You do not beg for attention. Yet somehow, after you leave, people still remember you. Happy birthday to someone who has real, quiet magic.',
    ],
  },
];

export const SCENE_3_COPY = {
  title: 'The Garden of Wishes',
  subtitle: 'Seven flowers are waiting in the dark. Touch each one to hear its story.',
  idleHint: 'Touch any flower bud to watch it open and read its story.',
  allOpenHint: 'Every flower is open now. You can read them again, or continue when you are ready.',
  unlockedCta: 'Read the Unsent Letters',
};

export const SCENE_4_COPY = {
  title: 'The Letters Nobody Sent',
  subtitle:
    'People do not always hold back letters because they are afraid. Sometimes they are just waiting for the right night. Open each one when you are ready.',
  narratorIntro:
    'In my life, I have read secret files, old maps, and messages sent across oceans. None of them felt as important as three simple letters written for one person.',
  remainingHint: 'Open all three letters to walk deeper into the garden.',
  continueCta: 'Follow the Night Breeze',
};

export const SCENE_5_COPY = {
  title: 'The Butterfly',
  subtitle: 'Something bright is flying through the night air. Follow it, and tap it gently.',
  narratorBefore: [
    'Scientists love to talk about the butterfly effect. They say a tiny butterfly flaps its wings in one city and starts a storm across the world.',
    'Between you and me, I think the quiet version is much better. Sometimes one small, ordinary meeting changes how you feel for a whole year. And nobody even sees it happen.',
  ],
  perchHint: 'Tap the glowing butterfly as it flies through the garden.',
  hiddenMessageTitle: 'A Quiet Thought',
  hiddenMessage: [
    'Here is a simple truth I never planned to say out loud. Before I met you, most days felt pretty much the same.',
    'Then you walked in, and without trying at all, you made the ordinary days feel worth remembering. Not with loud speeches. Just by being yourself.',
    'Whatever this new year brings you, Moharani, I hope you always know one thing. There is someone who notices your small wins, respects your quiet strength, and is truly glad you are in this world.',
  ],
  continueCta: 'Step Into the Moonlight',
};

export const SCENE_6_COPY = {
  eyebrow: 'December 7, 2026',
  headline: 'HAPPY BIRTHDAY, MOHARANI',
  beforeBlow:
    'Seven candles, one for each flower that opened tonight. Make a wish, a big one if you want, and blow out the lights.',
  lightingLabel: 'Lighting the Seven Candles...',
  blowButton: 'Make a Wish and Blow Out the Candles',
  toastEyebrow: 'A Birthday Wish',
  afterBlowNarrator: [
    'Old sailors used to say that if you speak your wish out loud, the wind steals it. So they always kept their best wishes quiet and sent them up with candle smoke instead.',
    'Happy birthday, Moharani. May this year bring you easy laughter, good health, warm mornings, and moments that make you smile when nobody is watching.',
  ],
  continueCta: 'Look Up at the Sky',
};

export const SCENE_7_COPY = {
  title: 'A Thousand Wishes',
  subtitle: 'Touch the bright stars in the sky to connect the light written for you.',
  narratorBefore:
    'People who draw star maps always name the sky after kings and old stories. I think it is much nicer to write your name in the stars instead.',
  narratorComplete:
    'Every star you touched holds a quiet wish for your year ahead. Together, they spell out the only name this night sky needed to learn.',
  allLitWhisper: 'A thousand quiet wishes, shining across your sky.',
  continueCta: 'Walk to the End of the Path',
};

export const SCENE_8_COPY = {
  monologue: [
    'Sit with me for just one more minute, Moharani. Every good story needs a quiet ending.',
    'I once knew an old gardener in a small town by the sea. He spent forty years growing hundreds of flowers. Every morning, before the town woke up, he walked between them with an old wooden watering can.',
    'One day, a young visitor asked him, "After forty years, which flower is your favourite?"',
    'The old man smiled. He did not point to the biggest flower or the brightest one. He pointed to a small blossom growing quietly beside the stone wall. "That one," he said. "Because it never asked to be the centre of attention. It just made the whole corner better by being there."',
    'I think about that old man often, Moharani. Life is full of loud things that ask us to look at them. Yet the best things are usually the quiet ones. A good friend. An honest smile. Someone who makes a room feel kinder just by sitting in it.',
    'You are one of those rare people. Take good care of your heart this year. Do not rush, and never forget how much you matter.',
  ],
  finalLine: 'For Moharani. With a thousand unspoken wishes.',
  dateStamp: 'December 7, 2026',
  skipButton: 'Read the Ending',
  revisitButton: 'Return to the Garden',
  replayButton: 'Start From the Beginning',
};

export const EIGHTH_FLOWER_COPY = {
  paragraphs: [
    'You found seven flowers, Moharani. But there was always one more.',
    'This last flower is a little different.',
    'You see, not everything beautiful needs to be seen by everyone. Some things are quiet. Some things stay hidden. And some things are special simply because they exist.',
    'People spend so much time looking for big moments. They forget the small ones. A smile. A kind word. A little thought about someone.',
    'I think those things matter too.',
    'Some flowers bloom for everyone to see. Others bloom quietly, without asking for anything.',
    'This one is yours, Moharani.',
  ],
  finalTitle: 'THE EIGHTH FLOWER',
  finalSubtitle: 'For all the things I could not put into words.',
  skipButton: 'Show the full message',
  returnLabel: 'Return to the garden',
};
