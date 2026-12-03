import React, { useEffect, useRef, useState } from 'react';

/**
 * VOID RUNNER — Original GAMEHUB HTML5 Canvas Platformer.
 * Jump across cyber-obsidian platforms and collect energy shards.
 * Controls: Space / ArrowUp / W to Jump (Desktop), Tap Canvas (Mobile).
 */
export default function PlatformerGame() {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [restartKey, setRestartKey] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const W = 800;
    const H = 420;
    canvas.width = W;
    canvas.height = H;

    const player = { x: 110, y: 240, w: 28, h: 36, vy: 0, onGround: false };
    const gravity = 0.65;
    const jumpForce = -13.2;
    let speed = 5.2;
    let currentScore = 0;
    let isOver = false;
    let animId = 0;

    const platforms = [
      { x: 0, y: 340, w: 380, h: 80 },
      { x: 430, y: 310, w: 240, h: 110 },
      { x: 720, y: 270, w: 260, h: 150 },
    ];

    const triggerJump = () => {
      if (isOver) {
        setRestartKey((k) => k + 1);
        return;
      }
      if (player.onGround) {
        player.vy = jumpForce;
        player.onGround = false;
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        triggerJump();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    canvas.addEventListener('pointerdown', triggerJump);

    const loop = () => {
      ctx.fillStyle = '#05060b';
      ctx.fillRect(0, 0, W, H);

      // Subtle horizon glow
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, 'rgba(139, 92, 246, 0.08)');
      grad.addColorStop(1, 'rgba(0, 240, 255, 0.03)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Update player physics
      player.vy += gravity;
      player.y += player.vy;
      player.onGround = false;

      // Update & draw platforms
      for (let i = platforms.length - 1; i >= 0; i--) {
        const p = platforms[i];
        p.x -= speed;

        ctx.fillStyle = '#0c0d14';
        ctx.fillRect(p.x, p.y, p.w, p.h);
        ctx.fillStyle = '#00f0ff';
        ctx.fillRect(p.x, p.y, p.w, 3);

        // Landing check
        if (
          player.x + player.w > p.x &&
          player.x < p.x + p.w &&
          player.y + player.h >= p.y &&
          player.y + player.h <= p.y + 18 &&
          player.vy >= 0
        ) {
          player.y = p.y - player.h;
          player.vy = 0;
          player.onGround = true;
        }

        if (p.x + p.w < 0) {
          platforms.splice(i, 1);
          currentScore += 15;
          speed = Math.min(10.5, speed + 0.08);
          setScore(currentScore);
        }
      }

      // Spawn new platforms
      const last = platforms[platforms.length - 1];
      if (last && last.x + last.w < W + 120) {
        const gap = 85 + Math.random() * 85;
        const nextY = Math.min(350, Math.max(200, last.y + (Math.random() - 0.5) * 90));
        platforms.push({
          x: last.x + last.w + gap,
          y: nextY,
          w: 180 + Math.random() * 180,
          h: H - nextY,
        });
      }

      // Draw player
      ctx.save();
      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 14;
      ctx.fillStyle = '#00f0ff';
      ctx.beginPath();
      ctx.roundRect(player.x, player.y, player.w, player.h, 6);
      ctx.fill();
      ctx.restore();

      if (player.y > H + 40) {
        isOver = true;
        setGameOver(true);
      }

      if (!isOver) {
        animId = requestAnimationFrame(loop);
      }
    };

    setScore(0);
    setGameOver(false);
    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('keydown', handleKeyDown);
      canvas.removeEventListener('pointerdown', triggerJump);
    };
  }, [restartKey]);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-hub-950 select-none p-4">
      <div className="flex items-center justify-between w-full max-w-[800px] mb-3 px-2 font-mono text-xs uppercase tracking-widest">
        <span className="text-electric-cyan">Distance Score: {score}</span>
        <span className="text-hub-400">Space / Tap to Jump</span>
      </div>

      <div className="relative w-full max-w-[800px] rounded-2xl overflow-hidden border border-white/15 shadow-2xl aspect-[800/420]">
        <canvas ref={canvasRef} className="w-full h-full block cursor-pointer" />
        {gameOver && (
          <div className="absolute inset-0 bg-hub-950/85 backdrop-blur-md flex flex-col items-center justify-center gap-4 p-6 text-center">
            <p className="font-display font-black text-3xl text-white uppercase">Fell Into The Void</p>
            <p className="font-mono text-sm text-electric-cyan">Score: {score}</p>
            <button
              type="button"
              onClick={() => setRestartKey((k) => k + 1)}
              className="px-6 py-2.5 rounded-full bg-white text-hub-950 font-sans text-xs font-bold tracking-widest uppercase hover:bg-electric-cyan transition-colors"
            >
              Run Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
