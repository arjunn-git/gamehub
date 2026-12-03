import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins safely
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);

  // Configure high-craft cinematic defaults
  gsap.defaults({
    ease: 'power3.out',
    duration: 0.8,
  });

  // Optimize ScrollTrigger refresh behavior
  ScrollTrigger.config({
    autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load,resize',
    ignoreMobileResize: true,
  });
}

export { gsap, ScrollTrigger };
