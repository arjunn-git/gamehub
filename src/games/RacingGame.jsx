import React, { useEffect, useRef, useState } from 'react';

/**
 * AETHER DRIFT: MICRO — Original GAMEHUB HTML5 Canvas Racing Game.
 * Dodge incoming neon traffic, collect boost cells, and survive as speed escalates.
 * Controls: Arrow Left/Right or A/D (Desktop), Touch Left/Right (Mobile).
 */
export default function RacingGame() {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [speed, setSpeed] = useState(120);
  const [gameOver, setGameOver] = useState(false);
  const [restartKey, setRestartKey] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const W = 480;
    const H = 640;
    canvas.width = W;
    canvas.height = H;

    const lanes = [90, 190, 290, 390];
    let playerLane = 1;
    let playerX = lanes[playerLane];
    const playerY = H - 110;
    let currentScore = 0;
    let currentSpeed = 5.5;
    let frame = 0;
    let isOver = false;
    let animId = 0;

    const obstacles = [];
    const roadLines = Array.from({ length: 10 }, (_, i) => i * 75);

    const handleKeyDown = (e) => {
      if (isOver && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        setRestartKey((k) => k + 1);
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        playerLane = Math.max(0, playerLane - 1);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        playerLane = Math.min(lanes.length - 1, playerLane + 1);
      }
    };

    const handlePointerDown = (e) => {
      if (isOver) {
        setRestartKey((k) => k + 1);
        return;
      }
      const rect = canvas.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      if (relX < rect.width / 2) {
        playerLane = Math.max(0, playerLane - 1);
      } else {
        playerLane = Math.min(lanes.length - 1, playerLane + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    canvas.addEventListener('pointerdown', handlePointerDown);

    const drawCar = (x, y, color, glow) => {
      ctx.save();
      ctx.shadowColor = glow;
      ctx.shadowBlur = 16;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(x - 20, y - 34, 40, 68, 8);
      ctx.fill();
      ctx.fillStyle = '#030305';
      ctx.fillRect(x - 13, y - 16, 26, 22);
      ctx.restore();
    };

    const loop = () => {
      frame += 1;
      ctx.fillStyle = '#05060b';
      ctx.fillRect(0, 0, W, H);

      // Road borders
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.35)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(35, 0);
      ctx.lineTo(35, H);
      ctx.moveTo(W - 35, 0);
      ctx.lineTo(W - 35, H);
      ctx.stroke();

      // Dashed lane dividers
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.lineWidth = 2;
      for (let i = 0; i < roadLines.length; i++) {
        roadLines[i] = (roadLines[i] + currentSpeed) % (H + 75);
        const y = roadLines[i] - 50;
        [140, 240, 340].forEach((lx) => {
          ctx.beginPath();
          ctx.moveTo(lx, y);
          ctx.lineTo(lx, y + 32);
          ctx.stroke();
        });
      }

      // Smooth lane interpolation
      playerX += (lanes[playerLane] - playerX) * 0.25;

      // Spawn obstacles
      if (frame % Math.max(22, Math.floor(46 - currentSpeed * 1.8)) === 0) {
        const lane = Math.floor(Math.random() * lanes.length);
        obstacles.push({
          x: lanes[lane],
          y: -50,
          color: Math.random() > 0.5 ? '#8b5cf6' : '#f43f5e',
        });
      }

      // Update & draw obstacles
      for (let i = obstacles.length - 1; i >= 0; i--) {
        const ob = obstacles[i];
        ob.y += currentSpeed * 0.85;
        drawCar(ob.x, ob.y, ob.color, ob.color);

        // Collision check
        if (Math.abs(ob.x - playerX) < 34 && Math.abs(ob.y - playerY) < 58) {
          isOver = true;
          setGameOver(true);
        }

        if (ob.y > H + 60) {
          obstacles.splice(i, 1);
          currentScore += 10;
          currentSpeed = Math.min(13, currentSpeed + 0.04);
          setScore(currentScore);
          setSpeed(Math.round(currentSpeed * 24));
        }
      }

      drawCar(playerX, playerY, '#00f0ff', '#00f0ff');

      if (!isOver) {
        animId = requestAnimationFrame(loop);
      }
    };

    setScore(0);
    setSpeed(120);
    setGameOver(false);
    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('keydown', handleKeyDown);
      canvas.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [restartKey]);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-hub-950 select-none p-4">
      <div className="flex items-center justify-between w-full max-w-[480px] mb-3 px-2 font-mono text-xs uppercase tracking-widest">
        <span className="text-electric-cyan">Score: {score}</span>
        <span className="text-hub-300">{speed} KM/H</span>
      </div>

      <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl max-h-[calc(100vh-180px)] aspect-[3/4]">
        <canvas ref={canvasRef} className="w-full h-full block cursor-pointer" />
        {gameOver && (
          <div className="absolute inset-0 bg-hub-950/85 backdrop-blur-md flex flex-col items-center justify-center gap-4 p-6 text-center">
            <p className="font-display font-black text-3xl text-white uppercase">Crash Detected</p>
            <p className="font-mono text-sm text-electric-cyan">Final Score: {score}</p>
            <button
              type="button"
              onClick={() => setRestartKey((k) => k + 1)}
              className="px-6 py-2.5 rounded-full bg-white text-hub-950 font-sans text-xs font-bold tracking-widest uppercase hover:bg-electric-cyan transition-colors"
            >
              Race Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
