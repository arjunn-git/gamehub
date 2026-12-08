import React, { useRef } from 'react';
import { gsap } from '../animations/gsapConfig';
import { CLIP_PATHS } from '../animations/transitions';
import { useGSAPAnimation } from '../hooks/useGSAPAnimation';

/**
 * Scroll-driven World-to-World Transition Section.
 * Synchronizes 3D camera flight from World 1 (Orbital Frontier) into World 2 (Solaris Rift)
 * with clip-path editorial story beats.
 */
export function WorldTransitionSection({ scrollProgressRef }) {
  const containerRef = useRef(null);

  useGSAPAnimation((_ctx, isReducedMotion) => {
    const el = containerRef.current;
    if (!el) return;
    if (isReducedMotion) {
      scrollProgressRef.current = 0;
      return;
    }

    gsap.to(scrollProgressRef, {
      current: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top bottom',
        end: 'bottom bottom',
        scrub: 1.1,
      },
    });


    gsap.fromTo(
      '.world-beat-1',
      { clipPath: CLIP_PATHS.bottomClosed, opacity: 0, y: 32 },
      {
        clipPath: CLIP_PATHS.full,
        opacity: 1,
        y: 0,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.world-beat-1',
          start: 'top 82%',
          end: 'top 48%',
          scrub: 0.75,
        },
      }
    );

    gsap.fromTo(
      '.world-beat-2',
      { clipPath: CLIP_PATHS.bottomClosed, opacity: 0, y: 32 },
      {
        clipPath: CLIP_PATHS.full,
        opacity: 1,
        y: 0,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.world-beat-2',
          start: 'top 82%',
          end: 'top 48%',
          scrub: 0.75,
        },
      }
    );
  }, containerRef);

  return (
    <section
      id="universe"
      ref={containerRef}
      className="relative min-h-[115vh] sm:min-h-[140vh] lg:min-h-[160vh] px-5 sm:px-10 lg:px-20 py-20 sm:py-28 flex flex-col justify-between gap-24"
    >
      {/* Story Beat 1: Leaving the Orbital Frontier */}
      <div className="max-w-6xl mx-auto w-full pt-6 sm:pt-12">
        <div className="world-beat-1 max-w-2xl">
          <span className="inline-block font-sans text-xs font-semibold tracking-[0.26em] uppercase text-electric-cyan mb-4">
            01 — The Orbital Frontier
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.03]">
            WORLDS BUILT FOR PURE IMMERSION.
          </h2>
          <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-hub-200/85 font-sans font-light leading-relaxed">
            Step beyond static storefronts. Every universe on GAMEHUB is crafted to pull you in
            from the very first frame—deep atmosphere, living lighting, and instant discovery.
          </p>
        </div>
      </div>

      {/* Story Beat 2: Entering the Solaris Rift */}
      <div className="max-w-6xl mx-auto w-full pb-8 sm:pb-16 flex justify-end">
        <div className="world-beat-2 max-w-2xl text-left lg:text-right">
          <span className="inline-block font-sans text-xs font-semibold tracking-[0.26em] uppercase text-electric-violet mb-4">
            02 — The Solaris Rift
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.03]">
            ONE GATEWAY. INFINITE REALMS.
          </h2>
          <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-hub-200/85 font-sans font-light leading-relaxed">
            Launch straight into supported browser experiences, download authorized native PC
            editions, or step into the next era of low-latency cloud play.
          </p>
        </div>
      </div>
    </section>
  );
}
