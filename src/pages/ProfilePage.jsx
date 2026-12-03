import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Mail, Calendar, Heart, Clock, Save, CheckCircle, AlertTriangle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getFavorites, getRecentlyPlayed } from '../services/libraryService';
import { getGameById } from '../data/games';

export function ProfilePage() {
  const { user, profile, updateProfile } = useAuth();
  const [username, setUsername] = useState(profile?.username || '');
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatar_url || '');
  const [favorites, setFavorites] = useState([]);
  const [recent, setRecent] = useState([]);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  useEffect(() => {
    setUsername(profile?.username || '');
    setAvatarUrl(profile?.avatar_url || '');
  }, [profile]);

  useEffect(() => {
    if (!user?.id) return;
    getFavorites(user.id).then(setFavorites).catch(() => {});
    getRecentlyPlayed(user.id, 6).then(setRecent).catch(() => {});
  }, [user?.id]);

  const handleSave = async (e) => {
    e.preventDefault();
    setMsg('');
    setErr('');
    setSaving(true);
    try {
      await updateProfile({ username: username.trim(), avatar_url: avatarUrl.trim() || null });
      setMsg('Profile updated.');
    } catch (error) {
      setErr(error?.message || 'Could not update profile.');
    } finally {
      setSaving(false);
    }
  };

  const createdDate = user?.created_at
    ? new Date(user.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
    : '—';

  return (
    <div className="min-h-screen bg-hub-950 text-hub-100 pt-32 pb-20 px-5 sm:px-10 lg:px-20">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-6 pb-8 border-b border-white/10">
          <div className="w-20 h-20 rounded-2xl bg-hub-900 border border-electric-cyan/40 flex items-center justify-center overflow-hidden flex-shrink-0">
            {avatarUrl ? (
              <img src={avatarUrl} alt={username || 'Avatar'} className="w-full h-full object-cover" />
            ) : (
              <User className="w-9 h-9 text-electric-cyan" />
            )}
          </div>
          <div className="space-y-1">
            <span className="text-xs font-sans font-semibold tracking-[0.22em] uppercase text-electric-cyan">
              Player Profile
            </span>
            <h1 className="font-display font-black text-3xl sm:text-4xl text-white uppercase">
              {profile?.username || user?.email?.split('@')[0] || 'Player'}
            </h1>
            <div className="flex flex-wrap gap-4 text-xs text-hub-400 font-sans pt-1">
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" /> {user?.email}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" /> Joined {createdDate}
              </span>
            </div>
          </div>
        </div>

        {/* Activity Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-white/10 bg-hub-900/50 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-lg text-white flex items-center gap-2">
                <Heart className="w-4 h-4 text-electric-cyan" /> Favourite Games ({favorites.length})
              </h2>
              <Link to="/library" className="text-xs text-electric-cyan hover:underline">
                Manage
              </Link>
            </div>
            {favorites.length === 0 ? (
              <p className="text-sm text-hub-400">No favourite games saved yet.</p>
            ) : (
              <ul className="space-y-2">
                {favorites.slice(0, 5).map((f) => {
                  const g = getGameById(f.game_id);
                  if (!g) return null;
                  return (
                    <li key={f.game_id}>
                      <Link to={`/games/${g.id}`} className="text-sm text-hub-200 hover:text-electric-cyan transition-colors">
                        {g.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-white/10 bg-hub-900/50 p-6 space-y-4">
            <h2 className="font-display font-bold text-lg text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-electric-violet" /> Recently Played ({recent.length})
            </h2>
            {recent.length === 0 ? (
              <p className="text-sm text-hub-400">No recent gameplay recorded yet.</p>
            ) : (
              <ul className="space-y-2">
                {recent.map((r) => {
                  const g = getGameById(r.game_id);
                  if (!g) return null;
                  return (
                    <li key={r.game_id} className="flex items-center justify-between text-sm">
                      <Link to={`/play/${g.id}`} className="text-hub-200 hover:text-electric-cyan transition-colors">
                        {g.title}
                      </Link>
                      <span className="text-xs text-hub-500">
                        {new Date(r.last_played_at).toLocaleDateString()}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {/* Account Settings */}
        <form onSubmit={handleSave} className="rounded-2xl border border-white/10 bg-hub-900/50 p-6 sm:p-8 space-y-5">
          <h2 className="font-display font-bold text-xl text-white">Account Settings</h2>
          {msg && (
            <div className="flex items-center gap-2 text-xs text-emerald-300">
              <CheckCircle className="w-4 h-4" /> {msg}
            </div>
          )}
          {err && (
            <div className="flex items-center gap-2 text-xs text-rose-300">
              <AlertTriangle className="w-4 h-4" /> {err}
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-sans font-semibold uppercase tracking-wider text-hub-400 mb-1.5">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-hub-950/80 border border-white/10 text-sm text-white focus:outline-none focus:border-electric-cyan"
              />
            </div>
            <div>
              <label className="block text-[11px] font-sans font-semibold uppercase tracking-wider text-hub-400 mb-1.5">
                Avatar URL (HTTPS)
              </label>
              <input
                type="url"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-4 py-2.5 rounded-xl bg-hub-950/80 border border-white/10 text-sm text-white focus:outline-none focus:border-electric-cyan"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-hub-950 font-sans text-xs font-bold uppercase tracking-wider hover:bg-electric-cyan disabled:opacity-50 transition-colors"
          >
            <Save className="w-3.5 h-3.5" />
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
}
