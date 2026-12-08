export const BOARD_SIZE = 5;
const CELL_COUNT = BOARD_SIZE * BOARD_SIZE;
const LINE_LENGTH = 4;
const directions = [[0, 1], [1, 0], [1, 1], [1, -1]];
const winningLines = Array.from({ length: CELL_COUNT }, (_, cell) => {
  const row = Math.floor(cell / BOARD_SIZE);
  const column = cell % BOARD_SIZE;
  return directions.flatMap(([dy, dx]) => {
    const endRow = row + dy * (LINE_LENGTH - 1);
    const endColumn = column + dx * (LINE_LENGTH - 1);
    if (endRow >= BOARD_SIZE || endColumn < 0 || endColumn >= BOARD_SIZE) return [];
    return [Array.from({ length: LINE_LENGTH }, (_, step) => cell + (dy * BOARD_SIZE + dx) * step)];
  });
}).flat();

export function newRound(round = 1, score = [0, 0]) {
  return {
    cells: Array(CELL_COUNT).fill(0),
    round,
    turn: round % 2 === 1 ? 1 : 2,
    ply: 0,
    result: null,
    line: [],
    score,
    ready: [false, false],
  };
}

export function applyMove(match, player, cell, round, ply) {
  if (
    match.result !== null || player !== match.turn || round !== match.round || ply !== match.ply ||
    !Number.isInteger(cell) || match.cells[cell] !== 0
  ) return match;

  const cells = match.cells.with(cell, player);
  const line = winningLines.find((candidate) => candidate.every((index) => cells[index] === player));
  const draw = match.ply + 1 === CELL_COUNT;
  return {
    ...match,
    cells,
    ply: match.ply + 1,
    turn: 3 - player,
    result: line ? player : draw ? 0 : null,
    line: line ?? [],
    score: line ? match.score.with(player - 1, match.score[player - 1] + 1) : match.score,
  };
}

export function acceptRematch(match, player, round) {
  if (match.result === null || round !== match.round) return match;
  const ready = match.ready.with(player - 1, true);
  return ready.every(Boolean) ? newRound(match.round + 1, match.score) : { ...match, ready };
}

export function isMatchState(state) {
  return state && Array.isArray(state.cells) && state.cells.length === CELL_COUNT &&
    state.cells.every((cell) => [0, 1, 2].includes(cell)) &&
    Number.isSafeInteger(state.round) && state.round > 0 &&
    Number.isInteger(state.ply) && state.ply >= 0 && state.ply <= CELL_COUNT &&
    [1, 2].includes(state.turn) && [null, 0, 1, 2].includes(state.result) &&
    Array.isArray(state.line) && state.line.length <= LINE_LENGTH &&
    state.line.every((cell) => Number.isInteger(cell) && cell >= 0 && cell < CELL_COUNT) &&
    Array.isArray(state.score) && state.score.length === 2 &&
    state.score.every((points) => Number.isSafeInteger(points) && points >= 0) &&
    Array.isArray(state.ready) && state.ready.length === 2 &&
    state.ready.every((ready) => typeof ready === 'boolean');
}
