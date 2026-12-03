import React, { useEffect, useRef, useState } from 'react';

/**
 * STARLIGHT VANGUARD — Original GAMEHUB HTML5 Canvas Space Shooter.
 * Controls: Arrow Keys / WASD to Move, Space (or Auto-fire) to Shoot, Touch drag on Mobile.
 */
export default function SpaceShooterGame() {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [restartKey, setRestartKey] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const W = 520;
    const H = 620;
    canvas.width = W;
    canvas.height = H;

    let shipX = W / 2;
    const shipY = H - 70;
    let currentScore = 0;
    let frame = 0;
    let isOver = false;
    let animId = 0;

    const bullets = [];
    const enemies = [];
    const stars = Array.from({ length: 45 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      s: 1 + Math.random() * 2,
    }));

    const keys = { left: false, right: false };

    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = true;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = true;
    };
    const onKeyUp = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
    };
    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      shipX = Math.max(24, Math.min(W - 24, ((e.clientX - rect.left) / rect.width) * W));
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    canvas.addEventListener('pointermove', onPointerMove);

    const loop = () => {
      frame += 1;
      ctx.fillStyle = '#04050a';
      ctx.fillRect(0, 0, W, H);

      // Starfield
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      for (const st of stars) {
        st.y = (st.y + st.s * 0.9) % H;
        ctx.fillRect(st.x, st.y, st.s, st.s);
      }

      if (keys.left) shipX = Math.max(24, shipX - 6);
      if (keys.right) shipX = Math.min(W - 24, shipX + 6);

      // Auto-fire pulse
      if (frame % 11 === 0) {
        bullets.push({ x: shipX, y: shipY - 20 });
      }

      // Spawn enemies
      if (frame % 32 === 0) {
        enemies.push({
          x: 30 + Math.random() * (W - 60),
          y: -25,
          speed: 2.2 + Math.min(3.5, currentScore / 300),
        });
      }

      // Bullets
      ctx.fillStyle = '#00f0ff';
      for (let i = bullets.length - 1; i >= 0; i--) {
        bullets[i].y -= 9;
        ctx.fillRect(bullets[i].x - 2, bullets[i].y - 8, 4, 12);
        if (bullets[i].y < -15) bullets.splice(i, 1);
      }

      // Enemies
      for (let i = enemies.length - 1; i >= 0; i--) {
        const en = enemies[i];
        en.y += en.speed;

        ctx.fillStyle = '#f43f5e';
        ctx.beginPath();
        ctx.moveTo(en.x, en.y + 16);
        ctx.lineTo(en.x - 16, en.y - 12);
        ctx.lineTo(en.x + 16, en.y - 12);
        ctx.closePath();
        ctx.fill();

        // Bullet hit
        let destroyed = false;
        for (let j = bullets.length - 1; j >= 0; j--) {
          const b = bullets[j];
          if (Math.abs(b.x - en.x) < 18 && Math.abs(b.y - en.y) < 18) {
            bullets.splice(j, 1);
            enemies.splice(i, 1);
            currentScore += 20;
            setScore(currentScore);
            destroyed = true;
            break;
          }
        }
        if (destroyed) continue;

        // Ship collision
        if (Math.abs(en.x - shipX) < 24 && Math.abs(en.y - shipY) < 24) {
          isOver = true;
          setGameOver(true);
        }

        if (en.y > H + 25) {
          enemies.splice(i, 1);
        }
      }

      // Draw Player Ship
      ctx.save();
      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 14;
      ctx.fillStyle = '#00f0ff';
      ctx.beginPath();
      ctx.moveTo(shipX, shipY - 20);
      ctx.lineTo(shipX - 18, shipY + 14);
      ctx.lineTo(shipX + 18, shipY + 14);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      if (!isOver) animId = requestAnimationFrame(loop);
    };

    setScore(0);
    setGameOver(false);
    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      canvas.removeEventListener('pointermove', onPointerMove);
    };
  }, [restartKey]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-hub-950 p-4 select-none">
      <div className="flex items-center justify-between w-full max-w-[520px] mb-3 px-2 font-mono text-xs uppercase tracking-widest">
        <span className="text-electric-cyan">Score: {score}</span>
        <span className="text-hub-400">Auto-Fire · Move with Arrows / Mouse</span>
      </div>

      <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl max-h-[calc(100vh-180px)] aspect-[520/620]">
        <canvas ref={canvasRef} className="w-full h-full block cursor-crosshair" />
        {gameOver && (
          <div className="absolute inset-0 bg-hub-950/85 backdrop-blur-md flex flex-col items-center justify-center gap-4 p-6 text-center">
            <p className="font-display font-black text-3xl text-white uppercase">Hull Breached</p>
            <p className="font-mono text-sm text-electric-cyan">Final Score: {score}</p>
            <button
              type="button"
              onClick={() => setRestartKey((k) => k + 1)}
              className="px-6 py-2.5 rounded-full bg-white text-hub-950 font-sans text-xs font-bold tracking-widest uppercase hover:bg-electric-cyan transition-colors"
            >
              Launch Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
