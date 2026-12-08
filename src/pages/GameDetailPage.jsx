import { FavoriteGameButton } from '../components/game/FavoriteGameButton';
import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ExternalLink,
  Download,
  Monitor,
  Cpu,
  HardDrive,
  MemoryStick,
  Globe,
  Cloud,
  CheckCircle,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { getGameById, PLATFORMS } from '../data/games';
import { GameArtBackdrop } from '../components/game/GameArtBackdrop';
import { DownloadConfirmDialog } from '../components/game/DownloadConfirmDialog';
import { SEOHead } from '../components/seo/SEOHead';

// ── Status badge ─────────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  if (status === 'coming-soon')
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold tracking-[0.16em] uppercase px-3 py-1 rounded-full bg-electric-violet/15 border border-electric-violet/30 text-electric-violet">
        <Clock className="w-3.5 h-3.5" /> Coming Soon
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold tracking-[0.16em] uppercase px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
      <CheckCircle className="w-3.5 h-3.5" /> Available
    </span>
  );
}

// ── Sys req row ───────────────────────────────────────────────────────────────
function SysRow({ icon: Icon, label, value }) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-3">
      <Icon className="w-4 h-4 text-hub-400 mt-0.5 flex-shrink-0" />
      <div>
        <span className="text-[11px] font-sans font-semibold tracking-[0.14em] uppercase text-hub-400 block">
          {label}
        </span>
        <span className="text-sm font-sans text-hub-200">{value}</span>
      </div>
    </div>
  );
}

