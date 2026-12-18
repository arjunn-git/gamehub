import { releases } from './licensedReleases.js';

const base = import.meta.env?.BASE_URL || '/';

export const LICENSED_GAMES = releases.map(({ artSource, ...release }) => ({
  ...release,
  title: release.shortTitle,
  platforms: ['browser'],
  gameType: 'browser',
  status: 'available',
  rating: null,
  browserLaunchUrl: `/play/${release.id}`,
  buildUrl: `${base}arcade/${release.id}/game.txt`,
  licenseUrl: `${base}arcade/${release.id}/LICENSE.txt`,
  media: {
    banner: `${base}images/games/${release.id}.webp`,
    card: `${base}images/games/${release.id}-768.webp`,
    small: `${base}images/games/${release.id}-384.webp`,
    source: artSource,
  },
  launchType: 'licensed-build',
  accent: '#75dcff',
  secondaryAccent: '#a78bfa',
  artStyle: 'orbital',
  screenshots: [],
  features: ['Free Browser Play', '3D Gameplay'],
  tags: ['3D', 'Free', 'js13kGames'],
}));
