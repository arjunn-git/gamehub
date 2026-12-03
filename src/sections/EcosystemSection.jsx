import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Globe, Download, Cloud, ArrowUpRight } from 'lucide-react';
import { gsap } from '../animations/gsapConfig';
import { CLIP_PATHS } from '../animations/transitions';
import { useGSAPAnimation } from '../hooks/useGSAPAnimation';

const PILLARS = [
  {
    id: 'browser-play',
    eyebrow: 'Instant Access',
    title: 'Play in Your Browser',
    description:
      'Jump straight into supported WebGL and WebGPU titles with zero installation. Built for immediate discovery from any modern desktop.',
    icon: Globe,
    accent: 'from-electric-cyan/25 to-transparent',
    borderAccent: 'hover:border-electric-cyan/50',
    cta: 'Browse Instant Games',
    to: '/games',
  },
  {
    id: 'pc-installs',
    eyebrow: 'Native Fidelity',
    title: 'Authorized PC Downloads',
    description:
      'Verified, full-fidelity PC builds delivered directly from official studios. Experience uncapped frame rates, ray tracing, and local storage.',
    icon: Download,
    accent: 'from-electric-blue/25 to-transparent',
    borderAccent: 'hover:border-electric-blue/50',
    cta: 'View PC Catalog',
    to: '/pc-downloads',
  },
  {
    id: 'cloud-gaming',
    eyebrow: 'Coming Horizon',
    title: 'Cloud Gaming',
    description:
      'Stream flagship AAA worlds to any screen without dedicated hardware limits. Currently in architectural development for future rollout.',
    icon: Cloud,
    accent: 'from-electric-violet/25 to-transparent',
    borderAccent: 'hover:border-electric-violet/50',
    cta: 'Explore Vision',
    to: '/cloud-gaming',
  },
];

/**
 * Platform Ecosystem Section covering Instant Browser, PC Downloads, and Cloud Gaming.
 */
export function EcosystemSection() {
  const sectionRef = useRef(null);

  useGSAPAnimation((_ctx, isReducedMotion) => {
    if (isReducedMotion) return;

    gsap.fromTo(
      '.pillar-card',
      { clipPath: CLIP_PATHS.bottomClosed, opacity: 0, y: 28 },
      {
        clipPath: CLIP_PATHS.full,
        opacity: 1,
        y: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      }
    );
  }, sectionRef);

  return (
    <section
      id="pc-downloads"
      ref={sectionRef}
      className="relative bg-hub-950 border-t border-white/10 py-20 sm:py-28 lg:py-36 px-5 sm:px-10 lg:px-20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12 sm:mb-20">
          <span className="font-sans text-xs font-semibold tracking-[0.26em] uppercase text-electric-violet block mb-3 sm:mb-4">
            The Platform
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white uppercase leading-[1.02]">
            PLAY ON YOUR TERMS.
          </h2>
          <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-hub-300 font-sans font-light leading-relaxed">
            Whether you want instant browser sessions, authorized native PC installs, or future
            cloud streaming, GAMEHUB unifies every way you play.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                id={pillar.id === 'cloud-gaming' ? 'cloud-gaming' : undefined}
                className={`pillar-card group relative rounded-2xl p-7 sm:p-9 bg-hub-900/70 border border-white/10 ${pillar.borderAccent} transition-colors duration-500 overflow-hidden flex flex-col justify-between min-h-[300px] sm:min-h-[340px]`}
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 bg-gradient-to-br ${pillar.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                />

                <div className="relative z-10">
                  <div className="w-11 h-11 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-white mb-6 sm:mb-7">
                    <Icon className="w-5 h-5" />
                  </div>

                  <span className="text-[11px] font-sans font-semibold tracking-[0.22em] uppercase text-hub-300/80 block mb-2">
                    {pillar.eyebrow}
                  </span>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight mb-3 sm:mb-4">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-hub-300 font-sans font-light leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <Link
                  to={pillar.to}
                  className="relative z-10 pt-6 sm:pt-8 mt-6 sm:mt-8 border-t border-white/10 flex items-center justify-between text-xs font-sans font-semibold tracking-[0.14em] uppercase text-white hover:text-electric-cyan transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan rounded-sm"
                >
                  <span>{pillar.cta}</span>
                  <ArrowUpRight className="w-4 h-4 text-electric-cyan transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
