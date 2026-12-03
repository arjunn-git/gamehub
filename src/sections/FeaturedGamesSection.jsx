import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { gsap } from '../animations/gsapConfig';
import { useGSAPAnimation } from '../hooks/useGSAPAnimation';
import { MOCK_GAMES } from '../data/mockGames';

/**
 * Procedural atmospheric artwork backdrop for game cards so every card
 * displays rich AAA key-art atmosphere instead of empty black placeholders.
 */
function GameArtBackdrop({ game }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden bg-hub-950 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
    >
      <div
        className="absolute -top-1/4 -right-1/4 w-[90%] h-[90%] rounded-full blur-[90px] opacity-35"
        style={{
          background: `radial-gradient(circle, ${game.accent} 0%, transparent 70%)`,
        }}
      />
      <div
        className="absolute -bottom-1/4 -left-1/4 w-[85%] h-[85%] rounded-full blur-[90px] opacity-30"
        style={{
          background: `radial-gradient(circle, ${game.secondaryAccent} 0%, transparent 70%)`,
        }}
      />

      <svg
        viewBox="0 0 600 400"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full opacity-45"
      >
        <defs>
          <linearGradient id={`grad-${game.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={game.accent} stopOpacity="0.4" />
            <stop offset="100%" stopColor={game.secondaryAccent} stopOpacity="0.05" />
          </linearGradient>
        </defs>
        {game.artStyle === 'orbital' && (
          <>
            <circle cx="420" cy="150" r="95" fill="none" stroke={`url(#grad-${game.id})`} strokeWidth="1.5" />
            <circle cx="420" cy="150" r="135" fill="none" stroke={game.accent} strokeOpacity="0.18" strokeWidth="1" />
            <path d="M0 320 L180 230 L340 280 L600 190 L600 400 L0 400 Z" fill="#030305" fillOpacity="0.85" />
          </>
        )}
        {game.artStyle === 'citadel' && (
          <>
            <polygon points="360,40 430,240 290,240" fill={`url(#grad-${game.id})`} />
            <polygon points="460,90 520,270 400,270" fill={game.secondaryAccent} fillOpacity="0.18" />
            <path d="M0 310 L220 250 L410 295 L600 220 L600 400 L0 400 Z" fill="#030305" fillOpacity="0.88" />
          </>
        )}
        {game.artStyle === 'horizon' && (
          <>
            <ellipse cx="320" cy="210" rx="210" ry="42" fill="none" stroke={game.accent} strokeOpacity="0.35" strokeWidth="1.5" />
            <circle cx="320" cy="180" r="56" fill={`url(#grad-${game.id})`} />
            <path d="M0 295 L600 295 L600 400 L0 400 Z" fill="#030305" fillOpacity="0.82" />
          </>
        )}
        {game.artStyle === 'velocity' && (
          <>
            <path d="M-20 310 Q 240 160 620 120" fill="none" stroke={game.accent} strokeOpacity="0.45" strokeWidth="2" />
            <path d="M-20 350 Q 260 210 620 180" fill="none" stroke={game.secondaryAccent} strokeOpacity="0.35" strokeWidth="1.5" />
            <path d="M0 340 L600 260 L600 400 L0 400 Z" fill="#030305" fillOpacity="0.86" />
          </>
        )}
      </svg>

      <div className="absolute inset-0 bg-gradient-to-t from-hub-950 via-hub-950/60 to-transparent" />
    </div>
  );
}

/**
 * Horizontal Scroll-Controlled Featured Games Showcase.
 * Pinned via GSAP ScrollTrigger on desktop (1024px+); responsive grid on mobile & tablet.
 */
