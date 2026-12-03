import React from 'react';
import { Link } from 'react-router-dom';
import {
  Cloud,
  Zap,
  Wifi,
  Monitor,
  Globe,
  Lock,
  Clock,
  ArrowUpRight,
  Server,
  Cpu,
} from 'lucide-react';
import { GAMES } from '../data/games';

/**
 * Cloud Gaming Page — Coming Soon.
 *
 * Premium cinematic presentation of the future cloud gaming vision.
 * Architecture is prepared for future GPU server sessions and WebRTC streaming.
 * No actual cloud gameplay is simulated.
 */
export function CloudGamingPage() {
  const cloudGames = GAMES.filter((g) => g.platforms.includes('cloud'));

  return (
    <div className="min-h-screen bg-hub-950 text-hub-100 overflow-x-hidden">
      {/* ── Hero ── */}
      <div className="relative min-h-[85vh] flex flex-col items-center justify-center text-center px-5 overflow-hidden">
        {/* Animated violet ambient */}
        <div
          aria-hidden="true"
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full blur-[150px] opacity-20 pointer-events-none animate-pulse-subtle"
          style={{ background: 'radial-gradient(circle, #8b5cf6 0%, #f43f5e 40%, transparent 70%)' }}
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[100px] opacity-15 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #00f0ff 0%, transparent 70%)' }}
        />

        <div className="relative z-10 max-w-4xl space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-electric-violet/40 bg-electric-violet/10 backdrop-blur-sm">
            <Clock className="w-4 h-4 text-electric-violet animate-pulse" />
            <span className="text-xs font-sans font-semibold tracking-[0.22em] uppercase text-electric-violet">
              Coming in 2027
            </span>
          </div>

          <h1 className="font-display font-black text-5xl sm:text-7xl lg:text-8xl tracking-[-0.03em] text-white uppercase leading-[0.95]">
            PLAY ANY&shy;WHERE.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-violet via-hub-100 to-electric-cyan">
              STREAM EVERY&shy;THING.
            </span>
          </h1>

          <p className="text-base sm:text-xl text-hub-300 font-sans font-light max-w-2xl mx-auto leading-relaxed">
            Ultra-low-latency GPU streaming powered by dedicated server rigs. No hardware limits. No
            downloads. Just pure AAA gaming on any screen, anywhere in the world.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              disabled
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-electric-violet/20 border border-electric-violet/40 text-electric-violet font-sans text-sm font-bold tracking-[0.16em] uppercase cursor-not-allowed opacity-80"
            >
              <Cloud className="w-4 h-4" />
              Notify Me at Launch
            </button>
            <Link
              to="/games"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/[0.06] border border-white/15 text-hub-200 font-sans text-sm font-semibold tracking-[0.16em] uppercase hover:border-white/30 hover:text-white transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
            >
              Browse Available Games
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-hub-400">
          <span className="text-[11px] font-sans tracking-[0.22em] uppercase">Architecture Preview</span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-electric-violet/60 to-transparent" />
        </div>
      </div>

      {/* ── Spec Grid ── */}
      <div className="relative border-t border-white/[0.07] py-20 sm:py-28 px-5 sm:px-10 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-14">
            <span className="font-sans text-xs font-semibold tracking-[0.26em] uppercase text-electric-violet block mb-3">
              Platform Architecture
            </span>
            <h2 className="font-display font-black text-3xl sm:text-5xl text-white uppercase tracking-tight">
              BUILT FOR ZERO COMPROMISE.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SPECS.map((spec) => {
              const Icon = spec.icon;
              return (
                <div
                  key={spec.id}
                  className="group relative rounded-2xl p-7 bg-hub-900/60 border border-white/10 hover:border-electric-violet/40 transition-all duration-500 overflow-hidden"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-br from-electric-violet/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  />
                  <div className="relative z-10">
                    <div className="w-11 h-11 rounded-xl bg-electric-violet/15 border border-electric-violet/25 flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5 text-electric-violet" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-white tracking-tight mb-2">{spec.title}</h3>
                    <p className="text-sm text-hub-300 font-sans font-light leading-relaxed">{spec.desc}</p>
                    {spec.metric && (
                      <div className="mt-4 inline-flex items-baseline gap-1">
                        <span className="font-mono text-2xl font-black text-electric-violet">{spec.metric}</span>
                        <span className="text-xs font-sans text-hub-400">{spec.unit}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Upcoming Cloud Titles ── */}
      {cloudGames.length > 0 && (
        <div className="border-t border-white/[0.07] py-20 sm:py-28 px-5 sm:px-10 lg:px-20 bg-hub-900/30">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-14">
              <span className="font-sans text-xs font-semibold tracking-[0.26em] uppercase text-electric-cyan block mb-3">
                Upcoming
              </span>
              <h2 className="font-display font-black text-3xl sm:text-5xl text-white uppercase tracking-tight">
                CLOUD-NATIVE TITLES.
              </h2>
              <p className="mt-4 text-sm text-hub-300 font-sans font-light leading-relaxed">
                These AAA experiences are engineered specifically for ultra-low-latency cloud delivery.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {cloudGames.map((game) => (
                <Link
                  key={game.id}
                  to={`/games/${game.id}`}
                  className="group relative rounded-2xl border border-white/10 hover:border-electric-violet/35 overflow-hidden bg-hub-900/50 transition-all duration-500 p-6 sm:p-8 flex flex-col gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-violet"
                >
                  <div
                    aria-hidden="true"
                    className="absolute -top-16 -right-16 w-48 h-48 rounded-full blur-[80px] opacity-25 pointer-events-none"
                    style={{ background: `radial-gradient(circle, ${game.accent} 0%, transparent 70%)` }}
                  />
                  <div className="relative z-10">
                    <p
                      className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase mb-2"
                      style={{ color: game.accent }}
                    >
                      {game.genre}
                    </p>
                    <h3 className="font-display font-black text-xl sm:text-2xl text-white tracking-tight group-hover:text-electric-violet transition-colors duration-300">
                      {game.title}
                    </h3>
                    <p className="mt-2 text-sm text-hub-300 font-sans font-light line-clamp-2">{game.tagline}</p>
                  </div>

                  {game.cloudInfo && (
                    <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        { label: 'Res', value: game.cloudInfo.resolution },
                        { label: 'FPS', value: `${game.cloudInfo.fps}` },
                        { label: 'Latency', value: game.cloudInfo.latencyTarget },
                        { label: 'ETA', value: game.cloudInfo.eta },
                      ].map(({ label, value }) => (
                        <div key={label} className="text-center p-3 rounded-xl bg-hub-900/80 border border-white/[0.07]">
                          <span className="text-[10px] font-sans font-semibold tracking-[0.14em] uppercase text-hub-400 block">{label}</span>
                          <span className="font-mono text-sm font-bold text-hub-100">{value}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="relative z-10 flex items-center justify-between pt-3 border-t border-white/[0.08]">
                    <span className="text-xs font-sans font-semibold tracking-[0.14em] uppercase px-3 py-1 rounded-full bg-electric-violet/15 border border-electric-violet/25 text-electric-violet">
                      Coming Soon
                    </span>
                    <span className="text-xs font-sans text-hub-400 group-hover:text-white transition-colors flex items-center gap-1">
                      View Details <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── WebRTC Architecture note ── */}
      <div className="border-t border-white/[0.07] py-16 px-5 sm:px-10 lg:px-20">
        <div className="max-w-4xl mx-auto rounded-2xl border border-white/10 bg-hub-900/50 p-8 sm:p-10">
          <div className="flex items-start gap-4 mb-6">
            <Lock className="w-5 h-5 text-electric-cyan flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-display font-bold text-xl text-white tracking-tight mb-2">
                Architecture &amp; Security
              </h3>
              <p className="text-sm text-hub-300 font-sans font-light leading-relaxed">
                GAMEHUB Cloud Gaming is being built on a WebRTC streaming stack with dedicated GPU server rigs.
                Each session will be isolated in a secure container. Input is transmitted via encrypted channels
                and video frames are delivered as H.264/H.265/AV1 streams with adaptive bitrate control.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {['WebRTC', 'AV1 / H.265', 'GPU Containers', 'Adaptive Bitrate'].map((tech) => (
              <div key={tech} className="text-center p-3 rounded-xl bg-hub-950/60 border border-white/[0.07]">
                <span className="text-xs font-mono font-semibold text-hub-200">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Spec data ────────────────────────────────────────────────────────────────
const SPECS = [
  {
    id: 'latency',
    icon: Zap,
    title: 'Ultra-Low Latency',
    desc: 'Sub-20ms round-trip target achieved through edge server placement within 50km of major population centers.',
    metric: '< 20',
    unit: 'ms target',
  },
  {
    id: 'resolution',
    icon: Monitor,
    title: '4K / 120 FPS Streaming',
    desc: 'Full 4K resolution at up to 120 frames per second delivered over H.265 or AV1 with adaptive bitrate.',
    metric: '4K',
    unit: '120 FPS',
  },
  {
    id: 'network',
    icon: Wifi,
    title: 'Adaptive Bitrate',
    desc: 'Intelligent bitrate scaling from 15 Mbps to 65 Mbps based on your network conditions in real-time.',
    metric: '65',
    unit: 'Mbps peak',
  },
  {
    id: 'server',
    icon: Server,
    title: 'Dedicated GPU Rigs',
    desc: 'Each gaming session runs on a dedicated NVIDIA RTX 4090 or AMD equivalent, fully isolated per user.',
    metric: '1',
    unit: 'GPU per session',
  },
  {
    id: 'global',
    icon: Globe,
    title: 'Global Edge Network',
    desc: 'Server nodes across North America, Europe, South Asia, and Southeast Asia for worldwide coverage.',
    metric: '12+',
    unit: 'regions',
  },
  {
    id: 'gpu',
    icon: Cpu,
    title: 'No Hardware Required',
    desc: 'Stream full-fidelity AAA gaming to any modern browser — laptop, tablet, or smart TV with no install.',
    metric: '0',
    unit: 'GB install',
  },
];
