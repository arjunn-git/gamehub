import { PUBLISHED_GAMES } from './publishedGames.js';

/**
 * GAMEHUB Master Game Catalogue
 * ─────────────────────────────
 * Structured data for all platform titles.
 * Each entry supports Browser, PC Download, and Cloud Gaming tiers.
 *
 * gameType values: 'browser' | 'pc' | 'cloud' | 'browser+pc' | 'browser+pc+cloud'
 * status values: 'available' | 'coming-soon' | 'beta'
 *
 * Browser games use real, freely-available HTML5 games hosted on itch.io or similar.
 * PC games link to official / free distribution pages.
 * No copyrighted commercial games are hosted directly.
 */

// ─── CATEGORIES ────────────────────────────────────────────────────────────────

export const CATEGORIES = [
  { id: 'all',       label: 'All Games',    icon: '◈' },
  { id: 'browser',   label: 'Browser Games', icon: '⬡' },
  { id: 'action',    label: 'Action',       icon: '⚡' },
  { id: 'adventure', label: 'Adventure',    icon: '🗺' },
  { id: 'racing',    label: 'Racing',       icon: '◎' },
  { id: 'shooting',  label: 'Shooting',     icon: '◉' },
  { id: 'strategy',  label: 'Strategy',     icon: '◆' },
  { id: 'indie',     label: 'Indie Games',  icon: '✦' },
  { id: 'pc',        label: 'PC Downloads', icon: '⬇' },
  { id: 'cloud',     label: 'Cloud Gaming', icon: '☁' },
];

export const PLATFORMS = [
  { id: 'all',     label: 'All Platforms' },
  { id: 'browser', label: 'Browser'       },
  { id: 'pc',      label: 'PC Download'   },
  { id: 'cloud',   label: 'Cloud Gaming'  },
  { id: 'ps5', label: 'PlayStation 5' },
  { id: 'xbox-series', label: 'Xbox Series X|S' },
];

export const SORT_OPTIONS = [
  { id: 'featured',  label: 'Featured'    },
  { id: 'newest',    label: 'Newest'      },
  { id: 'az',        label: 'A → Z'       },
  { id: 'rating',    label: 'Top Rated'   },
];

// ─── GAME CATALOGUE ────────────────────────────────────────────────────────────

const BASE = import.meta.env?.BASE_URL || '/';

