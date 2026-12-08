import { ArrowUpRight, Cloud, Gamepad2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getGameById } from '../data/games';
import { SEOHead } from '../components/seo/SEOHead';

export function CloudGamingPage() {
  const { provider, playUrl } = getGameById('fortnite').cloudInfo;
  return (
    <section className="arcade-home min-h-screen pt-32 pb-20">
      <SEOHead title="Cloud Gaming" description="Stream Fortnite through Xbox Cloud Gaming in supported regions." path="/cloud-gaming" />
      <div className="arcade-shell max-w-5xl">
        <p className="arcade-kicker"><Cloud size={19} /> CLOUD GAMING</p>
        <h1 className="mt-3 text-5xl sm:text-7xl font-display font-black tracking-tight">Stream Fortnite</h1>
        <article className="mt-8 max-w-2xl rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-9 space-y-5">
          <h2 className="text-xl font-bold">{provider}</h2>
          <p className="text-hub-200">Play free through Xbox with a Microsoft account. Streaming availability depends on your region, device and connection.</p>
          <div className="arcade-actions">
            <a className="arcade-primary" href={playUrl} target="_blank" rel="noopener noreferrer">Play on Xbox <ArrowUpRight size={18} /></a>
            <Link className="arcade-secondary" to="/free-browser-games"><Gamepad2 size={18} /> Browser arcade</Link>
          </div>
        </article>
      </div>
    </section>
  );
}
