import React, { useState, useEffect, useRef, Suspense } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Maximize2,
  Minimize2,
  ExternalLink,
  RefreshCw,
  Keyboard,
  Globe,
  AlertTriangle,
  LogOut,
  ArrowUpRight,
} from 'lucide-react';
import { GAMES, getGameById } from '../data/games';
import { EMBEDDED_GAMES } from '../games';
import { GameArtBackdrop } from '../components/game/GameArtBackdrop';
import { useAuth } from '../context/AuthContext';
import { recordRecentlyPlayed } from '../services/libraryService';

/**
 * Browser Game Launch Page.
 * Supports both native embedded HTML5 Canvas games (lazy-loaded) and
 * sandboxed external HTML5 game URLs with fullscreen, instructions,
 * Exit Game, and related games below the viewport.
 */
export function BrowserGamePage() {
  const { gameId } = useParams();
  const navigate = useNavigate();
  const game = getGameById(gameId);

  const iframeRef = useRef(null);
  const containerRef = useRef(null);

  const [loaded, setLoaded] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [sessionKey, setSessionKey] = useState(0);

  const EmbeddedComponent = EMBEDDED_GAMES[gameId] ?? null;
  const isEmbedded = game?.launchType === 'embedded' && EmbeddedComponent;

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const { user } = useAuth();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (user?.id && gameId) {
      recordRecentlyPlayed(user.id, gameId).catch(() => {});
    }
  }, [gameId, user?.id]);

  if (!game) {
    return (
      <div className="min-h-screen bg-hub-950 flex flex-col items-center justify-center gap-6 text-hub-300">
        <span className="text-5xl font-display font-black text-white">404</span>
        <p className="font-sans">Game not found.</p>
        <Link
          to="/games"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-hub-950 font-sans text-sm font-bold tracking-wider uppercase hover:bg-electric-cyan transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>
      </div>
    );
  }

  if (!game.platforms.includes('browser') || game.status !== 'available') {
    return (
      <div className="min-h-screen bg-hub-950 flex flex-col items-center justify-center gap-6 text-hub-300 px-5">
        <Globe className="w-12 h-12 text-hub-500" />
        <p className="font-sans text-lg text-center text-hub-200">
          This game is not available for browser play.
        </p>
        <Link
          to={`/games/${game.id}`}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-hub-950 font-sans text-sm font-bold tracking-wider uppercase hover:bg-electric-cyan transition-colors"
        >
          View Game Details
        </Link>
      </div>
    );
  }

  const toggleFullscreen = async () => {
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      try {
        await el.requestFullscreen();
      } catch {
        /* ignore if denied */
      }
    } else {
      document.exitFullscreen();
    }
  };

  const reloadGame = () => {
    setLoaded(false);
    setBlocked(false);
    setSessionKey((k) => k + 1);
    if (iframeRef.current) {
      // eslint-disable-next-line no-self-assign
      iframeRef.current.src = iframeRef.current.src;
    }
  };

  const relatedGames = GAMES.filter(
    (g) => g.id !== game.id && g.platforms.includes('browser') && g.status === 'available'
  ).slice(0, 3);

  return (
    <div className="min-h-screen bg-hub-950 text-hub-100 flex flex-col">
      {/* ── Top Control Bar ── */}
      <header className="sticky top-0 z-50 flex items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-hub-950/95 backdrop-blur-xl border-b border-white/[0.08]">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => navigate(`/games/${game.id}`)}
            className="flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs font-sans font-semibold uppercase tracking-wider text-hub-200 hover:text-white hover:border-white/25 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Exit Game</span>
          </button>
          <div className="min-w-0">
            <span
              className="text-[10px] font-sans font-semibold tracking-[0.18em] uppercase block"
              style={{ color: game.accent }}
            >
              {game.genre}
            </span>
            <span className="font-display font-bold text-sm text-white truncate block">
              {game.title}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={reloadGame}
            className="flex items-center justify-center w-8 h-8 rounded-full bg-white/[0.06] border border-white/10 text-hub-200 hover:text-white transition-colors"
            aria-label="Restart game"
            title="Restart"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>

          {!isEmbedded && game.browserLaunchUrl && (
            <a
              href={game.browserLaunchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-8 h-8 rounded-full bg-white/[0.06] border border-white/10 text-hub-200 hover:text-white transition-colors"
              aria-label="Open in new tab"
              title="Open in new tab"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}

          <button
            type="button"
            onClick={toggleFullscreen}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-electric-cyan/10 border border-electric-cyan/30 text-electric-cyan text-xs font-sans font-semibold tracking-wider uppercase hover:bg-electric-cyan/20 transition-colors"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span>{isFullscreen ? 'Exit FS' : 'Fullscreen'}</span>
          </button>
        </div>
      </header>

      {/* ── Gameplay Viewport ── */}
      <div
        ref={containerRef}
        className="relative w-full bg-hub-950 border-b border-white/[0.08]"
        style={{ height: 'min(78vh, 720px)', minHeight: '460px' }}
      >
        {isEmbedded ? (
          <Suspense
            fallback={
              <div className="w-full h-full flex flex-col items-center justify-center gap-4 bg-hub-950">
                <div className="w-10 h-10 rounded-full border-2 border-electric-cyan border-t-transparent animate-spin" />
                <p className="font-mono text-xs uppercase tracking-widest text-electric-cyan">
                  Initializing {game.shortTitle}...
                </p>
              </div>
            }
          >
            <EmbeddedComponent key={sessionKey} />
          </Suspense>
        ) : (
          <>
            {!loaded && !blocked && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-5 bg-hub-950">
                <div className="relative w-28 h-28 rounded-2xl overflow-hidden border border-white/10">
                  <GameArtBackdrop game={game} animate={false} />
                </div>
                <p className="font-mono text-xs uppercase tracking-widest text-electric-cyan">
                  Loading {game.shortTitle}...
                </p>
              </div>
            )}

            {blocked ? (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-5 bg-hub-950 px-6 text-center">
                <AlertTriangle className="w-12 h-12 text-amber-400" />
                <div className="max-w-md space-y-2">
                  <h2 className="font-display font-bold text-xl text-white">
                    Iframe Embedding Restricted
                  </h2>
                  <p className="text-sm text-hub-300">
                    {game.title} restricts iframe embedding. Launch it directly in a new tab below.
                  </p>
                </div>
                <a
                  href={game.browserLaunchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-hub-950 font-sans text-xs font-bold tracking-wider uppercase hover:bg-electric-cyan"
                >
                  <ExternalLink className="w-4 h-4" /> Open in New Tab
                </a>
              </div>
            ) : (
              <iframe
                ref={iframeRef}
                src={game.browserLaunchUrl}
                title={game.title}
                className="w-full h-full border-0"
                allow="fullscreen; gamepad"
                sandbox="allow-scripts allow-same-origin allow-forms allow-pointer-lock allow-popups"
                onLoad={() => setLoaded(true)}
                onError={() => setBlocked(true)}
              />
            )}
          </>
        )}
      </div>

      {/* ── Below Viewport: Controls, Info & Related Games ── */}
      <div className="max-w-6xl mx-auto w-full px-5 sm:px-10 py-10 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Controls & Instructions */}
          <div className="rounded-2xl border border-white/10 bg-hub-900/50 p-6 space-y-4">
            <div className="flex items-center gap-2 text-electric-cyan">
              <Keyboard className="w-4 h-4" />
              <h2 className="font-display font-bold text-sm uppercase tracking-wider text-white">
                Controls &amp; Instructions
              </h2>
            </div>
            <ul className="space-y-2 text-sm text-hub-300 font-sans">
              {(game.controls ?? ['Use keyboard or mouse inside the game viewport.']).map((ctrl) => (
                <li key={ctrl} className="flex items-start gap-2">
                  <span className="text-electric-cyan mt-1">•</span>
                  <span>{ctrl}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Game Info */}
          <div className="rounded-2xl border border-white/10 bg-hub-900/50 p-6 space-y-3">
            <h2 className="font-display font-bold text-sm uppercase tracking-wider text-white">
              About {game.shortTitle}
            </h2>
            <p className="text-sm text-hub-300 font-sans font-light leading-relaxed">
              {game.description}
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono text-hub-400">
              <span>Developer: {game.developer}</span>
              {game.license && <span>License: {game.license}</span>}
            </div>
          </div>
        </div>

        {/* Related Browser Games */}
        {relatedGames.length > 0 && (
          <section className="space-y-5">
            <h2 className="font-display font-bold text-xl text-white uppercase tracking-tight">
              More Playable Browser Games
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {relatedGames.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/play/${rel.id}`}
                  className="group relative rounded-2xl border border-white/10 hover:border-electric-cyan/40 bg-hub-900/50 p-5 overflow-hidden transition-all"
                >
                  <p className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase mb-1" style={{ color: rel.accent }}>
                    {rel.genre}
                  </p>
                  <h3 className="font-display font-bold text-base text-white group-hover:text-electric-cyan transition-colors">
                    {rel.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-sans text-hub-400 group-hover:text-white">
                    Play Now <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