export const GAMES = [

  // ── FLAGSHIP 3D BROWSER GAME ───────────────────────────────────────────────

  {
    id: 'prism-run',
    title: 'PRISM RUN',
    shortTitle: 'Prism Run',
    genre: '3D Hovercraft Time Trial',
    categories: ['browser', 'racing', 'action', 'indie'],
    developer: 'GAMEHUB',
    publisher: 'GAMEHUB',
    releaseYear: 2026,
    rating: null,
    status: 'available',
    platforms: ['browser'],
    gameType: 'browser',
    accent: '#a8ff72',
    secondaryAccent: '#38dcff',
    artStyle: 'velocity',
    media: { banner: `${BASE}images/games/prism-run.jpg`, source: 'GAMEHUB Gameplay' },
    tagline: 'Pilot a hovercraft through a neon slalom and beat your best run.',
    description: 'Switch lanes to clear eighteen gates in a 3D hovercraft time trial. Boost for a faster time, but leave enough room to line up the next gate. Your best run is saved in this browser.',
    browserLaunchUrl: '/play/prism-run',
    launchType: 'embedded',
    controls: ['Left / Right or A / D to switch lanes', 'Hold Space to boost', 'Use the on-screen buttons on touch devices'],
    screenshots: [],
    tags: ['Free', '3D Racing', 'Time Trial'],
    features: ['18-Gate Course', 'Personal Best', 'Keyboard and Touch Controls'],
  },

  {
    id: 'neon-pursuit',
    title: 'NEON PURSUIT',
    shortTitle: 'Neon Pursuit',
    genre: '3D Open-World Racing',
    categories: ['browser', 'racing', 'action', 'indie'],
    developer: 'GAMEHUB Engine Lab',
    publisher: 'GAMEHUB',
    releaseYear: 2026,
    rating: 96,
    status: 'available',
    platforms: ['browser'],
    gameType: 'browser',
    accent: '#00f0ff',
    secondaryAccent: '#8b5cf6',
    artStyle: 'velocity',
    media: {
      banner: `${BASE}images/games/aether-drift-micro.jpg`,
      cover: `${BASE}images/games/aether-drift-micro.jpg`,
      source: 'GAMEHUB Engine Lab',
      license: 'Original GAMEHUB 3D Build (MIT)',
    },
    tagline: 'Flagship 3D open-world street racer with real-time physics, traffic, and Web Audio engine synth.',
    description:
      'Drive an original cyber-sports coupe through a 3D neon metropolis. Features real-time vehicle physics, handbrake drifting, AI traffic, 6-checkpoint circuit racing, 3 camera views, gamepad support, and procedural Web Audio sound.',
    screenshots: [],
    browserLaunchUrl: '/play/neon-pursuit',
    launchType: 'embedded',
    license: 'Original GAMEHUB 3D Build (MIT)',
    controls: [
      'W / Arrow Up: Accelerate',
      'S / Arrow Down: Brake / Reverse',
      'A / D or Left / Right: Steer',
      'Space: Handbrake Drift',
      'C: Switch Camera (Chase / Hood / Cinematic)',
      'P / Esc: Pause · R: Restart',
    ],
    tags: ['3D Racing', 'Flagship', 'Open World', 'Gamepad', 'Playable Now'],
    features: ['Three.js 3D City', 'Real-Time Physics', '3 Camera Views', 'Web Audio Synth'],
    downloadInfo: null,
    cloudInfo: null,
  },

  // ── BROWSER GAMES (Genuinely Playable Original HTML5 Builds) ───────────────

  {
    id: 'aether-drift-micro',
    title: 'AETHER DRIFT: MICRO',
    shortTitle: 'Aether Drift',
    genre: 'Arcade Racing',
    categories: ['browser', 'racing', 'action', 'indie'],
    developer: 'GAMEHUB Originals',
    publisher: 'GAMEHUB',
    releaseYear: 2026,
    rating: 90,
    status: 'available',
    platforms: ['browser'],
    gameType: 'browser',
    accent: '#00f0ff',
    secondaryAccent: '#8b5cf6',
    artStyle: 'velocity',
    media: {
      banner: `${BASE}images/games/aether-drift-micro.jpg`,
      cover: `${BASE}images/games/aether-drift-micro.jpg`,
      source: 'GAMEHUB Originals',
      license: 'Original GAMEHUB Asset (MIT)',
    },
    tagline: 'High-speed neon lane-dodging racer built natively for instant browser play.',
    description:
      'Weave through escalating cyber-traffic at supersonic speeds. Original HTML5 Canvas build engineered for zero-latency keyboard and touch response.',
    screenshots: [],
    browserLaunchUrl: '/play/aether-drift-micro',
    launchType: 'embedded',
    license: 'Original GAMEHUB Build (MIT)',
    controls: ['Arrow Left / Right or A / D: Switch Lanes', 'Tap Left / Right (Mobile): Switch Lanes', 'Space / Enter: Restart after crash'],
    tags: ['Playable Now', 'Racing', 'Arcade', 'Original'],
    features: ['Instant Play', 'Zero Install', 'Keyboard & Touch', '60 FPS Canvas'],
    downloadInfo: null,
    cloudInfo: null,
  },

  {
    id: 'void-runner',
    title: 'VOID RUNNER',
    shortTitle: 'Void Runner',
    genre: 'Cyber Platformer',
    categories: ['browser', 'action', 'adventure', 'indie'],
    developer: 'GAMEHUB Originals',
    publisher: 'GAMEHUB',
    releaseYear: 2026,
    rating: 89,
    status: 'available',
    platforms: ['browser'],
    gameType: 'browser',
    accent: '#00f0ff',
    secondaryAccent: '#0070f3',
    artStyle: 'orbital',
    media: {
      banner: `${BASE}images/games/void-runner.jpg`,
      cover: `${BASE}images/games/void-runner.jpg`,
      source: 'GAMEHUB Originals',
      license: 'Original GAMEHUB Asset (MIT)',
    },
    tagline: 'Leap across suspended obsidian platforms as velocity accelerates.',
    description:
      'An endless precision platformer set above the orbital abyss. Time your jumps across procedurally generated cyber-platforms.',
    screenshots: [],
    browserLaunchUrl: '/play/void-runner',
    launchType: 'embedded',
    license: 'Original GAMEHUB Build (MIT)',
    controls: ['Space / Arrow Up / W: Jump', 'Tap Canvas (Mobile): Jump'],
    tags: ['Playable Now', 'Platformer', 'Indie', 'Original'],
    features: ['Instant Play', 'Procedural Platforms', 'Keyboard & Touch'],
    downloadInfo: null,
    cloudInfo: null,
  },

  {
    id: 'orbital-breaker',
    title: 'ORBITAL BREAKER',
    shortTitle: 'Orbital Breaker',
    genre: 'Neon Arcade',
    categories: ['browser', 'action', 'indie'],
    developer: 'GAMEHUB Originals',
    publisher: 'GAMEHUB',
    releaseYear: 2026,
    rating: 88,
    status: 'available',
    platforms: ['browser'],
    gameType: 'browser',
    accent: '#8b5cf6',
    secondaryAccent: '#00f0ff',
    artStyle: 'horizon',
    media: {
      banner: `${BASE}images/games/orbital-breaker.jpg`,
      cover: `${BASE}images/games/orbital-breaker.jpg`,
      source: 'GAMEHUB Originals',
      license: 'Original GAMEHUB Asset (MIT)',
    },
    tagline: 'Classic brick-breaker reimagined with neon physics and precision deflection.',
    description:
      'Deflect the plasma orb to shatter all orbital energy blocks. Supports smooth mouse tracking, keyboard arrows, and touch.',
    screenshots: [],
    browserLaunchUrl: '/play/orbital-breaker',
    launchType: 'embedded',
    license: 'Original GAMEHUB Build (MIT)',
    controls: ['Mouse / Touch: Move Paddle', 'Arrow Left / Right or A / D: Move Paddle'],
    tags: ['Playable Now', 'Arcade', 'Classic', 'Original'],
    features: ['Instant Play', 'Mouse & Keyboard', 'Zero Install'],
    downloadInfo: null,
    cloudInfo: null,
  },

  {
    id: 'starlight-vanguard',
    title: 'STARLIGHT VANGUARD',
    shortTitle: 'Starlight',
    genre: 'Space Shooter',
    categories: ['browser', 'shooting', 'action', 'indie'],
    developer: 'GAMEHUB Originals',
    publisher: 'GAMEHUB',
    releaseYear: 2026,
    rating: 92,
    status: 'available',
    platforms: ['browser'],
    gameType: 'browser',
    accent: '#00f0ff',
    secondaryAccent: '#f43f5e',
    artStyle: 'orbital',
    media: {
      banner: `${BASE}images/games/starlight-vanguard.jpg`,
      cover: `${BASE}images/games/starlight-vanguard.jpg`,
      source: 'GAMEHUB Originals',
      license: 'Original GAMEHUB Asset (MIT)',
    },
    tagline: 'Defend the orbital perimeter against incoming crimson drone squadrons.',
    description:
      'Fast-paced vertical space shooter with auto-fire plasma cannons, escalating enemy waves, and responsive mouse/keyboard flight.',
    screenshots: [],
    browserLaunchUrl: '/play/starlight-vanguard',
    launchType: 'embedded',
    license: 'Original GAMEHUB Build (MIT)',
    controls: ['Arrow Left / Right or A / D: Steer Ship', 'Mouse / Touch: Direct Flight', 'Auto-Fire Active'],
    tags: ['Playable Now', 'Space Shooter', 'Action', 'Original'],
    features: ['Instant Play', 'Auto-Fire', 'Escalating Waves'],
    downloadInfo: null,
    cloudInfo: null,
  },

  {
    id: 'krunker',
    title: 'KRUNKER.IO',
    shortTitle: 'Krunker',
    genre: 'FPS Shooter',
    categories: ['browser', 'shooting', 'action'],
    developer: 'FRVR',
    publisher: 'FRVR',
    releaseYear: 2018,
    rating: 92,
    status: 'available',

    // Platform support
    platforms: ['browser'],
    gameType: 'browser',

    // Visual identity
    accent: '#00f0ff',
    secondaryAccent: '#0070f3',
    artStyle: 'orbital',
    media: {
      banner: `${BASE}images/games/void-runner.jpg`,
      cover: `${BASE}images/games/void-runner.jpg`,
      source: 'GAMEHUB Originals',
      license: 'Original GAMEHUB Asset (MIT)',
    },

    // Content
    tagline: 'Pixel-art browser FPS with global competitive multiplayer.',
    description:
      'Krunker is a fast-paced, free-to-play browser-based first-person shooter. Jump straight into competitive multiplayer matches with no downloads required. Featuring pixel-art environments, diverse game modes, and a deep cosmetics system.',
    screenshots: [],

    // Browser launch
    browserLaunchUrl: 'https://krunker.io',
    launchType: 'external', // 'iframe' | 'external'

    // Tags
    tags: ['Multiplayer', 'FPS', 'Competitive', 'Free'],
    features: ['Instant Play', 'No Download', 'Multiplayer', 'Leaderboards'],

    // PC / Cloud — not applicable
    downloadInfo: null,
    cloudInfo: null,
  },

  {
    id: 'slither',
    title: 'SLITHER.IO',
    shortTitle: 'Slither',
    genre: 'Arcade Multiplayer',
    categories: ['browser', 'action'],
    developer: 'Steve Howse',
    publisher: 'Steve Howse',
    releaseYear: 2016,
    rating: 85,
    status: 'available',

    platforms: ['browser'],
    gameType: 'browser',

    accent: '#39ff14',
    secondaryAccent: '#00f0ff',
    artStyle: 'velocity',

    tagline: 'Control your glowing serpent in this addictive multiplayer arena.',
    description:
      'Slither.io is a massively multiplayer online arcade game. Control your serpent, consume glowing orbs to grow, and outmanoeuvre other players to become the longest snake on the server. Smooth browser performance, zero install.',
    screenshots: [],

    browserLaunchUrl: 'https://slither.io',
    launchType: 'external',

    tags: ['Multiplayer', 'Arcade', 'Casual', 'Free'],
    features: ['Instant Play', 'No Download', 'Multiplayer'],

    downloadInfo: null,
    cloudInfo: null,
  },

  {
    id: 'diep',
    title: 'DIEP.IO',
    shortTitle: 'Diep',
    genre: 'Tank Battle Arena',
    categories: ['browser', 'shooting', 'action'],
    developer: 'Miniclip',
    publisher: 'Miniclip',
    releaseYear: 2016,
    rating: 83,
    status: 'available',

    platforms: ['browser'],
    gameType: 'browser',

    accent: '#8b5cf6',
    secondaryAccent: '#f43f5e',
    artStyle: 'citadel',

    tagline: 'Upgrade your tank and dominate the multiplayer arena.',
    description:
      'Diep.io puts you in control of an upgradeable tank on a 2D battlefield. Destroy shapes and enemy tanks, allocate skill points, and evolve your tank class as you climb the leaderboard in real-time multiplayer matches.',
    screenshots: [],

    browserLaunchUrl: 'https://diep.io',
    launchType: 'external',

    tags: ['Multiplayer', 'Tank', 'Strategy', 'Free'],
    features: ['Instant Play', 'No Download', 'Upgrade System', 'Multiplayer'],

    downloadInfo: null,
    cloudInfo: null,
  },

  {
    id: '2048',
    title: '2048',
    shortTitle: '2048',
    genre: 'Puzzle Strategy',
    categories: ['browser', 'strategy', 'indie'],
    developer: 'Gabriele Cirulli',
    publisher: 'Open Source',
    releaseYear: 2014,
    rating: 91,
    status: 'available',

    platforms: ['browser'],
    gameType: 'browser',

    accent: '#f59e0b',
    secondaryAccent: '#8b5cf6',
    artStyle: 'horizon',
    media: {
      banner: `${BASE}images/games/2048.jpg`,
      cover: `${BASE}images/games/2048.jpg`,
      source: 'GAMEHUB Originals',
      license: 'Original GAMEHUB Asset (MIT)',
    },

    tagline: 'Slide the tiles and reach the legendary 2048 tile.',
    description:
      'The iconic open-source sliding-tile puzzle game. Combine matching numbered tiles on a 4×4 grid until you reach 2048. Simple mechanics, deep strategy. Play directly in your browser with keyboard or touch controls.',
    screenshots: [],

    browserLaunchUrl: '/play/2048',
    launchType: 'embedded',
    license: 'MIT-Inspired Original Build',
    controls: ['Arrow Keys / WASD: Slide Tiles', 'On-Screen D-Pad (Mobile): Slide Tiles'],

    tags: ['Puzzle', 'Single Player', 'Strategy', 'Free', 'Open Source'],
    features: ['Instant Play', 'No Download', 'Touch Support', 'Keyboard Controls'],

    downloadInfo: null,
    cloudInfo: null,
  },

  {
    id: 'chess',
    title: 'CHESS.COM — QUICK PLAY',
    shortTitle: 'Chess',
    genre: 'Classic Strategy',
    categories: ['browser', 'strategy'],
    developer: 'Chess.com',
    publisher: 'Chess.com',
    releaseYear: 2007,
    rating: 97,
    status: 'available',

    platforms: ['browser'],
    gameType: 'browser',

    accent: '#d4af37',
    secondaryAccent: '#6b7280',
    artStyle: 'citadel',

    tagline: 'Play chess against AI or challenge players worldwide, right in your browser.',
    description:
      'Chess.com is the world\'s most visited chess platform. Play against an adaptive AI opponent or compete in real-time against millions of players globally. No registration required for quick play.',
    screenshots: [],

    browserLaunchUrl: 'https://www.chess.com/play/online',
    launchType: 'external',

    tags: ['Strategy', 'Multiplayer', 'Classic', 'AI Opponent'],
    features: ['Instant Play', 'No Download', 'AI Opponent', 'Global Multiplayer'],

    downloadInfo: null,
    cloudInfo: null,
  },

  // ── PC FREE-TO-PLAY DOWNLOADS ───────────────────────────────────────────────

  {
    id: 'warframe',
    title: 'WARFRAME',
    shortTitle: 'Warframe',
    genre: 'Action RPG / TPS',
    categories: ['pc', 'action', 'shooting'],
    developer: 'Digital Extremes',
    publisher: 'Digital Extremes',
    releaseYear: 2013,
    rating: 93,
    status: 'available',

    platforms: ['pc', 'cloud'],
    gameType: 'browser+pc',   // treated as 'pc' for catalogue filter

    accent: '#00f0ff',
    secondaryAccent: '#8b5cf6',
    artStyle: 'orbital',
    media: {
      banner: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/230410/header.jpg',
      cover: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/230410/library_600x900_2x.jpg',
      source: 'Official Steam Press / Store CDN (Digital Extremes)',
      license: 'Official Publisher Promotional Artwork',
    },

    tagline: 'Free-to-play sci-fi action RPG. Become a space ninja.',
    description:
      'Warframe is a free-to-play cooperative action role-playing third-person shooter. Command your Warframe — powerful ancient warriors — through procedurally-generated missions in a sci-fi universe. Features deep lore, free DLC, and a massive content library.',
    screenshots: [],

    browserLaunchUrl: null,
    launchType: null,

    tags: ['Free to Play', 'Co-op', 'Action', 'Sci-Fi', 'RPG'],
    features: ['Free to Download', 'Co-op Multiplayer', 'Extensive Content', 'Regular Updates'],

    downloadInfo: {
      size: '35 GB',
      os: ['Windows 10/11', 'macOS 11+'],
      source: 'Steam / Official Site',
      downloadUrl: 'https://store.steampowered.com/app/230410/Warframe/',
      systemRequirements: {
        minimum: {
          os: 'Windows 10 (64-bit)',
          cpu: 'Intel Core i5-4460 / AMD FX-8300',
          ram: '8 GB',
          gpu: 'NVIDIA GeForce GTX 950 / AMD RX 480',
          storage: '35 GB',
          dx: 'DirectX 11',
        },
        recommended: {
          os: 'Windows 11 (64-bit)',
          cpu: 'Intel Core i7-8750H / AMD Ryzen 5 3600',
          ram: '16 GB',
          gpu: 'NVIDIA GeForce GTX 1070 / AMD RX 5700',
          storage: '35 GB',
          dx: 'DirectX 12',
        },
      },
    },

    cloudInfo: null,
  },

  {
    id: 'fortnite',
    title: 'FORTNITE',
    shortTitle: 'Fortnite',
    genre: 'Battle Royale / Action',
    categories: ['pc', 'cloud', 'action', 'shooting'],
    developer: 'Epic Games',
    publisher: 'Epic Games',
    releaseYear: 2017,
    rating: 90,
    status: 'available',

    platforms: ['pc', 'cloud'],
    gameType: 'browser+pc',

    accent: '#8b5cf6',
    secondaryAccent: '#f59e0b',
    artStyle: 'citadel',

    tagline: 'The world\'s most popular battle royale. Free on Epic Games.',
    description:
      'Fortnite is a free-to-play Battle Royale game with constantly evolving gameplay. 100 players drop onto an island and fight to be the last one standing, using creative building mechanics alongside traditional shooting. Available via Epic Games Launcher.',
    screenshots: [],

    browserLaunchUrl: null,
    launchType: null,

    tags: ['Free to Play', 'Battle Royale', 'Multiplayer', 'Building', 'Cross-Platform'],
    features: ['Free to Download', 'Cross-Platform Play', 'Regular Seasons', 'Creative Mode'],

    downloadInfo: {
      size: '30 GB',
      os: ['Windows 10/11'],
      source: 'Epic Games Store',
      downloadUrl: 'https://store.epicgames.com/en-US/p/fortnite',
      systemRequirements: {
        minimum: {
          os: 'Windows 10 (64-bit)',
          cpu: 'Intel Core i5-7300U / AMD Ryzen 3 3300U',
          ram: '8 GB',
          gpu: 'NVIDIA GTX 960 / AMD RX 470',
          storage: '30 GB',
          dx: 'DirectX 11',
        },
        recommended: {
          os: 'Windows 11 (64-bit)',
          cpu: 'Intel Core i7-8700 / AMD Ryzen 7 3700X',
          ram: '16 GB',
          gpu: 'NVIDIA RTX 3070 / AMD RX 6700 XT',
          storage: '30 GB',
          dx: 'DirectX 12',
        },
      },
    },

    cloudInfo: {
      status: 'live',
      provider: 'Xbox Cloud Gaming',
      playUrl: 'https://www.xbox.com/en-US/play/games/fortnite/BT5P2X999VH2',
    },
  },

  {
    id: 'apex',
    title: 'APEX LEGENDS',
    shortTitle: 'Apex',
    genre: 'Hero Battle Royale',
    categories: ['pc', 'action', 'shooting'],
    developer: 'Respawn Entertainment',
    publisher: 'Electronic Arts',
    releaseYear: 2019,
    rating: 91,
    status: 'available',

    platforms: ['pc'],
    gameType: 'pc',

    accent: '#ff4a1c',
    secondaryAccent: '#8b5cf6',
    artStyle: 'horizon',
    media: {
      banner: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1172470/header.jpg',
      cover: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1172470/library_600x900_2x.jpg',
      source: 'Official Steam Press / Store CDN (Electronic Arts)',
      license: 'Official Publisher Promotional Artwork',
    },

    tagline: 'Elite squad-based battle royale with class-based hero abilities.',
    description:
      'Apex Legends is a free-to-play hero battle royale game built on a legacy of innovative gameplay. Choose your Legend, combine powerful abilities, and fight together to become the last squad standing across evolving, expanding worlds.',
    screenshots: [],

    browserLaunchUrl: null,
    launchType: null,

    tags: ['Free to Play', 'Battle Royale', 'Hero Shooter', 'Squad', 'Sci-Fi'],
    features: ['Free to Download', 'Squad Play (3v3)', 'Hero Abilities', 'Cross-Platform'],

    downloadInfo: {
      size: '50 GB',
      os: ['Windows 10/11'],
      source: 'EA App / Steam',
      downloadUrl: 'https://store.steampowered.com/app/1172470/Apex_Legends/',
      systemRequirements: {
        minimum: {
          os: 'Windows 10 (64-bit)',
          cpu: 'Intel Core i3-6300 / AMD FX-4350',
          ram: '8 GB',
          gpu: 'NVIDIA GTX 970 / AMD R9 290',
          storage: '50 GB',
          dx: 'DirectX 11',
        },
        recommended: {
          os: 'Windows 11 (64-bit)',
          cpu: 'Intel Core i5-8600 / AMD Ryzen 5 2600',
          ram: '16 GB',
          gpu: 'NVIDIA RTX 2060 / AMD RX 5700 XT',
          storage: '50 GB',
          dx: 'DirectX 12',
        },
      },
    },

    cloudInfo: null,
  },

  {
    id: 'genshin',
    title: 'GENSHIN IMPACT',
    shortTitle: 'Genshin',
    genre: 'Open-World RPG',
    categories: ['pc', 'action', 'adventure'],
    developer: 'HoYoverse',
    publisher: 'HoYoverse',
    releaseYear: 2020,
    rating: 94,
    status: 'available',

    platforms: ['pc'],
    gameType: 'pc',

    accent: '#8b5cf6',
    secondaryAccent: '#f43f5e',
    artStyle: 'citadel',

    tagline: 'Breathtaking open-world action RPG with elemental combat. Free to play.',
    description:
      'Genshin Impact is a free-to-play action role-playing game featuring an enormous open world called Teyvat. Explore lush landscapes, master elemental combat with a roster of over 70 characters, and unravel a sweeping narrative. Regular free content updates.',
    screenshots: [],

    browserLaunchUrl: null,
    launchType: null,

    tags: ['Free to Play', 'Open World', 'RPG', 'Anime', 'Co-op'],
    features: ['Free to Download', 'Co-op Multiplayer', 'Huge World', 'Regular Events'],

    downloadInfo: {
      size: '60 GB',
      os: ['Windows 7/10/11'],
      source: 'Official Site',
      downloadUrl: 'https://genshin.hoyoverse.com/en/download',
      systemRequirements: {
        minimum: {
          os: 'Windows 7/8/10/11 (64-bit)',
          cpu: 'Intel Core i5 / AMD equivalent',
          ram: '8 GB',
          gpu: 'NVIDIA GeForce GT 1030',
          storage: '60 GB',
          dx: 'DirectX 11',
        },
        recommended: {
          os: 'Windows 11 (64-bit)',
          cpu: 'Intel Core i7 / AMD Ryzen 7',
          ram: '16 GB',
          gpu: 'NVIDIA GeForce GTX 1060',
          storage: '60 GB',
          dx: 'DirectX 11',
        },
      },
    },

    cloudInfo: null,
  },

  {
    id: 'hollow-knight',
    title: 'HOLLOW KNIGHT',
    shortTitle: 'Hollow Knight',
    genre: 'Metroidvania / Indie',
    categories: ['pc', 'action', 'adventure', 'indie'],
    developer: 'Team Cherry',
    publisher: 'Team Cherry',
    releaseYear: 2017,
    rating: 97,
    status: 'available',

    platforms: ['pc'],
    gameType: 'pc',

    accent: '#a78bfa',
    secondaryAccent: '#38bdf8',
    artStyle: 'citadel',
    media: {
      banner: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/367520/header.jpg',
      cover: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/367520/library_600x900_2x.jpg',
      source: 'Official Steam Press / Store CDN (Team Cherry)',
      license: 'Official Publisher Promotional Artwork',
    },

    tagline: 'Award-winning underground adventure in a beautifully hand-drawn world.',
    description:
      'Hollow Knight is a challenging 2D action-adventure across a vast interconnected world of insects and heroes. Explore twisting caverns, battle tainted creatures, and befriend bizarre bugs, all while unraveling a mysterious ancient kingdom. Available on Steam.',
    screenshots: [],

    browserLaunchUrl: null,
    launchType: null,

    tags: ['Paid', 'Indie', 'Metroidvania', 'Hand-Drawn', 'Single Player'],
    features: ['Rich Story', 'Precision Combat', 'Vast World', 'DLC Included'],

    downloadInfo: {
      size: '10 GB',
      os: ['Windows 7/10/11', 'macOS 10.12+', 'Ubuntu/Linux'],
      source: 'Steam',
      downloadUrl: 'https://store.steampowered.com/app/367520/Hollow_Knight/',
      systemRequirements: {
        minimum: {
          os: 'Windows 7 (64-bit)',
          cpu: 'Intel Core i5',
          ram: '4 GB',
          gpu: 'GeForce 450 GTS / Radeon HD 5750',
          storage: '10 GB',
          dx: 'DirectX 10',
        },
        recommended: {
          os: 'Windows 10/11 (64-bit)',
          cpu: 'Intel Core i7',
          ram: '8 GB',
          gpu: 'GeForce GTX 760 / Radeon R9 280X',
          storage: '10 GB',
          dx: 'DirectX 12',
        },
      },
    },

    cloudInfo: null,
  },

  {
    id: 'need-for-speed',
    title: 'NEED FOR SPEED: UNBOUND',
    shortTitle: 'NFS Unbound',
    genre: 'Street Racing',
    categories: ['pc', 'racing'],
    developer: 'Criterion Games',
    publisher: 'Electronic Arts',
    releaseYear: 2022,
    rating: 82,
    status: 'available',

    platforms: ['pc'],
    gameType: 'pc',

    accent: '#00f0ff',
    secondaryAccent: '#ff4a1c',
    artStyle: 'velocity',
    media: {
      banner: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1846380/header.jpg',
      cover: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1846380/library_600x900_2x.jpg',
      source: 'Official Steam Press / Store CDN (Electronic Arts)',
      license: 'Official Publisher Promotional Artwork',
    },

    tagline: 'High-stakes street racing in a stylized open-world city.',
    description:
      'Need for Speed Unbound delivers a fresh take on the iconic street racing franchise. Race through the stylised city of Lakeshore with graffiti-inspired effects, risk/reward mechanics, and high-stakes police pursuits. Available via EA App.',
    screenshots: [],

    browserLaunchUrl: null,
    launchType: null,

    tags: ['Racing', 'Open World', 'Street Racing', 'Multiplayer'],
    features: ['Open World City', 'Online Multiplayer', 'Car Customization', 'Police Chases'],

    downloadInfo: {
      size: '55 GB',
      os: ['Windows 10/11'],
      source: 'EA App / Steam',
      downloadUrl: 'https://store.steampowered.com/app/1846380/Need_for_Speed_Unbound/',
      systemRequirements: {
        minimum: {
          os: 'Windows 10 (64-bit)',
          cpu: 'Intel Core i7-4790 / AMD Ryzen 5 1600',
          ram: '12 GB',
          gpu: 'NVIDIA GTX 1060 / AMD RX 480',
          storage: '55 GB',
          dx: 'DirectX 12',
        },
        recommended: {
          os: 'Windows 11 (64-bit)',
          cpu: 'Intel Core i7-10700K / AMD Ryzen 5 5600X',
          ram: '16 GB',
          gpu: 'NVIDIA RTX 2070 / AMD RX 6700 XT',
          storage: '55 GB',
          dx: 'DirectX 12',
        },
      },
    },

    cloudInfo: null,
  },

  ...PUBLISHED_GAMES,

  // ── CONCEPT / COMING-SOON CLOUD TITLES ─────────────────────────────────────

  {
    id: 'cyber-pulse',
    title: 'CYBERPULSE: NULL SECTOR',
    shortTitle: 'CyberPulse',
    genre: 'Cyberpunk Action RPG',
    categories: ['cloud', 'action', 'adventure'],
    developer: 'Neural Forge',
    publisher: 'Neural Forge',
    releaseYear: 2027,
    rating: null,
    status: 'coming-soon',

    platforms: ['browser', 'pc', 'cloud'],
    gameType: 'browser+pc+cloud',

    accent: '#00f0ff',
    secondaryAccent: '#0070f3',
    artStyle: 'orbital',
    media: {
      banner: `${BASE}images/games/void-runner.jpg`,
      cover: `${BASE}images/games/void-runner.jpg`,
      source: 'GAMEHUB Originals',
      license: 'Original GAMEHUB Asset (MIT)',
    },

    tagline: 'Traverse an interconnected megacity where memory overclocking dictates reality.',
    description:
      'CYBERPULSE: NULL SECTOR is an upcoming AAA cyberpunk action RPG set in the sprawling Sector-0 megacity. High-octane kinetic combat blends with deep architectural storytelling across browser, PC, and cloud platforms.',
    screenshots: [],

    browserLaunchUrl: null,
    launchType: null,

    tags: ['Coming Soon', 'Cyberpunk', 'Action RPG', 'Cross-Platform', 'Cloud'],
    features: ['Cloud Gaming', 'Cross-Save', 'Ray Tracing', '4K / 120 FPS'],

    downloadInfo: null,
    cloudInfo: {
      status: 'coming-soon',
      eta: '2027',
      resolution: '4K',
      fps: 120,
      latencyTarget: '< 20ms',
      streamBitrate: '65 Mbps',
    },
  },

  {
    id: 'solaris-rift',
    title: 'SOLARIS RIFT: ASCENSION',
    shortTitle: 'Solaris Rift',
    genre: 'Mythic Sci-Fi Odyssey',
    categories: ['cloud', 'adventure'],
    developer: 'Aetheris Interactive',
    publisher: 'Aetheris Interactive',
    releaseYear: 2027,
    rating: null,
    status: 'coming-soon',

    platforms: ['pc', 'cloud'],
    gameType: 'browser+pc+cloud',

    accent: '#8b5cf6',
    secondaryAccent: '#f43f5e',
    artStyle: 'citadel',

    tagline: 'Command ancient orbital monoliths across shattered crystalline worlds.',
    description:
      'An epic mythic sci-fi adventure spanning shattered worlds and crystalline ruins. SOLARIS RIFT: ASCENSION challenges players to master ancient orbital mechanics and forge alliances across cosmic civilisations.',
    screenshots: [],

    browserLaunchUrl: null,
    launchType: null,

    tags: ['Coming Soon', 'Sci-Fi', 'Adventure', 'Epic Narrative', 'Cloud'],
    features: ['Cloud Gaming', 'Cinematic Story', 'Orbital Combat', 'Open Universe'],

    downloadInfo: null,
    cloudInfo: {
      status: 'coming-soon',
      eta: '2027',
      resolution: '4K',
      fps: 60,
      latencyTarget: '< 25ms',
      streamBitrate: '50 Mbps',
    },
  },
];

// ─── HELPERS ────────────────────────────────────────────────────────────────

/** Look up a single game by ID */
export function getGameById(id) {
  return GAMES.find((g) => g.id === id) ?? null;
}

/** Filter games with optional category, platform, and search query */
export function filterGames({ categoryId = 'all', platformId = 'all', query = '', sortId = 'featured' } = {}) {
  let results = [...GAMES];

  if (categoryId !== 'all') {
    results = results.filter((g) => g.categories.includes(categoryId));
  }

  if (platformId !== 'all') {
    results = results.filter((g) => g.platforms.includes(platformId));
  }

  if (query.trim()) {
    const q = query.trim().toLowerCase();
    results = results.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.genre.toLowerCase().includes(q) ||
        g.developer.toLowerCase().includes(q) ||
        g.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  if (sortId === 'newest') {
    results.sort((a, b) => b.releaseYear - a.releaseYear);
  } else if (sortId === 'az') {
    results.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortId === 'rating') {
    results.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
  }

  return results;
}
