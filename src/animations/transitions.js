/**
 * Cinematic Easing & Mask Presets for GAMEHUB
 * Award-winning motion choreography requires precise cubic-beziers and clip geometry.
 */

export const EASINGS = {
  cinematic: 'cubic-bezier(0.16, 1, 0.3, 1)', // Smooth Apple-style deceleration
  unrealExpo: 'cubic-bezier(0.87, 0, 0.13, 1)', // Intense AAA trailer snap
  fluid: 'cubic-bezier(0.25, 1, 0.5, 1)',
  gentle: 'cubic-bezier(0.33, 1, 0.68, 1)',
};

export const CLIP_PATHS = {
  full: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
  topClosed: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
  bottomClosed: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
  centerIris: 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)',
  angledBlade: 'polygon(0% 0%, 100% 0%, 100% 85%, 0% 100%)',
  diagonalSlash: 'polygon(0% 15%, 100% 0%, 100% 100%, 0% 85%)',
};

export const TRANSITION_DURATIONS = {
  instant: 0.2,
  quick: 0.45,
  cinematic: 0.9,
  ambient: 1.6,
};
