import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { addFavorite, getFavorites, removeFavorite } from '../../services/libraryService';

export function FavoriteGameButton({ gameId }) {
  const { user } = useAuth();
  return <FavoriteButton key={user?.id ?? 'guest'} gameId={gameId} userId={user?.id} />;
}

function FavoriteButton({ gameId, userId }) {
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getFavorites(userId).then((rows) => {
      if (!active) return;
      setSaved(rows.some((row) => row.game_id === gameId));
      setError('');
      setBusy(false);
    }).catch(() => {
      if (active) setError('Could not load favourites.');
    });
    return () => { active = false; };
  }, [gameId, userId]);

  async function toggleFavorite() {
    setBusy(true);
    setError('');
    try {
      await (saved ? removeFavorite : addFavorite)(userId, gameId);
      setSaved(!saved);
    } catch {
      setError('Could not update your favourites.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <button type="button" disabled={busy} aria-pressed={saved} onClick={toggleFavorite} className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-bold uppercase hover:bg-white/10 disabled:opacity-50">
        <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
        {saved ? 'Saved to library' : 'Save to library'}
      </button>
      {error && <p role="status" className="mt-2 text-sm text-rose-300">{error}</p>}
    </div>
  );
}
