import { useEffect, useRef } from 'react';
import { gsap } from '../animations/gsapConfig';
import { useReducedMotion } from './useReducedMotion';

/**
 * Custom React hook for GSAP animations with automatic context cleanup.
 * Prevents memory leaks, stale triggers, and cleans up on unmount.
 * Automatically respects prefers-reduced-motion.
 *
 * @param {Function} animationCallback - Receives (context, isReducedMotion)
 * @param {React.RefObject} scopeRef - Optional scope ref to isolate selector queries
 */
export function useGSAPAnimation(animationCallback, scopeRef = null) {
  const isReducedMotion = useReducedMotion();
  const callbackRef = useRef(animationCallback);

  useEffect(() => {
    callbackRef.current = animationCallback;
  }, [animationCallback]);

  useEffect(() => {
    const ctx = gsap.context((self) => {
      if (typeof callbackRef.current === 'function') {
        callbackRef.current(self, isReducedMotion);
      }
    }, scopeRef ? scopeRef.current : undefined);

    return () => ctx.revert();
  }, [isReducedMotion, scopeRef]);
}
