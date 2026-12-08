import React, { useRef } from 'react';
import { ArrowRight, Compass, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { gsap } from '../animations/gsapConfig';
import { CLIP_PATHS } from '../animations/transitions';
import { useGSAPAnimation } from '../hooks/useGSAPAnimation';
import { scrollToSection } from '../hooks/useSmoothScroll';

/**
 * Full-screen AAA Cinematic Hero Section.
 * Anchored over World 1 (Orbital Obsidian Frontier) with editorial typography
 * choreography and restrained electric cyan/violet accents.
 */
export function HeroSection() {
  const sectionRef = useRef(null);

  useGSAPAnimation((_ctx, isReducedMotion) => {
    if (isReducedMotion) return;

    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    tl.fromTo(
      '.hero-kicker',
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.75, delay: 0.1 }
    )
      .fromTo(
        '.hero-title-line',
        { clipPath: CLIP_PATHS.bottomClosed, y: 40, opacity: 0 },
        {
          clipPath: CLIP_PATHS.full,
          y: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.12,
        },
        '-=0.4'
      )
      .fromTo(
        '.hero-sub',
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.55'
      )
      .fromTo(
        '.hero-cta',
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 },
        '-=0.5'
      )
      .fromTo(
        '.hero-scroll-cue',
        { opacity: 0 },
        { opacity: 1, duration: 0.85 },
        '-=0.25'
      );
  }, sectionRef);

  const handleLinkClick = (e, target) => {
    e.preventDefault();
    scrollToSection(target);
  };

  return (
    <section
      id="discover"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full flex flex-col justify-between px-5 sm:px-10 lg:px-20 pt-28 sm:pt-32 pb-8 sm:pb-10 overflow-hidden"
    >
      <div />

      <div className="max-w-6xl mx-auto w-full my-auto py-8">
        <div className="hero-kicker inline-flex items-center gap-3 mb-5 sm:mb-8">
          <span className="h-[1px] w-6 sm:w-8 bg-electric-cyan" />
          <span className="font-sans text-[11px] sm:text-sm font-medium tracking-[0.22em] sm:tracking-[0.28em] uppercase text-electric-cyan">
            Next-Generation Gaming Platform
          </span>
        </div>

        <h1 className="font-display font-black text-[2.45rem] sm:text-6xl md:text-7xl lg:text-[5.25rem] tracking-[-0.03em] leading-[0.95] text-white uppercase max-w-5xl break-words">
          <span className="hero-title-line block">ENTER YOUR</span>
          <span className="hero-title-line block text-transparent bg-clip-text bg-gradient-to-r from-white via-hub-100 to-electric-cyan">
            NEXT UNIVERSE.
          </span>
        </h1>

        <p className="hero-sub mt-5 sm:mt-8 text-base sm:text-2xl font-sans font-light tracking-wide text-hub-200/90 max-w-xl">
          Play free 3D browser games or invite a friend to a live match.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
          <a
            href="#games"
            onClick={(e) => handleLinkClick(e, '#games')}
            className="hero-cta group inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full bg-white text-hub-950 font-sans text-xs sm:text-sm font-bold tracking-[0.14em] uppercase hover:bg-electric-cyan active:scale-[0.98] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
          >
            <span>EXPLORE GAMES</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>

          <a
            href="#universe"
            onClick={(e) => handleLinkClick(e, '#universe')}
            className="hero-cta group inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/15 text-white font-sans text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase hover:border-electric-violet/70 hover:bg-white/[0.1] active:scale-[0.98] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-violet"
          >
            <Compass className="w-4 h-4 text-electric-violet transition-transform duration-500 group-hover:rotate-45" />
            <span>DISCOVER THE UNIVERSE</span>
          </a>

          <Link
            to="/multiplayer"
            className="hero-cta inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/15 text-white font-sans text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase hover:border-electric-cyan/60 hover:bg-white/[0.1] transition-colors focus-visible:ring-2 focus-visible:ring-electric-cyan"
          >
            <Users className="w-4 h-4" />
            <span>Play with a friend</span>
          </Link>
        </div>
      </div>

      {/* Minimal Scroll Cue */}
      <div className="hero-scroll-cue flex items-center justify-between max-w-6xl mx-auto w-full pt-6">
        <span className="font-sans text-[11px] tracking-[0.24em] uppercase text-hub-300/70">
          Scroll to enter
        </span>
        <div className="h-[1px] flex-1 mx-4 sm:mx-6 bg-gradient-to-r from-white/20 via-white/5 to-transparent" />
        <span className="font-sans text-[11px] tracking-[0.22em] uppercase text-hub-300/70 hidden sm:inline">
          Orbital Frontier
        </span>
      </div>
    </section>
  );
}
