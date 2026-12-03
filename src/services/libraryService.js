import { supabase } from '../lib/supabase';

/**
 * Fetch user's favorite game IDs from Supabase.
 */
export async function getFavorites(userId) {
  if (!supabase || !userId) return [];
  const { data, error } = await supabase
    .from('favorites')
    .select('game_id, created_at')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data ?? [];
}

/**
 * Add a game to user's favorites.
 */
export async function addFavorite(userId, gameId) {
  if (!supabase || !userId || !gameId) return;
  const { error } = await supabase
    .from('favorites')
    .upsert({ user_id: userId, game_id: gameId }, { onConflict: 'user_id,game_id' });
  if (error) throw error;
}

/**
 * Remove a game from user's favorites.
 */
export async function removeFavorite(userId, gameId) {
  if (!supabase || !userId || !gameId) return;
  const { error } = await supabase
    .from('favorites')
    .delete()
    .eq('user_id', userId)
    .eq('game_id', gameId);
  if (error) throw error;
}

/**
 * Fetch user's recently played games.
 */
export async function getRecentlyPlayed(userId, limit = 10) {
  if (!supabase || !userId) return [];
  const { data, error } = await supabase
    .from('recently_played')
    .select('game_id, last_played_at')
    .eq('user_id', userId)
    .order('last_played_at', { ascending: false })
    .limit(limit);

  if (error) throw error;
  return data ?? [];
}

/**
 * Record or update a recently played game timestamp.
 */
export async function recordRecentlyPlayed(userId, gameId) {
  if (!supabase || !userId || !gameId) return;
  const { error } = await supabase
    .from('recently_played')
    .upsert(
      { user_id: userId, game_id: gameId, last_played_at: new Date().toISOString() },
      { onConflict: 'user_id,game_id' }
    );
  if (error) throw error;
}
