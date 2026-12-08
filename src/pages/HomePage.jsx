import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, Cloud, Download, Play } from 'lucide-react';
import { SEOHead } from '../components/seo/SEOHead';
import { GAMES, getGameById } from '../data/games';
import { PUBLISHED_GAMES } from '../data/publishedGames';
import { gsap } from '../animations/gsapConfig';
import { useGSAPAnimation } from '../hooks/useGSAPAnimation';
import { FooterSection } from '../sections/FooterSection';
import { SceneBoundary } from '../scenes/SceneBoundary';
import { HeroSection } from '../sections/HeroSection';
import { WorldTransitionSection } from '../sections/WorldTransitionSection';
import './arcade.css';

const UniverseScene = lazy(() => import('../scenes/UniverseScene').then(({ UniverseScene }) => ({ default: UniverseScene })));
const featured = getGameById('aether-drift-micro');
const webglGames = [...PUBLISHED_GAMES.filter((game) => game.launchType === 'publisher-embed'), getGameById('prism-run')];
const publisherListings = PUBLISHED_GAMES.filter((game) => game.launchType !== 'publisher-embed');
const arcade = GAMES.filter((game) => game.launchType === 'embedded' && !webglGames.includes(game));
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
  const cinematic = useRef(null);
  const scrollProgressRef = useRef(0);
  const [sceneVisible, setSceneVisible] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setSceneVisible(entry.isIntersecting));
    observer.observe(cinematic.current);
    return () => observer.disconnect();
  }, []);

  useGSAPAnimation((context, reducedMotion) => {
    if (reducedMotion) return;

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
      <div className="arcade-cinematic" ref={cinematic}>
        {sceneVisible && (
          <SceneBoundary>
            <Suspense fallback={null}>
              <UniverseScene scrollProgressRef={scrollProgressRef} />
            </Suspense>
          </SceneBoundary>
        )}
        <div className="relative z-10">
          <HeroSection />
          <WorldTransitionSection scrollProgressRef={scrollProgressRef} />
        </div>
      </div>

      <div className="arcade-catalogue">
        <section className="arcade-shell arcade-section" id="games" aria-labelledby="webgl-games">
          <div className="arcade-section-heading">
            <h2 id="webgl-games">3D browser games</h2>
            <Link to="/games">Full catalogue <ArrowRight size={17} /></Link>
          </div>
          <div className="arcade-grid" data-scroll-grid>
            {webglGames.map((game) => (
              <PublishedCard key={game.id} game={game} />
            ))}
          </div>
        </section>

        <section className="arcade-shell arcade-section" aria-labelledby="published-games">
          <div className="arcade-section-heading">
            <h2 id="published-games">From the publishers</h2>
          </div>
          <div className="arcade-grid" data-scroll-grid>
            {publisherListings.map((game) => (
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
    </div>
  );
}

function PublishedCard({ game }) {
  const playsInPage = ['publisher-embed', 'embedded'].includes(game.launchType);
  const isConsole = Boolean(game.storeLinks);
  const to = isConsole ? `/games/${game.id}` : `/play/${game.id}`;
  const label = isConsole ? 'PS5 · Xbox Series X|S' : playsInPage ? 'Play here' : 'Publisher site';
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
