import { useEffect, useRef, useState } from 'react';

function Artwork({ sources, sizes, priority }) {
  const [attempt, setAttempt] = useState(0);
  const source = sources[attempt];
  if (!source) return null;

  return (
    <img
      key={source.url}
      src={source.url}
      srcSet={source.srcSet}
      sizes={source.srcSet ? sizes : undefined}
      alt=""
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      onError={() => setAttempt((index) => index + 1)}
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}

export function GameArtBackdrop({
  game,
  className = '',
  animate = true,
  priority = false,
  shade = true,
  sizes = '(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 320px',
}) {
  const { media, accent, secondaryAccent } = game;
  const backdrop = useRef(null);
  const [visible, setVisible] = useState(() => priority || typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    if (visible || priority || !media) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setVisible(true);
      observer.disconnect();
    }, { rootMargin: '300px 0px' });
    observer.observe(backdrop.current);
    return () => observer.disconnect();
  }, [media, priority, visible]);

  const primary = priority ? media?.banner : media?.card ?? media?.banner;
  const candidates = [primary, media?.card, media?.fallback, media?.banner, media?.cover].filter(Boolean);
  const sources = [...new Set(candidates)].map((url, index) => ({
    url,
    srcSet: !priority && index === 0 && media?.small && media?.card
      ? `${media.small} 384w, ${media.card} 768w`
      : undefined,
  }));

  return (
    <div
      ref={backdrop}
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden bg-hub-950 ${animate ? 'transition-transform duration-500 group-hover:scale-[1.04]' : ''} ${className}`}
      style={{
        backgroundImage: `radial-gradient(ellipse at 22% 18%, ${accent}55, transparent 65%), radial-gradient(ellipse at 80% 80%, ${secondaryAccent}40, transparent 70%)`,
      }}
    >
      {(visible || priority) && sources.length > 0 && (
        <Artwork key={candidates.join('|')} sources={sources} sizes={sizes} priority={priority} />
      )}
      {shade && <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />}
    </div>
  );
}
