export const LANDING_CONFIGS = {
  '3d-browser-games': {
    title: '3D Browser Games',
    eyebrow: 'Play in GameHub',
    description: 'Play free 3D racing, flight, and exploration games directly in the GameHub browser player.',
    filter: (game) => game.categories.includes('3d') && game.status === 'available',
  },
  'free-browser-games': {
    title: 'Free Browser Games',
    eyebrow: 'Instant Play · Zero Install',
    description:
      'Play verified HTML5 and WebGL browser games instantly on desktop or mobile with zero downloads.',
    filter: (g) => g.platforms.includes('browser') && g.status === 'available',
  },
  'online-racing-games': {
    title: 'Online Racing Games',
    eyebrow: 'High-Speed Tracks',
    description:
      'Discover arcade and street racing games playable in your browser or available for PC download.',
    filter: (g) => g.categories.includes('racing'),
  },
  'online-puzzle-games': {
    title: 'Online Puzzle Games',
    eyebrow: 'Logic & Strategy',
    description:
      'Challenge your mind with classic and modern puzzle games built for instant browser play.',
    filter: (g) => g.categories.includes('strategy') || g.genre.toLowerCase().includes('puzzle'),
  },
  'free-arcade-games': {
    title: 'Free Arcade Games',
    eyebrow: 'Classic & Neon Action',
    description:
      'Jump into fast-paced arcade and space shooter titles directly in your browser.',
    filter: (g) => g.categories.includes('action') && g.platforms.includes('browser'),
  },
  'free-pc-games': {
    title: 'Free PC Games',
    eyebrow: 'Official Free-to-Play',
    description:
      'Explore authorized free-to-play PC games linked directly to official publisher storefronts.',
    filter: (g) => g.platforms.includes('pc') && g.tags.includes('Free to Play'),
  },
  'new-indie-games': {
    title: 'New Indie Games',
    eyebrow: 'Independent Studios',
    description:
      'Curated indie games across browser and PC, highlighting original mechanics and handcrafted worlds.',
    filter: (g) => g.categories.includes('indie'),
  },
};

