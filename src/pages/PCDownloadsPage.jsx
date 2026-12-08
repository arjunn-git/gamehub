import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Download,
  ArrowUpRight,
  Monitor,
  HardDrive,
  Cpu,
  CheckCircle,
  Search,
  X,
} from 'lucide-react';
import { GAMES } from '../data/games';
import { GameArtBackdrop } from '../components/game/GameArtBackdrop';
import { DownloadConfirmDialog } from '../components/game/DownloadConfirmDialog';

const PC_GENRES = ['All', 'Action', 'Adventure', 'Shooting', 'Racing', 'Indie'];
const PC_OS_FILTERS = ['All', 'Windows', 'macOS', 'Linux'];
const PC_PRICE_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'free', label: 'Free to Play' },
  { id: 'paid', label: 'Paid / Store' },
];
const PC_SORTS = [
  { id: 'popular', label: 'Most Popular' },
  { id: 'newest', label: 'Newest' },
  { id: 'az', label: 'A → Z' },
];

/**
 * PC Downloads Catalogue Page.
 * Supports search, genre, free/paid, OS filtering, sorting, and verified HTTPS download confirmation.
 */
export function PCDownloadsPage() {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('All');
  const [osFilter, setOsFilter] = useState('All');
  const [priceFilter, setPriceFilter] = useState('free');
  const [sortBy, setSortBy] = useState('popular');
  const [selectedDownloadGame, setSelectedDownloadGame] = useState(null);

  const pcGames = useMemo(() => {
    let list = GAMES.filter((g) => g.platforms.includes('pc') && g.status === 'available');

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.developer.toLowerCase().includes(q) ||
          g.genre.toLowerCase().includes(q)
      );
    }

    if (genre !== 'All') {
      const gKey = genre.toLowerCase();
      list = list.filter(
        (g) => g.categories.includes(gKey) || g.genre.toLowerCase().includes(gKey)
      );
    }

    if (osFilter !== 'All') {
      list = list.filter((g) =>
        g.downloadInfo?.os?.some((o) => o.toLowerCase().includes(osFilter.toLowerCase()))
      );
    }

    if (priceFilter === 'free') {
      list = list.filter((g) => g.tags.includes('Free to Play'));
    } else if (priceFilter === 'paid') {
      list = list.filter((g) => !g.tags.includes('Free to Play'));
    }

    if (sortBy === 'popular') {
      list.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    } else if (sortBy === 'newest') {
      list.sort((a, b) => b.releaseYear - a.releaseYear);
    } else if (sortBy === 'az') {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }

    return list;
  }, [query, genre, osFilter, priceFilter, sortBy]);

  return (
    <div className="min-h-screen bg-hub-950 text-hub-100">
      {/* ── Hero ── */}
      <div className="relative pt-32 pb-14 px-5 sm:px-10 lg:px-20 border-b border-white/[0.06] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-40 left-1/3 w-[700px] h-[400px] rounded-full blur-[130px] opacity-15 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #38bdf8 0%, #0070f3 50%, transparent 80%)' }}
        />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-3 mb-5">
            <Download className="w-5 h-5 text-sky-400" />
            <span className="font-sans text-xs font-semibold tracking-[0.26em] uppercase text-sky-400">
              PC Downloads
            </span>
          </div>
          <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white uppercase">
            NATIVE FIDELITY.
          </h1>
          <p className="mt-4 text-sm sm:text-lg text-hub-300 font-sans font-light max-w-2xl leading-relaxed">
            Authorized PC builds sourced directly from official studios and verified HTTPS distribution
            platforms. Uncapped frame rates, ray tracing, and full hardware acceleration.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            {[
              { icon: CheckCircle, label: 'Verified HTTPS Sources' },
              { icon: Monitor, label: 'Windows, macOS & Linux' },
              { icon: HardDrive, label: 'Official Publisher Links' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-sm font-sans text-hub-300">
                <Icon className="w-4 h-4 text-sky-400" />
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Search & Filters ── */}
      <div className="sticky top-20 z-30 bg-hub-950/90 backdrop-blur-xl border-b border-white/[0.07] py-4 px-5 sm:px-10 lg:px-20">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-hub-400 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search PC games, studios..."
                className="w-full pl-10 pr-10 py-2 rounded-full bg-hub-900/80 border border-white/10 text-sm font-sans text-hub-100 placeholder-hub-400 focus:outline-none focus:border-sky-400/60"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-hub-400 hover:text-white"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Price & Sort */}
            <div className="flex flex-wrap items-center gap-2">
              {PC_PRICE_FILTERS.map((pf) => (
                <button
                  key={pf.id}
                  type="button"
                  onClick={() => setPriceFilter(pf.id)}
                  className={`px-3 py-1.5 rounded-full border text-[11px] font-sans font-semibold uppercase tracking-wider transition-colors ${
                    priceFilter === pf.id
                      ? 'bg-sky-400 text-hub-950 border-sky-400'
                      : 'border-white/10 text-hub-300 hover:text-white'
                  }`}
                >
                  {pf.label}
                </button>
              ))}

              <select
                aria-label="Sort PC games"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-1.5 rounded-full bg-hub-900 border border-white/15 text-[11px] font-sans font-semibold uppercase tracking-wider text-hub-200 focus:outline-none focus:border-sky-400"
              >
                {PC_SORTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Genre + OS */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {PC_GENRES.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGenre(g)}
                  className={`px-3 py-1 rounded-full border text-[11px] font-sans font-medium uppercase tracking-wider transition-colors ${
                    genre === g
                      ? 'bg-white text-hub-950 border-white'
                      : 'border-white/10 text-hub-300 hover:text-white'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {PC_OS_FILTERS.map((os) => (
                <button
                  key={os}
                  type="button"
                  onClick={() => setOsFilter(os)}
                  className={`px-3 py-1 rounded-full border text-[11px] font-sans font-medium uppercase tracking-wider transition-colors ${
                    osFilter === os
                      ? 'bg-electric-cyan/20 border-electric-cyan/50 text-electric-cyan'
                      : 'border-white/10 text-hub-400 hover:text-white'
                  }`}
                >
                  {os}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Game list ── */}
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-20 py-12 sm:py-16">
        {pcGames.length === 0 ? (
          <div className="text-center py-20 text-hub-400 font-sans">
            <p className="text-lg font-semibold text-hub-200">No PC titles match your filters</p>
            <p className="text-sm mt-1">Try clearing your search or OS filter.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {pcGames.map((game) => (
              <PCGameRow
                key={game.id}
                game={game}
                onDownload={() => setSelectedDownloadGame(game)}
              />
            ))}
          </div>
        )}

        {/* Legal notice */}
        <div className="mt-14 p-6 rounded-2xl bg-hub-900/50 border border-white/[0.07]">
          <p className="text-xs font-sans text-hub-400 leading-relaxed">
            <strong className="text-hub-300">Distribution Notice:</strong> GAMEHUB links directly to verified
            HTTPS publisher download pages (Steam, Epic Games Store, EA App, official sites). We do not host,
            store, or distribute copyrighted commercial game binaries.
          </p>
        </div>
      </div>

      <DownloadConfirmDialog
        game={selectedDownloadGame}
        onClose={() => setSelectedDownloadGame(null)}
      />
    </div>
  );
}

function PCGameRow({ game, onDownload }) {
  const isFree = game.tags.includes('Free to Play') || game.tags.includes('Free to Download');

  return (
    <article className="group relative rounded-2xl border border-white/10 hover:border-white/20 bg-hub-900/40 overflow-hidden transition-colors duration-300">
      <div className="flex flex-col sm:flex-row gap-0">
        {/* Art thumbnail */}
        <div className="relative w-full sm:w-56 h-44 sm:h-auto flex-shrink-0 overflow-hidden">
          <GameArtBackdrop game={game} />
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-6 sm:p-8 gap-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p
                className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase mb-1"
                style={{ color: game.accent }}
              >
                {game.genre}
              </p>
              <h2 className="font-display font-black text-xl sm:text-2xl text-white tracking-tight group-hover:text-electric-cyan transition-colors duration-300">
                {game.title}
              </h2>
              <p className="text-xs text-hub-400 font-sans mt-0.5">
                {game.developer} · {game.releaseYear}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`text-xs font-sans font-bold tracking-[0.12em] uppercase px-3 py-1 rounded-full border ${
                  isFree
                    ? 'bg-emerald-500/15 border-emerald-500/25 text-emerald-400'
                    : 'bg-amber-500/15 border-amber-500/25 text-amber-300'
                }`}
              >
                {isFree ? 'Free' : 'Paid'}
              </span>
              {game.rating && (
                <span className="text-xs font-mono font-bold text-emerald-400 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                  ★ {game.rating}
                </span>
              )}
            </div>
          </div>

          <p className="text-sm text-hub-300 font-sans font-light leading-relaxed line-clamp-2">
            {game.description}
          </p>

          {/* System at-a-glance */}
          {game.downloadInfo && (
            <div className="flex flex-wrap gap-4 text-xs font-sans text-hub-400">
              <span className="flex items-center gap-1.5">
                <HardDrive className="w-3.5 h-3.5" />
                {game.downloadInfo.size}
              </span>
              <span className="flex items-center gap-1.5">
                <Monitor className="w-3.5 h-3.5" />
                {game.downloadInfo.os.join(' / ')}
              </span>
              <span className="flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" />
                {game.downloadInfo.source}
              </span>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 mt-auto pt-2">
            {game.downloadInfo?.downloadUrl && (
              <button
                type="button"
                onClick={onDownload}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-hub-950 font-sans text-xs font-bold tracking-[0.14em] uppercase hover:bg-sky-300 active:scale-[0.98] transition-all duration-300"
              >
                <Download className="w-3.5 h-3.5" />
                {isFree ? 'Download Free' : 'Get on Official Store'}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
            <Link
              to={`/games/${game.id}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 text-hub-200 font-sans text-xs font-semibold tracking-[0.14em] uppercase hover:border-white/30 hover:text-white transition-all duration-200"
            >
              Details &amp; Specs
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
