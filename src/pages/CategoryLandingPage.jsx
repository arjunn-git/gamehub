import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';
import { GAMES } from '../data/games';
import { GameArtBackdrop } from '../components/game/GameArtBackdrop';
import { LANDING_CONFIGS } from '../data/landingPages';

export function CategoryLandingPage({ slug }) {
  const config = LANDING_CONFIGS[slug] ?? LANDING_CONFIGS['free-browser-games'];
  const items = useMemo(() => GAMES.filter(config.filter), [config]);

  return (
    <div className="min-h-screen bg-hub-950 text-hub-100 pt-32 pb-20 px-5 sm:px-10 lg:px-20">

      <div className="max-w-7xl mx-auto space-y-12">
        <div className="space-y-4">
          <Link to="/games" className="inline-flex items-center gap-2 text-xs text-hub-400 hover:text-white">
            <ArrowLeft className="w-3.5 h-3.5" /> All Games
          </Link>
          <span className="text-xs font-sans font-semibold tracking-[0.24em] uppercase text-electric-cyan block">
            {config.eyebrow}
          </span>
          <h1 className="font-display font-black text-4xl sm:text-6xl text-white uppercase">
            {config.title}
          </h1>
          <p className="text-sm sm:text-lg text-hub-300 font-sans font-light max-w-2xl">
            {config.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((game) => (
            <Link
              key={game.id}
              to={`/games/${game.id}`}
              className="group relative flex flex-col rounded-2xl overflow-hidden border border-white/10 hover:border-electric-cyan/40 bg-hub-900/50 min-h-[320px]"
            >
              <div className="relative h-44 overflow-hidden">
                <GameArtBackdrop game={game} />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: game.accent }}>
                    {game.genre}
                  </p>
                  <h2 className="font-display font-bold text-lg text-white group-hover:text-electric-cyan transition-colors">
                    {game.title}
                  </h2>
                  <p className="text-xs text-hub-300 mt-1 line-clamp-2">{game.tagline}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-electric-cyan">
                  Explore <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
