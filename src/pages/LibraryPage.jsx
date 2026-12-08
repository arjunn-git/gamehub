import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2, Globe, Download, Clock, ArrowUpRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getFavorites, removeFavorite, getRecentlyPlayed } from '../services/libraryService';
import { GAMES, getGameById } from '../data/games';

export function LibraryPage() {
  const { user } = useAuth();
  return <LibraryContents key={user?.id ?? 'guest'} userId={user?.id} />;
}

function LibraryContents({ userId }) {
  const [favorites, setFavorites] = useState([]);
  const [recent, setRecent] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([getFavorites(userId), getRecentlyPlayed(userId, 8)])
      .then(([saved, history]) => {
        if (active) {
          setFavorites(saved);
          setRecent(history);
        }
      })
      .catch(() => {
        if (active) setError('Could not load your library.');
      });
    return () => { active = false; };
  }, [userId]);

  const handleRemoveFav = async (gameId) => {
    try {
      await removeFavorite(userId, gameId);
      setFavorites((prev) => prev.filter((f) => f.game_id !== gameId));
      setError('');
    } catch {
      setError('Could not remove this favourite.');
    }
  };

  const browserGames = GAMES.filter((g) => g.platforms.includes('browser') && g.status === 'available');
  const pcGames = GAMES.filter((g) => g.downloadInfo && g.status === 'available' && !g.tags.includes('Paid'));

  return (
    <div className="min-h-screen bg-hub-950 text-hub-100 pt-32 pb-20 px-5 sm:px-10 lg:px-20">
      <div className="max-w-6xl mx-auto space-y-14">
        <div>
          <span className="text-xs font-sans font-semibold tracking-[0.26em] uppercase text-electric-cyan block mb-3">
            Personal Collection
          </span>
          <h1 className="font-display font-black text-4xl sm:text-6xl text-white uppercase">
            MY LIBRARY.
          </h1>
          {!userId && <p className="mt-3 text-sm text-hub-300">Your guest library is saved in this browser.</p>}
          {error && <p role="status" className="mt-3 text-sm text-rose-300">{error}</p>}
        </div>

        {/* Favourites */}
        <section className="space-y-5">
          <h2 className="font-display font-bold text-xl text-white flex items-center gap-2">
            <Heart className="w-5 h-5 text-electric-cyan" /> Saved Favourites
          </h2>
          {favorites.length === 0 ? (
            <p className="text-sm text-hub-400">
              No saved favourites yet. Visit any game page to add it to your library.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {favorites.map((fav) => {
                const game = getGameById(fav.game_id);
                if (!game) return null;
                return (
                  <div
                    key={fav.game_id}
                    className="rounded-2xl border border-white/10 bg-hub-900/50 p-5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-electric-cyan">{game.genre}</p>
                      <Link to={`/games/${game.id}`} className="font-display font-bold text-base text-white hover:text-electric-cyan">
                        {game.title}
                      </Link>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveFav(game.id)}
                      aria-label={`Remove ${game.title}`}
                      className="p-2 rounded-full bg-white/5 hover:bg-rose-500/20 text-hub-400 hover:text-rose-300 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Recently Played */}
        <section className="space-y-5">
          <h2 className="font-display font-bold text-xl text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-electric-violet" /> Recently Played
          </h2>
          {recent.length === 0 ? (
            <p className="text-sm text-hub-400">Launch a browser game to start tracking your activity.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {recent.map((r) => {
                const game = getGameById(r.game_id);
                if (!game) return null;
                return (
                  <Link
                    key={r.game_id}
                    to={`/play/${game.id}`}
                    className="rounded-2xl border border-white/10 hover:border-electric-violet/40 bg-hub-900/50 p-5 flex items-center justify-between"
                  >
                    <div>
                      <p className="font-display font-bold text-base text-white">{game.title}</p>
                      <p className="text-xs text-hub-400">Continue playing</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-electric-violet" />
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        {/* Quick Access: Browser & PC */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="rounded-2xl border border-white/10 bg-hub-900/40 p-6 space-y-4">
            <h2 className="font-display font-bold text-lg text-white flex items-center gap-2">
              <Globe className="w-4 h-4 text-electric-cyan" /> Instant Browser Games
            </h2>
            <div className="space-y-2">
              {browserGames.slice(0, 5).map((g) => (
                <Link
                  key={g.id}
                  to={`/play/${g.id}`}
                  className="flex items-center justify-between py-2 text-sm text-hub-200 hover:text-electric-cyan border-b border-white/5 last:border-b-0"
                >
                  <span>{g.title}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-white/10 bg-hub-900/40 p-6 space-y-4">
            <h2 className="font-display font-bold text-lg text-white flex items-center gap-2">
              <Download className="w-4 h-4 text-sky-400" /> PC Downloads
            </h2>
            <div className="space-y-2">
              {pcGames.slice(0, 5).map((g) => (
                <Link
                  key={g.id}
                  to={`/games/${g.id}`}
                  className="flex items-center justify-between py-2 text-sm text-hub-200 hover:text-sky-300 border-b border-white/5 last:border-b-0"
                >
                  <span>{g.title}</span>
                  <span className="text-xs text-hub-400">{g.downloadInfo?.size}</span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
