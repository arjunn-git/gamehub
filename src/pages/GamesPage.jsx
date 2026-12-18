import React, { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, ArrowUpRight, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { CATEGORIES, PLATFORMS, SORT_OPTIONS, filterGames } from '../data/games';
import { GameArtBackdrop } from '../components/game/GameArtBackdrop';

// ── Status badge ────────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  if (status === 'coming-soon')
    return (
      <span className="text-[10px] font-sans font-semibold tracking-[0.14em] uppercase px-2.5 py-1 rounded-full bg-electric-violet/15 border border-electric-violet/30 text-electric-violet whitespace-nowrap">
        Coming Soon
      </span>
    );
  if (status === 'beta')
    return (
      <span className="text-[10px] font-sans font-semibold tracking-[0.14em] uppercase px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 whitespace-nowrap">
        Beta
      </span>
    );
  return (
    <span className="text-[10px] font-sans font-semibold tracking-[0.14em] uppercase px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 whitespace-nowrap">
      Available
    </span>
  );
}

// ── Platform pills ──────────────────────────────────────────────────────────
function PlatformPill({ platform }) {
  const map = {
    browser: { label: 'Browser', color: 'text-electric-cyan border-electric-cyan/30 bg-electric-cyan/[0.07]' },
    pc: { label: 'PC', color: 'text-sky-300 border-sky-300/30 bg-sky-300/[0.07]' },
    cloud: { label: 'Cloud', color: 'text-electric-violet border-electric-violet/30 bg-electric-violet/[0.07]' },
  };
  const { label, color } = map[platform] ?? { label: PLATFORMS.find(({ id }) => id === platform)?.label ?? platform, color: 'text-hub-200 border-white/15' };
  return (
    <span className={`text-[10px] font-sans font-medium px-2 py-0.5 rounded-full border ${color}`}>
      {label}
    </span>
  );
}

// ── Rating chip ─────────────────────────────────────────────────────────────
function RatingChip({ rating }) {
  if (!rating) return null;
  const color = rating >= 90 ? 'text-emerald-400' : rating >= 80 ? 'text-amber-400' : 'text-hub-300';
  return <span className={`font-mono text-xs font-bold ${color}`}>{rating}</span>;
}

// ── Single Game Card ─────────────────────────────────────────────────────────
const PAGE_SIZE = 18;

function GameCard({ game }) {
  return (
    <Link
      to={`/games/${game.id}`}
      className="group relative flex flex-col rounded-2xl overflow-hidden border border-white/10 hover:border-white/25 transition-all duration-500 bg-hub-900/50 min-h-[340px] focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
      aria-label={`View ${game.title}`}
    >
      {/* Art / Banner area */}
      <div className="relative h-48 flex-shrink-0 overflow-hidden">
        <GameArtBackdrop game={game} />
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
          <StatusBadge status={game.status} />
          <RatingChip rating={game.rating} />
        </div>
        {/* Platform pills */}
        <div className="absolute bottom-3 left-3 flex flex-wrap gap-1 z-10">
          {game.platforms.map((p) => (
            <PlatformPill key={p} platform={p} />
          ))}
        </div>
      </div>

      {/* Info */}
      <div className="relative z-10 p-5 flex flex-col flex-1 gap-3">
        <div>
          <p
            className="text-[11px] font-sans font-semibold tracking-[0.18em] uppercase mb-1"
            style={{ color: game.accent }}
          >
            {game.genre}
          </p>
          <h3 className="font-display font-extrabold text-lg text-white tracking-tight leading-tight group-hover:text-electric-cyan transition-colors duration-300">
            {game.title}
          </h3>
        </div>

        <p className="text-xs text-hub-300 font-sans font-light leading-relaxed line-clamp-2 flex-1">
          {game.tagline}
        </p>

        <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2">
          <span className="text-[11px] font-sans text-hub-400">
            {game.developer} · {game.releaseYear}
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-sans font-semibold tracking-[0.1em] uppercase text-electric-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            View <ArrowUpRight className="w-3 h-3" />
          </span>
        </div>
      </div>
    </Link>
  );
}

