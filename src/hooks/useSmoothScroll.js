import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../animations/gsapConfig';

let activeLenis = null;

/**
 * Smoothly scrolls to a CSS selector or element ID using Lenis when active,
 * falling back to native scrollIntoView (respecting prefers-reduced-motion).
 */
export function scrollToSection(target) {
  if (typeof window === 'undefined' || !target) return;
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (activeLenis && !prefersReducedMotion) {
    activeLenis.scrollTo(el, { duration: 1.15 });
    return;
  }

  el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
}

/**
 * Initializes and orchestrates Lenis smooth scrolling with GSAP's ScrollTrigger ticker.
 * Guarantees zero scroll jitter, synced updates, and clean lifecycle unmounting.
 */
export function useSmoothScroll({ enabled = true } = {}) {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    activeLenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
      if (activeLenis === lenis) {
        activeLenis = null;
      }
    };
  }, [enabled]);

  return lenisRef;
}
