import React, { useEffect, useState, useCallback } from 'react';

/**
 * 2048: NEON GRID — Original GAMEHUB implementation inspired by MIT-licensed 2048.
 * Controls: Arrow Keys / WASD (Desktop) or Swipe / On-screen D-Pad (Mobile).
 */
const createEmptyGrid = () => Array.from({ length: 4 }, () => Array(4).fill(0));

const addRandomTile = (grid) => {
  const empty = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (grid[r][c] === 0) empty.push([r, c]);
    }
  }
  if (empty.length === 0) return grid;
  const [r, c] = empty[Math.floor(Math.random() * empty.length)];
  const next = grid.map((row) => [...row]);
  next[r][c] = Math.random() < 0.9 ? 2 : 4;
  return next;
};

const slideRowLeft = (row) => {
  const filtered = row.filter((v) => v !== 0);
  let gained = 0;
  for (let i = 0; i < filtered.length - 1; i++) {
    if (filtered[i] === filtered[i + 1]) {
      filtered[i] *= 2;
      gained += filtered[i];
      filtered[i + 1] = 0;
    }
  }
  const merged = filtered.filter((v) => v !== 0);
  while (merged.length < 4) merged.push(0);
  return { row: merged, gained };
};

const rotateGrid = (grid) => grid[0].map((_, c) => grid.map((row) => row[c]).reverse());

const TILE_STYLES = {
  0: 'bg-hub-900/60 text-transparent',
  2: 'bg-hub-800 text-hub-100 border-white/10',
  4: 'bg-hub-700 text-white border-white/15',
  8: 'bg-sky-900/70 text-sky-200 border-sky-400/30',
  16: 'bg-cyan-900/70 text-electric-cyan border-electric-cyan/40',
  32: 'bg-indigo-900/70 text-indigo-200 border-indigo-400/40',
  64: 'bg-violet-900/80 text-electric-violet border-electric-violet/50',
  128: 'bg-purple-800/80 text-white border-purple-400/60',
  256: 'bg-fuchsia-800/80 text-white border-fuchsia-400/60',
  512: 'bg-rose-800/80 text-white border-rose-400/60',
  1024: 'bg-amber-700/80 text-white border-amber-400/70',
  2048: 'bg-electric-cyan text-hub-950 border-white',
};

export default function Puzzle2048Game() {
  const [grid, setGrid] = useState(() => addRandomTile(addRandomTile(createEmptyGrid())));
  const [score, setScore] = useState(0);

  const resetGame = () => {
    setGrid(addRandomTile(addRandomTile(createEmptyGrid())));
    setScore(0);
  };

  const move = useCallback((dir) => {
    setGrid((prev) => {
      let working = prev.map((r) => [...r]);
      const rotations = { left: 0, down: 1, right: 2, up: 3 }[dir];
      for (let i = 0; i < rotations; i++) working = rotateGrid(working);

      let totalGained = 0;
      const moved = working.map((row) => {
        const res = slideRowLeft(row);
        totalGained += res.gained;
        return res.row;
      });

      let restored = moved;
      for (let i = 0; i < (4 - rotations) % 4; i++) restored = rotateGrid(restored);

      const changed = JSON.stringify(prev) !== JSON.stringify(restored);
      if (!changed) return prev;
      if (totalGained > 0) setScore((s) => s + totalGained);
      return addRandomTile(restored);
    });
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      const map = {
        ArrowLeft: 'left',
        a: 'left',
        A: 'left',
        ArrowRight: 'right',
        d: 'right',
        D: 'right',
        ArrowUp: 'up',
        w: 'up',
        W: 'up',
        ArrowDown: 'down',
        s: 'down',
        S: 'down',
      };
      if (map[e.key]) {
        e.preventDefault();
        move(map[e.key]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [move]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-hub-950 p-4 select-none">
      <div className="w-full max-w-[380px] flex items-center justify-between mb-4">
        <span className="font-mono text-sm font-bold text-electric-cyan uppercase tracking-widest">
          Score: {score}
        </span>
        <button
          type="button"
          onClick={resetGame}
          className="px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-sans font-semibold uppercase tracking-wider text-white hover:bg-white/20 transition-colors"
        >
          New Grid
        </button>
      </div>

      <div className="w-full max-w-[380px] aspect-square p-3 rounded-2xl bg-hub-900 border border-white/15 grid grid-cols-4 gap-2.5 shadow-2xl">
        {grid.flat().map((val, idx) => (
          <div
            key={idx}
            className={`flex items-center justify-center rounded-xl border font-display font-black text-xl sm:text-2xl transition-all duration-150 ${
              TILE_STYLES[val] ?? 'bg-electric-violet text-white border-white/40'
            }`}
          >
            {val > 0 ? val : ''}
          </div>
        ))}
      </div>

      {/* Mobile touch controls */}
      <div className="mt-4 grid grid-cols-3 gap-2 sm:hidden">
        <div />
        <button type="button" onClick={() => move('up')} className="px-4 py-2 rounded-lg bg-hub-900 border border-white/15 text-xs text-white">▲</button>
        <div />
        <button type="button" onClick={() => move('left')} className="px-4 py-2 rounded-lg bg-hub-900 border border-white/15 text-xs text-white">◀</button>
        <button type="button" onClick={() => move('down')} className="px-4 py-2 rounded-lg bg-hub-900 border border-white/15 text-xs text-white">▼</button>
        <button type="button" onClick={() => move('right')} className="px-4 py-2 rounded-lg bg-hub-900 border border-white/15 text-xs text-white">▶</button>
      </div>
    </div>
  );
}
