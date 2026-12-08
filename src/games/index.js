import { lazy } from 'react';

/**
 * Lazy-loaded registry of original playable HTML5 browser games.
 * Guarantees code-splitting and clean lifecycle teardown.
 */
export const EMBEDDED_GAMES = {
  'prism-run': lazy(() => import('./PrismRunGame')),
  'neon-pursuit': lazy(() => import('./NeonPursuitGame')),
  'aether-drift-micro': lazy(() => import('./RacingGame')),
  'void-runner': lazy(() => import('./PlatformerGame')),
  '2048': lazy(() => import('./Puzzle2048Game')),
  'orbital-breaker': lazy(() => import('./ArcadeBreakerGame')),
  'starlight-vanguard': lazy(() => import('./SpaceShooterGame')),
};
