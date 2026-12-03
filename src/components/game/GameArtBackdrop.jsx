import React, { useState } from 'react';

/**
 * Reusable game artwork backdrop.
 * Renders official publisher artwork when available (with lazy loading & error fallback),
 * falling back cleanly to GAMEHUB's procedural atmospheric key-art.
 */
export function GameArtBackdrop({ game, className = '', animate = true, priority = false }) {
  const [imgError, setImgError] = useState(false);
  const imageUrl = game?.media?.banner || game?.media?.cover || null;

  return (
    <div
      aria-hidden={!imageUrl || imgError}
      className={`absolute inset-0 overflow-hidden bg-hub-950 ${
        animate ? 'transition-transform duration-700 ease-out group-hover:scale-[1.04]' : ''
      } ${className}`}
    >
      {imageUrl && !imgError ? (
        <img
          src={imageUrl}
          alt={`${game.title} — ${game.genre} official artwork`}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-95"
        />
      ) : (
        <>
          <div
            className="absolute -top-1/4 -right-1/4 w-[95%] h-[95%] rounded-full blur-[70px] opacity-60"
            style={{ background: `radial-gradient(circle, ${game.accent} 0%, transparent 70%)` }}
          />
          <div
            className="absolute -bottom-1/4 -left-1/4 w-[90%] h-[90%] rounded-full blur-[70px] opacity-50"
            style={{ background: `radial-gradient(circle, ${game.secondaryAccent} 0%, transparent 70%)` }}
          />

          <svg
            viewBox="0 0 600 400"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 w-full h-full opacity-75"
          >
            <defs>
              <linearGradient id={`gbg-${game.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={game.accent} stopOpacity="0.4" />
                <stop offset="100%" stopColor={game.secondaryAccent} stopOpacity="0.05" />
              </linearGradient>
            </defs>

            {game.artStyle === 'orbital' && (
              <>
                <circle cx="420" cy="150" r="95" fill="none" stroke={`url(#gbg-${game.id})`} strokeWidth="1.5" />
                <circle cx="420" cy="150" r="135" fill="none" stroke={game.accent} strokeOpacity="0.18" strokeWidth="1" />
                <path d="M0 320 L180 230 L340 280 L600 190 L600 400 L0 400 Z" fill="#030305" fillOpacity="0.85" />
              </>
            )}
            {game.artStyle === 'citadel' && (
              <>
                <polygon points="360,40 430,240 290,240" fill={`url(#gbg-${game.id})`} />
                <polygon points="460,90 520,270 400,270" fill={game.secondaryAccent} fillOpacity="0.18" />
                <path d="M0 310 L220 250 L410 295 L600 220 L600 400 L0 400 Z" fill="#030305" fillOpacity="0.88" />
              </>
            )}
            {game.artStyle === 'horizon' && (
              <>
                <ellipse cx="320" cy="210" rx="210" ry="42" fill="none" stroke={game.accent} strokeOpacity="0.35" strokeWidth="1.5" />
                <circle cx="320" cy="180" r="56" fill={`url(#gbg-${game.id})`} />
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
        </>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-hub-950 via-hub-950/60 to-transparent" />
    </div>
  );
}
