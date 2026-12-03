import React, { useEffect, useRef, useState } from 'react';

/**
 * ORBITAL BREAKER — Original GAMEHUB HTML5 Canvas Arcade Brick-Breaker.
 * Controls: Mouse / Touch drag or Arrow Left/Right.
 */
export default function ArcadeBreakerGame() {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState('playing'); // 'playing' | 'won' | 'lost'
  const [restartKey, setRestartKey] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const W = 640;
    const H = 480;
    canvas.width = W;
    canvas.height = H;

    let paddleX = W / 2 - 55;
    const paddleW = 110;
    const paddleH = 12;
    let ballX = W / 2;
    let ballY = H - 60;
    let dx = 4.2;
    let dy = -4.2;
    let currentScore = 0;
    let animId = 0;
    let ended = false;

    const cols = 8;
    const rows = 4;
    const bricks = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        bricks.push({
          x: 34 + c * 73,
          y: 48 + r * 30,
          w: 64,
          h: 18,
          alive: true,
          color: r % 2 === 0 ? '#00f0ff' : '#8b5cf6',
        });
      }
    }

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
      const relX = ((e.clientX - rect.left) / rect.width) * W;
      paddleX = Math.max(0, Math.min(W - paddleW, relX - paddleW / 2));
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    canvas.addEventListener('pointermove', onPointerMove);

    const loop = () => {
      ctx.fillStyle = '#05060b';
      ctx.fillRect(0, 0, W, H);

      if (keys.left) paddleX = Math.max(0, paddleX - 7);
      if (keys.right) paddleX = Math.min(W - paddleW, paddleX + 7);

      ballX += dx;
      ballY += dy;

      if (ballX < 8 || ballX > W - 8) dx = -dx;
      if (ballY < 8) dy = -dy;

      // Paddle bounce
      if (
        ballY >= H - 34 &&
        ballY <= H - 20 &&
        ballX >= paddleX &&
        ballX <= paddleX + paddleW &&
        dy > 0
      ) {
        const hitOffset = (ballX - (paddleX + paddleW / 2)) / (paddleW / 2);
        dx = hitOffset * 5.5;
        dy = -Math.abs(dy);
      }

      // Bricks
      let aliveCount = 0;
      for (const b of bricks) {
        if (!b.alive) continue;
        aliveCount += 1;
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.roundRect(b.x, b.y, b.w, b.h, 4);
        ctx.fill();

        if (ballX > b.x && ballX < b.x + b.w && ballY > b.y && ballY < b.y + b.h) {
          b.alive = false;
          dy = -dy;
          currentScore += 25;
          setScore(currentScore);
        }
      }

      if (aliveCount === 0) {
        ended = true;
        setStatus('won');
      }

      // Paddle
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(paddleX, H - 26, paddleW, paddleH, 6);
      ctx.fill();

      // Ball
      ctx.save();
      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#00f0ff';
      ctx.beginPath();
      ctx.arc(ballX, ballY, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (ballY > H + 12) {
        ended = true;
        setStatus('lost');
      }

      if (!ended) animId = requestAnimationFrame(loop);
    };

    setScore(0);
    setStatus('playing');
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
      <div className="flex items-center justify-between w-full max-w-[640px] mb-3 px-2 font-mono text-xs uppercase tracking-widest">
        <span className="text-electric-cyan">Score: {score}</span>
        <span className="text-hub-400">Mouse / Arrows to Move</span>
      </div>

      <div className="relative w-full max-w-[640px] rounded-2xl overflow-hidden border border-white/15 shadow-2xl aspect-[4/3]">
        <canvas ref={canvasRef} className="w-full h-full block cursor-none" />
        {status !== 'playing' && (
          <div className="absolute inset-0 bg-hub-950/85 backdrop-blur-md flex flex-col items-center justify-center gap-4 p-6 text-center">
            <p className="font-display font-black text-3xl text-white uppercase">
              {status === 'won' ? 'Sector Cleared!' : 'Signal Lost'}
            </p>
            <p className="font-mono text-sm text-electric-cyan">Final Score: {score}</p>
            <button
              type="button"
              onClick={() => setRestartKey((k) => k + 1)}
              className="px-6 py-2.5 rounded-full bg-white text-hub-950 font-sans text-xs font-bold tracking-widest uppercase hover:bg-electric-cyan transition-colors"
            >
              Play Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
