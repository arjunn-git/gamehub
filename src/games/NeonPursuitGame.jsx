import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Camera, Volume2, VolumeX } from 'lucide-react';
import { NeonPursuitEngine } from './neon-pursuit/NeonPursuitEngine';

export default function NeonPursuitGame() {
  const mountRef = useRef(null);
  const engineRef = useRef(null);
  const [muted, setMuted] = useState(false);
  const [hud, setHud] = useState({
    speedKmh: 0,
    elapsedTime: 0,
    checkpoint: 0,
    totalCheckpoints: 6,
    cameraMode: 'Chase Cam',
    paused: false,
    raceFinished: false,
    fps: 60,
    gpuBackend: 'WebGL2',
  });

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    const engine = new NeonPursuitEngine(el, setHud);
    engineRef.current = engine;
    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    engineRef.current?.audio.setMuted(next);
  };

  return (
    <div className="relative w-full h-full bg-hub-950 overflow-hidden select-none">
      {/* Three.js Canvas Mount */}
      <div ref={mountRef} className="w-full h-full" />

      {/* Top HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
        <div className="px-4 py-2 rounded-xl bg-hub-950/80 backdrop-blur-md border border-white/10 font-mono text-xs space-y-0.5">
          <div className="text-electric-cyan font-bold">
            CHECKPOINT {hud.checkpoint} / {hud.totalCheckpoints}
          </div>
          <div className="text-hub-300">TIME: {hud.elapsedTime.toFixed(2)}s</div>
        </div>

        <div className="flex items-center gap-2 pointer-events-auto">
          <span className="hidden sm:inline px-3 py-1.5 rounded-full bg-hub-950/80 border border-white/10 font-mono text-[10px] text-hub-400">
            {hud.fps} FPS · {hud.gpuBackend}
          </span>
          <button
            type="button"
            onClick={() => engineRef.current?.cycleCamera()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-hub-950/80 border border-white/15 text-xs font-sans text-white hover:border-electric-cyan"
          >
            <Camera className="w-3.5 h-3.5 text-electric-cyan" />
            <span className="hidden sm:inline">{hud.cameraMode}</span>
          </button>
          <button
            type="button"
            onClick={toggleMute}
            className="p-2 rounded-full bg-hub-950/80 border border-white/15 text-white hover:border-electric-cyan"
            aria-label="Toggle audio"
          >
            {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => engineRef.current?.togglePause()}
            className="p-2 rounded-full bg-hub-950/80 border border-white/15 text-white hover:border-electric-cyan"
            aria-label="Pause"
          >
            {hud.paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => engineRef.current?.resetRace()}
            className="p-2 rounded-full bg-hub-950/80 border border-white/15 text-white hover:border-electric-cyan"
            aria-label="Restart"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Bottom Speedometer */}
      <div className="absolute bottom-5 right-5 px-5 py-3 rounded-2xl bg-hub-950/85 backdrop-blur-md border border-electric-cyan/30 text-right pointer-events-none">
        <div className="font-display font-black text-3xl sm:text-4xl text-white leading-none">
          {hud.speedKmh}
        </div>
        <div className="font-mono text-[10px] tracking-widest uppercase text-electric-cyan mt-1">
          KM / H
        </div>
      </div>

      {/* Pause / Finish Overlay */}
      {(hud.paused || hud.raceFinished) && (
        <div className="absolute inset-0 bg-hub-950/80 backdrop-blur-md flex flex-col items-center justify-center gap-5 text-center p-6">
          <h2 className="font-display font-black text-4xl text-white uppercase">
            {hud.raceFinished ? 'Circuit Complete' : 'Paused'}
          </h2>
          {hud.raceFinished && (
            <p className="font-mono text-base text-electric-cyan">
              Final Time: {hud.elapsedTime.toFixed(2)}s
            </p>
          )}
          <div className="flex gap-3">
            {!hud.raceFinished && (
              <button
                type="button"
                onClick={() => engineRef.current?.togglePause()}
                className="px-6 py-2.5 rounded-full bg-white text-hub-950 font-sans text-xs font-bold uppercase tracking-wider hover:bg-electric-cyan"
              >
                Resume
              </button>
            )}
            <button
              type="button"
              onClick={() => engineRef.current?.resetRace()}
              className="px-6 py-2.5 rounded-full border border-white/20 text-white font-sans text-xs font-bold uppercase tracking-wider hover:border-electric-cyan"
            >
              Restart Race
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
