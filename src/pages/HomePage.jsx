import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Cloud, Download, Gamepad2, Play, Users } from 'lucide-react';
import { SEOHead } from '../components/seo/SEOHead';
import { GAMES, getGameById } from '../data/games';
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

  return (
    <div className="arcade-home">
      <SEOHead title="Free Arcade & PC Games" description="Play multiplayer with friends, launch free browser games, and find official PC downloads on GAMEHUB." path="/" />
      <section className="arcade-hero">
        <img className="arcade-hero-art" src={featured.media.banner} alt="" fetchPriority="high" />
        <div className="arcade-shell arcade-hero-content">
          <p className="arcade-kicker"><Gamepad2 size={18} /> FREE BROWSER ARCADE</p>
          <h1>Play without<br /><em>the wait.</em></h1>
          <p>Challenge a friend in Pulse Grid or jump straight into a free browser game.</p>
          <div className="arcade-actions">
            <Link className="arcade-primary" to="/multiplayer"><Users size={17} /> Play with a friend</Link>
            <Link className="arcade-secondary" to={`/play/${featured.id}`}><Play size={17} /> Play {featured.shortTitle}</Link>
          </div>
        </div>
      </section>

      <section className="arcade-shell arcade-section" aria-labelledby="instant-play">
        <div className="arcade-section-heading">
          <div><p className="arcade-kicker">GAMEHUB ARCADE</p><h2 id="instant-play">Instant play</h2></div>
          <Link to="/games">Full catalogue <ArrowRight size={17} /></Link>
        </div>
        <div className="arcade-grid">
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

      <section className="arcade-shell arcade-modes" aria-label="More ways to play">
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