// ── System Requirements Panel ─────────────────────────────────────────────────
function SystemRequirements({ downloadInfo }) {
  if (!downloadInfo) return null;
  const { minimum, recommended } = downloadInfo.systemRequirements;

  return (
    <section className="border border-white/10 rounded-2xl overflow-hidden">
      <div className="px-6 py-4 border-b border-white/[0.08] bg-hub-900/60">
        <span className="text-xs font-sans font-semibold tracking-[0.22em] uppercase text-hub-300">
          System Requirements
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
        <div className="p-6 space-y-4">
          <h3 className="text-xs font-sans font-bold tracking-[0.2em] uppercase text-hub-400 mb-4">Minimum</h3>
          <SysRow icon={Monitor} label="OS" value={minimum.os} />
          <SysRow icon={Cpu} label="CPU" value={minimum.cpu} />
          <SysRow icon={MemoryStick} label="RAM" value={minimum.ram} />
          <SysRow icon={Monitor} label="GPU" value={minimum.gpu} />
          <SysRow icon={HardDrive} label="Storage" value={minimum.storage} />
          <SysRow icon={Cpu} label="DirectX" value={minimum.dx} />
        </div>
        <div className="p-6 space-y-4">
          <h3 className="text-xs font-sans font-bold tracking-[0.2em] uppercase text-electric-cyan mb-4">Recommended</h3>
          <SysRow icon={Monitor} label="OS" value={recommended.os} />
          <SysRow icon={Cpu} label="CPU" value={recommended.cpu} />
          <SysRow icon={MemoryStick} label="RAM" value={recommended.ram} />
          <SysRow icon={Monitor} label="GPU" value={recommended.gpu} />
          <SysRow icon={HardDrive} label="Storage" value={recommended.storage} />
          <SysRow icon={Cpu} label="DirectX" value={recommended.dx} />
        </div>
      </div>
    </section>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export function GameDetailPage() {
  const { gameId } = useParams();
  const navigate = useNavigate();
  const game = getGameById(gameId);
  const [downloadDialogOpen, setDownloadDialogOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [gameId]);

  if (!game) {
    return (
      <div className="min-h-screen bg-hub-950 flex flex-col items-center justify-center gap-6 text-hub-300">
        <span className="text-6xl font-display font-black text-white">404</span>
        <p className="font-sans text-lg">Game not found in the catalogue.</p>
        <Link
          to="/games"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-hub-950 font-sans text-sm font-bold tracking-wider uppercase hover:bg-electric-cyan transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Catalogue
        </Link>
      </div>
    );
  }

  const isBrowser = game.platforms.includes('browser');
  const isPC = game.platforms.includes('pc');
  const isCloud = game.platforms.includes('cloud');
  const isAvailable = game.status === 'available';

  return (
    <div className="min-h-screen bg-hub-950 text-hub-100">
      <SEOHead
        title={`${game.title} — ${game.genre}`}
        description={game.description}
        path={`/games/${game.id}`}
        image={game.media?.banner}
        type="article"
        keywords={`${game.title}, ${game.genre}, ${game.developer}, GAMEHUB`}
        structuredData={[
          {
            '@context': 'https://schema.org',
            '@type': 'VideoGame',
            name: game.title,
            description: game.description,
            genre: game.genre,
            author: { '@type': 'Organization', name: game.developer },
            publisher: { '@type': 'Organization', name: game.publisher },
            gamePlatform: game.platforms,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
              { '@type': 'ListItem', position: 2, name: 'Games', item: '/games' },
              { '@type': 'ListItem', position: 3, name: game.title, item: `/games/${game.id}` },
            ],
          },
        ]}
      />
      {/* ── Cinematic Banner ── */}
      <div className="relative h-[55vh] min-h-[380px] max-h-[560px] overflow-hidden">
        <GameArtBackdrop game={game} animate={false} priority />

        {/* Deep vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-hub-950 via-hub-950/20 to-hub-950/50 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-hub-950/60 via-transparent to-transparent z-10" />

        {/* Back button */}
        <div className="absolute top-24 left-5 sm:left-10 lg:left-20 z-20">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-hub-950/70 backdrop-blur-md border border-white/15 text-sm font-sans text-hub-200 hover:text-white hover:border-white/30 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
        </div>

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 z-20 px-5 sm:px-10 lg:px-20 pb-10">
          <div className="max-w-5xl">
            <p
              className="text-xs font-sans font-semibold tracking-[0.22em] uppercase mb-3"
              style={{ color: game.accent }}
            >
              {game.genre} · {game.developer} · {game.releaseYear}
            </p>
            <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white uppercase leading-tight">
              {game.title}
            </h1>
          </div>
        </div>
      </div>

      {/* ── Content Body ── */}
      <div className="max-w-5xl mx-auto px-5 sm:px-10 lg:px-0 py-10 sm:py-16 space-y-10 sm:space-y-14">

        {/* ── Meta row ── */}
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={game.status} />
          {game.rating && (
            <span className="text-xs font-mono font-bold text-emerald-400 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              ★ {game.rating} / 100
            </span>
          )}
          {game.platforms.map((p) => {
            const map = {
              browser: { label: '⬡ Browser', cls: 'text-electric-cyan border-electric-cyan/30 bg-electric-cyan/[0.07]' },
              pc: { label: '⬇ PC', cls: 'text-sky-300 border-sky-300/30 bg-sky-300/[0.07]' },
              cloud: { label: '☁ Cloud', cls: 'text-electric-violet border-electric-violet/30 bg-electric-violet/[0.07]' },
            };
            const { label, cls } = map[p] ?? { label: PLATFORMS.find(({ id }) => id === p)?.label ?? p, cls: 'text-hub-200 border-white/15' };
            return (
              <span key={p} className={`text-xs font-sans font-semibold px-3 py-1 rounded-full border tracking-wider uppercase ${cls}`}>
                {label}
              </span>
            );
          })}
        </div>

        {/* ── Description + Action row ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12">
          <div className="lg:col-span-2 space-y-5">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight">About the Game</h2>
            <p className="text-sm sm:text-base text-hub-300 font-sans font-light leading-relaxed">{game.description}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {game.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-sans tracking-[0.1em] px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-hub-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* ── Action card ── */}
          <div className="relative rounded-2xl border border-white/10 bg-hub-900/60 p-6 space-y-5 h-fit">
            <div
              aria-hidden="true"
              className="absolute -top-12 -right-12 w-40 h-40 rounded-full blur-[60px] opacity-25 pointer-events-none"
              style={{ background: `radial-gradient(circle, ${game.accent} 0%, transparent 70%)` }}
            />

            {/* Info list */}
            <div className="space-y-3 text-sm font-sans">
              <div className="flex justify-between gap-4">
                <span className="text-hub-400">Developer</span>
                <span className="text-hub-100 text-right">{game.developer}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-hub-400">Publisher</span>
                <span className="text-hub-100 text-right">{game.publisher}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-hub-400">Release</span>
                <span className="text-hub-100">{game.releaseYear}</span>
              </div>
              {game.downloadInfo && (
                <>
                  <div className="flex justify-between gap-4">
                    <span className="text-hub-400">Download Size</span>
                    <span className="text-hub-100">{game.downloadInfo.size}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-hub-400">Source</span>
                    <span className="text-hub-100 text-right">{game.downloadInfo.source}</span>
                  </div>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {game.downloadInfo.os.map((os) => (
                      <span key={os} className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-hub-300">
                        {os}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="pt-2 border-t border-white/[0.08] space-y-3">
              {isBrowser && isAvailable && game.browserLaunchUrl && (
                <Link
                  to={`/play/${game.id}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-hub-950 text-xs font-bold uppercase hover:bg-electric-cyan transition-colors"
                >
                  <Globe className="w-4 h-4" /> Play in Browser
                </Link>
              )}

              {game.storeLinks?.map(({ label, url }) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/10 border border-white/20 text-xs font-bold uppercase hover:bg-white/20 transition-colors"
                >
                  {label} <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ))}

              <FavoriteGameButton key={game.id} gameId={game.id} />

              {/* PC Download */}
              {isPC && isAvailable && game.downloadInfo?.downloadUrl && (
                <button
                  type="button"
                  onClick={() => setDownloadDialogOpen(true)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 font-sans text-xs font-bold tracking-[0.14em] uppercase hover:bg-sky-500/20 active:scale-[0.98] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Download className="w-4 h-4" />
                  Download · {game.downloadInfo.size}
                </button>
              )}

              {/* Cloud Gaming */}
              {game.cloudInfo?.playUrl && (
                <a href={game.cloudInfo.playUrl} target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-electric-violet/15 text-electric-violet text-xs font-bold uppercase hover:bg-electric-violet/25 transition-colors">
                  <Cloud className="w-4 h-4" /> Stream on Xbox <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {isCloud && !game.cloudInfo?.playUrl && (
                <div className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-electric-violet/10 border border-electric-violet/30 text-electric-violet font-sans text-xs font-semibold tracking-[0.14em] uppercase cursor-not-allowed opacity-70">
                  <Cloud className="w-4 h-4" />
                  Cloud Gaming · {game.cloudInfo?.eta ?? 'Coming Soon'}
                </div>
              )}

              {/* Coming soon */}
              {!isAvailable && (
                <div className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/[0.05] border border-white/10 text-hub-400 font-sans text-xs font-semibold tracking-[0.14em] uppercase cursor-not-allowed">
                  <Clock className="w-4 h-4" />
                  Coming {game.cloudInfo?.eta ?? 'Soon'}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── Features list ── */}
        {game.features.length > 0 && (
          <section>
            <h2 className="font-display font-bold text-xl text-white tracking-tight mb-5">Features</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {game.features.map((f) => (
                <div key={f} className="flex items-center gap-3 p-3.5 rounded-xl bg-hub-900/50 border border-white/[0.07]">
                  <CheckCircle className="w-4 h-4 text-electric-cyan flex-shrink-0" />
                  <span className="text-sm font-sans text-hub-200">{f}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Cloud Gaming specs ── */}
        {isCloud && game.cloudInfo?.resolution && (
          <section className="rounded-2xl border border-electric-violet/25 bg-electric-violet/[0.04] p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <Cloud className="w-5 h-5 text-electric-violet" />
              <h2 className="font-display font-bold text-xl text-white tracking-tight">Cloud Gaming Specs</h2>
              <span className="text-xs font-sans font-semibold tracking-[0.16em] uppercase px-2.5 py-1 rounded-full bg-electric-violet/15 border border-electric-violet/30 text-electric-violet">
                {game.cloudInfo.status === 'coming-soon' ? 'Coming Soon' : 'Live'}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
              {[
                { label: 'Resolution', value: game.cloudInfo.resolution },
                { label: 'Target FPS', value: `${game.cloudInfo.fps} FPS` },
                { label: 'Latency', value: game.cloudInfo.latencyTarget },
                { label: 'Bitrate', value: game.cloudInfo.streamBitrate },
              ].map(({ label, value }) => (
                <div key={label} className="text-center p-4 rounded-xl bg-hub-900/60 border border-white/[0.07]">
                  <span className="text-[11px] font-sans font-semibold tracking-[0.18em] uppercase text-hub-400 block mb-1">{label}</span>
                  <span className="font-mono text-lg font-bold text-white">{value}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── System Requirements & Installation ── */}
        {game.downloadInfo && (
          <>
            <SystemRequirements downloadInfo={game.downloadInfo} />
            <section className="rounded-2xl border border-white/10 bg-hub-900/50 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2.5 text-sky-300">
                <ShieldCheck className="w-5 h-5" />
                <h2 className="font-display font-bold text-lg text-white tracking-tight">
                  Installation &amp; Verification
                </h2>
              </div>
              <ol className="space-y-2 text-sm text-hub-300 font-sans list-decimal list-inside">
                <li>Click <strong className="text-white">Download</strong> to open the verified HTTPS publisher page ({game.downloadInfo.source}).</li>
                <li>Download and run the official client/installer from {game.developer} / {game.publisher}.</li>
                <li>Ensure at least <strong className="text-white">{game.downloadInfo.size}</strong> of free storage is available.</li>
              </ol>
            </section>
          </>
        )}

        {/* ── Back link ── */}
        <div className="pt-4 border-t border-white/[0.07]">
          <Link
            to="/games"
            className="inline-flex items-center gap-2 text-sm font-sans text-hub-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Game Catalogue
          </Link>
        </div>
      </div>

      {downloadDialogOpen && (
        <DownloadConfirmDialog game={game} onClose={() => setDownloadDialogOpen(false)} />
      )}
    </div>
  );
}
