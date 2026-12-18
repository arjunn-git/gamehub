import { releases } from './licensedReleases.js';

const base = import.meta.env?.BASE_URL || '/';

export const LICENSED_GAMES = releases.map((release) => ({
  ...release,
  title: release.shortTitle,
  platforms: ['browser'],
  gameType: 'browser',
  status: 'available',
  rating: null,
  browserLaunchUrl: `/play/${release.id}`,
  buildUrl: `${base}arcade/${release.id}/game.txt`,
  licenseUrl: `${base}arcade/${release.id}/LICENSE.txt`,
  launchType: 'licensed-build',
  accent: '#75dcff',
  secondaryAccent: '#a78bfa',
  artStyle: 'orbital',
  screenshots: [],
  features: ['Free Browser Play', '3D Gameplay'],
  tags: ['3D', 'Free', 'js13kGames'],
}));