// ── Filter Bar ───────────────────────────────────────────────────────────────
function FilterBar({ categoryId, setCategoryId, platformId, setPlatformId, sortId, setSortId, query, setQuery, totalCount }) {
  const [filtersOpen, setFiltersOpen] = useState(false);

  return (
    <div className="sticky top-20 z-30 bg-hub-950/90 backdrop-blur-xl border-b border-white/[0.07] py-4 px-5 sm:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto space-y-4">
        {/* Search + filter toggle row */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-hub-400 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search games, genres, studios…"
              className="w-full pl-10 pr-10 py-2.5 rounded-full bg-hub-900/80 border border-white/10 text-sm font-sans text-hub-100 placeholder-hub-400 focus:outline-none focus:border-electric-cyan/60 transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-hub-400 hover:text-white transition-colors"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setFiltersOpen((v) => !v)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs font-sans font-semibold tracking-wider uppercase transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan ${
              filtersOpen
                ? 'bg-electric-cyan text-hub-950 border-electric-cyan'
                : 'bg-hub-900/70 border-white/10 text-hub-200 hover:border-white/25 hover:text-white'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filters
            <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${filtersOpen ? 'rotate-180' : ''}`} />
          </button>

          <span className="hidden sm:block text-xs font-sans text-hub-400 whitespace-nowrap">
            {totalCount} title{totalCount !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Expanded filter row */}
        {filtersOpen && (
          <div className="flex flex-col sm:flex-row gap-4 pt-1">
            {/* Platform */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-sans font-semibold tracking-[0.18em] uppercase text-hub-400 mr-1">
                Platform
              </span>
              {PLATFORMS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPlatformId(p.id)}
                  className={`px-3 py-1 rounded-full border text-[11px] font-sans font-medium tracking-wider uppercase transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan ${
                    platformId === p.id
                      ? 'bg-electric-cyan text-hub-950 border-electric-cyan'
                      : 'border-white/10 text-hub-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2 flex-wrap sm:ml-auto">
              <span className="text-[11px] font-sans font-semibold tracking-[0.18em] uppercase text-hub-400 mr-1">
                Sort
              </span>
              {SORT_OPTIONS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSortId(s.id)}
                  className={`px-3 py-1 rounded-full border text-[11px] font-sans font-medium tracking-wider uppercase transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan ${
                    sortId === s.id
                      ? 'bg-white/[0.1] border-white/30 text-white'
                      : 'border-white/10 text-hub-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Category tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryId(cat.id)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full border text-[11px] font-sans font-semibold tracking-[0.14em] uppercase transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan whitespace-nowrap ${
                categoryId === cat.id
                  ? 'bg-white text-hub-950 border-white'
                  : 'border-white/10 text-hub-300 hover:border-white/25 hover:text-white bg-transparent'
              }`}
            >
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────
export function GamesPage() {
  const [categoryId, setCategoryId] = useState('all');
  const [platformId, setPlatformId] = useState('all');
  const [sortId, setSortId] = useState('featured');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const results = useMemo(
    () => filterGames({ categoryId, platformId, query, sortId }).filter((game) => game.status === 'available'),
    [categoryId, platformId, query, sortId]
  );

  const handleCategoryChange = useCallback((id) => {
    setVisibleCount(PAGE_SIZE);
    setCategoryId(id);
    // Auto-sync platform filter for convenience
    if (id === 'browser') setPlatformId('browser');
    else if (id === 'pc') setPlatformId('pc');
    else if (id === 'cloud') setPlatformId('cloud');
    else setPlatformId('all');
  }, []);

  return (
    <div className="min-h-screen bg-hub-950 text-hub-100">
      {/* Page hero banner */}
      <div className="relative pt-32 pb-14 px-5 sm:px-10 lg:px-20 border-b border-white/[0.06] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full blur-[120px] opacity-20 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #00f0ff 0%, #8b5cf6 50%, transparent 80%)' }}
        />
        <div className="max-w-7xl mx-auto relative z-10">
          <span className="font-sans text-xs font-semibold tracking-[0.26em] uppercase text-electric-cyan block mb-4">
            Game Library
          </span>
          <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white uppercase">
            ALL TITLES.
          </h1>
          <p className="mt-4 text-sm sm:text-lg text-hub-300 font-sans font-light max-w-2xl">
            Play browser games and find official stores for PC and console releases.
          </p>
        </div>
      </div>

      {/* Sticky filter bar */}
      <FilterBar
        categoryId={categoryId}
        setCategoryId={handleCategoryChange}
        platformId={platformId}
        setPlatformId={(value) => { setPlatformId(value); setVisibleCount(PAGE_SIZE); }}
        sortId={sortId}
        setSortId={(value) => { setSortId(value); setVisibleCount(PAGE_SIZE); }}
        query={query}
        setQuery={(value) => { setQuery(value); setVisibleCount(PAGE_SIZE); }}
        totalCount={results.length}
      />

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-20 py-10 sm:py-14">
        {results.length === 0 ? (
          <div className="text-center py-24 text-hub-400 font-sans">
            <div className="text-5xl mb-4">◈</div>
            <p className="text-lg font-semibold text-hub-200">No titles found</p>
            <p className="text-sm mt-2">Try adjusting your filters or search term.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
              {results.slice(0, visibleCount).map((game) => (
                <GameCard key={game.id} game={game} />
              ))}
            </div>
            {results.length > PAGE_SIZE && (
              <div className="mt-8 flex flex-col items-center gap-4">
                <p role="status" className="text-sm text-hub-300">
                  Showing {Math.min(visibleCount, results.length)} of {results.length} games
                </p>
                {visibleCount < results.length && (
                  <button type="button" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                    className="rounded-full border border-white/20 px-6 py-3 text-sm font-bold hover:border-electric-cyan focus-visible:outline-electric-cyan">
                    Show more games
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
