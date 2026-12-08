import { useRef } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, Cloud, Download, Gamepad2, Play, Users } from 'lucide-react';
import { SEOHead } from '../components/seo/SEOHead';
import { GAMES, getGameById } from '../data/games';
import { PUBLISHED_GAMES } from '../data/publishedGames';
import { CLIP_PATHS } from '../animations/transitions';
import { gsap } from '../animations/gsapConfig';
import { useGSAPAnimation } from '../hooks/useGSAPAnimation';
import { FooterSection } from '../sections/FooterSection';
import './arcade.css';

const featured = getGameById('aether-drift-micro');
const arcade = GAMES.filter((game) => game.launchType === 'embedded');
const modes = [
  { title: 'PC downloads', text: 'Find free-to-play PC games from their official stores.', Icon: Download, to: '/pc-downloads' },
  { title: 'Cloud gaming', text: 'Stream Fortnite through Xbox Cloud Gaming.', Icon: Cloud, to: '/cloud-gaming' },
  { title: 'My library', text: 'Find your favourites and recently launched games.', Icon: BookOpen, to: '/library' },
];

export function HomePage() {
  const [search] = useSearchParams();
  const arena = search.get('arena');
  if (arena && /^[a-f0-9]{32}$/.test(arena)) return <Navigate to={`/multiplayer?room=${arena}`} replace />;
  return <ArcadeHome />;
}

function ArcadeHome() {
  const scope = useRef(null);
  useGSAPAnimation((context, reducedMotion) => {
    if (reducedMotion) return;

    gsap.timeline({ defaults: { ease: 'power4.out', clearProps: 'opacity,transform,clipPath' } })
      .from('.arcade-hero .arcade-kicker', { opacity: 0, y: 14, duration: 0.55 })
      .fromTo('.arcade-hero-line',
        { opacity: 0, y: 34, clipPath: CLIP_PATHS.bottomClosed },
        { opacity: 1, y: 0, clipPath: CLIP_PATHS.full, stagger: 0.12, duration: 0.85 }, '-=0.35')
      .from('.arcade-hero-summary', { opacity: 0, y: 16, duration: 0.55 }, '-=0.5')
      .from('.arcade-hero .arcade-actions > a', { opacity: 0, y: 14, duration: 0.55, stagger: 0.09 }, '-=0.35');

    gsap.fromTo('.arcade-hero-art', { scale: 1.04 }, {
      scale: 1.19,
      yPercent: -5,
      ease: 'none',
      scrollTrigger: { trigger: '.arcade-hero', start: 'top top', end: 'bottom top', scrub: 0.65 },
    });

    context.selector('[data-scroll-grid]').forEach((grid) => {
      gsap.from(grid.children, {
        opacity: 0,
        y: 18,
        immediateRender: false,
        clearProps: 'opacity,transform',
        duration: 0.48,
        stagger: 0.065,
        scrollTrigger: { trigger: grid, start: 'top 92%', once: true },
      });
    });
  }, scope);

  return (
    <div className="arcade-home" ref={scope}>
      <SEOHead title="Free Arcade & PC Games" description="Play multiplayer with friends, launch free browser games, and find official PC downloads on GAMEHUB." path="/" />
      <section className="arcade-hero" id="discover">
        <img className="arcade-hero-art" src={featured.media.banner} alt="" fetchPriority="high" />
        <div className="arcade-shell arcade-hero-content">
          <p className="arcade-kicker"><Gamepad2 size={18} /> FREE BROWSER ARCADE</p>
          <h1>
            <span className="arcade-hero-line">Play without</span>
            <em className="arcade-hero-line">the wait.</em>
          </h1>
          <p className="arcade-hero-summary">Challenge a friend in Pulse Grid or jump straight into a free browser game.</p>
          <div className="arcade-actions">
            <Link className="arcade-primary" to="/multiplayer"><Users size={17} /> Play with a friend</Link>
            <Link className="arcade-secondary" to={`/play/${featured.id}`}><Play size={17} /> Play {featured.shortTitle}</Link>
          </div>
        </div>
      </section>

      <section className="arcade-shell arcade-section" aria-labelledby="published-games">
        <div className="arcade-section-heading">
          <h2 id="published-games">From the publishers</h2>
          <Link to="/games">Full catalogue <ArrowRight size={17} /></Link>
        </div>
        <div className="arcade-grid arcade-published" data-scroll-grid>
          {PUBLISHED_GAMES.map((game) => (
            <PublishedCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      <section className="arcade-shell arcade-section" aria-labelledby="instant-play">
        <div className="arcade-section-heading">
          <div><p className="arcade-kicker">GAMEHUB ARCADE</p><h2 id="instant-play">Instant play</h2></div>
        </div>
        <div className="arcade-grid" data-scroll-grid>
          {arcade.map((game) => (
            <Link key={game.id} to={`/play/${game.id}`} className="arcade-card" style={{ '--game-accent': game.accent }}>
              <img src={game.media?.banner ?? featured.media.banner} alt="" loading="lazy" />
              <div className="arcade-card-label">
                <div><p>{game.genre}</p><h3>{game.shortTitle}</h3></div>
                <Play size={20} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="arcade-shell arcade-modes" aria-label="More ways to play" data-scroll-grid>
        {modes.map(({ title, text, Icon, to }) => (
          <Link to={to} key={to}>
            <Icon size={22} />
            <h2>{title}</h2>
            <p>{text}</p>
            <ArrowRight size={18} className="arcade-mode-arrow" />
          </Link>
        ))}
      </section>
      <FooterSection />
    </div>
  );
}

function PublishedCard({ game }) {
  const playsInPage = game.launchType === 'publisher-embed';
  const isConsole = Boolean(game.storeLinks);
  const to = isConsole ? `/games/${game.id}` : `/play/${game.id}`;
  const label = isConsole ? 'PS5 · Xbox Series X|S' : playsInPage ? 'Play here · Desktop' : 'Publisher site';
  return (
    <Link to={to} className="arcade-card" style={{ '--game-accent': game.accent }}>
      <img src={game.media.banner} alt="" loading="lazy" />
      <div className="arcade-card-label">
        <div><p>{label}</p><h3>{game.shortTitle}</h3></div>
        {playsInPage ? <Play size={20} /> : <ArrowUpRight size={20} />}
      </div>
    </Link>
  );
}
