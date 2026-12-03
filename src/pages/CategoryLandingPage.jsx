import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';
import { GAMES } from '../data/games';
import { GameArtBackdrop } from '../components/game/GameArtBackdrop';
import { SEOHead } from '../components/seo/SEOHead';

const LANDING_CONFIGS = {
  'free-browser-games': {
    title: 'Free Browser Games',
    eyebrow: 'Instant Play · Zero Install',
    description:
      'Play verified HTML5 and WebGL browser games instantly on desktop or mobile with zero downloads.',
    filter: (g) => g.platforms.includes('browser') && g.status === 'available',
  },
  'online-racing-games': {
    title: 'Online Racing Games',
    eyebrow: 'High-Speed Tracks',
    description:
      'Discover arcade and street racing games playable in your browser or available for PC download.',
    filter: (g) => g.categories.includes('racing'),
  },
  'online-puzzle-games': {
    title: 'Online Puzzle Games',
    eyebrow: 'Logic & Strategy',
    description:
      'Challenge your mind with classic and modern puzzle games built for instant browser play.',
    filter: (g) => g.categories.includes('strategy') || g.genre.toLowerCase().includes('puzzle'),
  },
  'free-arcade-games': {
    title: 'Free Arcade Games',
    eyebrow: 'Classic & Neon Action',
    description:
      'Jump into fast-paced arcade and space shooter titles directly in your browser.',
    filter: (g) => g.categories.includes('action') && g.platforms.includes('browser'),
  },
  'free-pc-games': {
    title: 'Free PC Games',
    eyebrow: 'Official Free-to-Play',
    description:
      'Explore authorized free-to-play PC games linked directly to official publisher storefronts.',
    filter: (g) => g.platforms.includes('pc') && g.tags.includes('Free to Play'),
  },
  'new-indie-games': {
    title: 'New Indie Games',
    eyebrow: 'Independent Studios',
    description:
      'Curated indie games across browser and PC, highlighting original mechanics and handcrafted worlds.',
    filter: (g) => g.categories.includes('indie'),
  },
};

export function CategoryLandingPage({ slug }) {
  const config = LANDING_CONFIGS[slug] ?? LANDING_CONFIGS['free-browser-games'];
  const items = useMemo(() => GAMES.filter(config.filter), [config]);

  return (
    <div className="min-h-screen bg-hub-950 text-hub-100 pt-32 pb-20 px-5 sm:px-10 lg:px-20">
      <SEOHead
        title={config.title}
        description={config.description}
        path={`/${slug}`}
        structuredData={[
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
              { '@type': 'ListItem', position: 2, name: config.title, item: `/${slug}` },
            ],
          },
        ]}
      />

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
