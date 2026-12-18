import { useEffect } from 'react';

let activeLenis = null;

export function scrollToSection(target) {
  const element = typeof target === 'string' ? document.querySelector(target) : target;
  if (!element) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (activeLenis && !reducedMotion) {
    activeLenis.scrollTo(element, { duration: 1.15 });
    return;
  }
  element.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' });
}

export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let disposed = false;
    let cleanup;
    Promise.all([import('lenis'), import('../animations/gsapConfig')]).then(([{ default: Lenis }, { gsap, ScrollTrigger }]) => {
      if (disposed) return;
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.4,
      });
      activeLenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      cleanup = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        if (activeLenis === lenis) activeLenis = null;
      };
    }).catch(() => {
      // Native scrolling remains available when the optional animation bundle fails to load.
    });
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);
}