export function FeaturedGamesSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const dialogRef = useRef(null);
  const [selectedGame, setSelectedGame] = useState(null);

  useGSAPAnimation((_ctx, isReducedMotion) => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || isReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const getScrollAmount = () => Math.min(0, -(track.scrollWidth - window.innerWidth + 160));

      gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(400, Math.abs(getScrollAmount()))}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, sectionRef);

  // Open native modal dialog when a game is selected
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !selectedGame) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    // Progressive enhancement light-dismiss fallback for browsers without closedby="any"
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      return () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }
  }, [selectedGame]);

  const handleCloseDialog = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setSelectedGame(null);
  };

  return (
    <section
      id="games"
      ref={sectionRef}
      className="relative bg-hub-950/90 backdrop-blur-md border-t border-white/10 py-20 sm:py-24 lg:py-0 lg:min-h-screen flex flex-col justify-center overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full px-5 sm:px-10 lg:px-20 mb-10 lg:mb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-sans text-xs font-semibold tracking-[0.26em] uppercase text-electric-cyan block mb-3">
              Featured Worlds
            </span>
            <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white uppercase">
              CURATED TITLES.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-hub-300 font-sans font-light max-w-md">
            Handpicked experiences across instant browser play, native PC downloads, and cloud worlds.
          </p>
        </div>
      </div>

      {/* Horizontal Track (Pinned on Desktop, Grid on Mobile/Tablet) */}
      <div
        ref={trackRef}
        className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:flex-nowrap gap-5 sm:gap-7 lg:gap-8 px-5 sm:px-10 lg:px-20 will-change-transform"
      >
        {MOCK_GAMES.map((game) => (
          <article
            key={game.id}
            className="group relative flex-shrink-0 w-full lg:w-[540px] min-h-[380px] sm:min-h-[440px] lg:h-[480px] rounded-2xl overflow-hidden border border-white/10 hover:border-white/25 transition-colors duration-500 flex flex-col justify-between p-6 sm:p-8"
          >
            <GameArtBackdrop game={game} />

            {/* Top Meta */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="text-[11px] font-sans font-medium tracking-[0.16em] uppercase text-hub-200/80">
                {game.studio} · {game.releaseYear}
              </span>
              <span className="text-[10px] font-sans tracking-[0.14em] uppercase px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-hub-200/75 whitespace-nowrap">
                Concept Art
              </span>
            </div>

            {/* Bottom Content */}
            <div className="relative z-10 space-y-4">
              <div>
                <p
                  className="text-xs font-sans font-semibold tracking-[0.2em] uppercase mb-2"
                  style={{ color: game.accent }}
                >
                  {game.genre}
                </p>
                <h3 className="font-display font-extrabold text-xl sm:text-3xl text-white tracking-tight group-hover:text-electric-cyan transition-colors duration-300">
                  {game.title}
                </h3>
              </div>

              <p className="text-sm text-hub-200/85 font-sans font-light leading-relaxed line-clamp-2">
                {game.tagline}
              </p>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {game.playModes.map((mode) => (
                    <span
                      key={mode}
                      className="text-[11px] font-sans font-medium px-2.5 sm:px-3 py-1 rounded-full bg-white/[0.07] border border-white/10 text-hub-100"
                    >
                      {mode}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedGame(game)}
                  aria-label={`Explore ${game.title}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-hub-950 font-sans text-[11px] font-bold tracking-[0.12em] uppercase hover:bg-electric-cyan active:scale-[0.98] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
                >
                  <span>Explore</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Native Accessible Game Discovery Modal */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="game-dialog-title"
        onClose={() => {
          if (dialogRef.current) dialogRef.current.returnValue = '';
          setSelectedGame(null);
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-2xl bg-hub-900 border border-white/15 p-0 text-white shadow-2xl overflow-hidden"
      >
        {selectedGame && (
          <div className="relative p-6 sm:p-10">
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-[90px] opacity-30 pointer-events-none"
              style={{
                background: `radial-gradient(circle, ${selectedGame.accent} 0%, transparent 70%)`,
              }}
            />

            <div className="relative z-10 flex items-start justify-between gap-4 mb-6">
              <div>
                <p
                  className="text-xs font-sans font-semibold tracking-[0.22em] uppercase mb-2"
                  style={{ color: selectedGame.accent }}
                >
                  {selectedGame.genre} · {selectedGame.studio}
                </p>
                <h1
                  id="game-dialog-title"
                  className="font-display font-black text-2xl sm:text-4xl tracking-tight text-white uppercase"
                >
                  {selectedGame.title}
                </h1>
              </div>

              <button
                type="button"
                autoFocus
                onClick={handleCloseDialog}
                aria-label="Close game details"
                className="flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.08] border border-white/15 text-hub-200 hover:text-white hover:border-electric-cyan/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="relative z-10 text-sm sm:text-base text-hub-200 font-sans font-light leading-relaxed mb-8">
              {selectedGame.tagline}
            </p>

            <div className="relative z-10 space-y-3 pt-6 border-t border-white/10">
              <span className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-hub-400 block">
                Supported Access Tiers
              </span>
              <div className="flex flex-wrap gap-2.5">
                {selectedGame.playModes.map((mode) => (
                  <span
                    key={mode}
                    className="text-xs font-sans font-medium px-4 py-2 rounded-full bg-white/[0.06] border border-white/10 text-white"
                  >
                    {mode}
                  </span>
                ))}
              </div>
              <p className="text-xs text-hub-400 font-sans pt-2">
                Catalog preview entry ({selectedGame.releaseYear}). Live launch & download endpoints will connect in a future release.
              </p>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
