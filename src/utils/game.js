import { WINNING_COMBINATIONS } from '../winning-combination.js';

export function deriveActivePlayer(gameTurns) {
  return gameTurns[0]?.player === 'X' ? 'O' : 'X';
}

export function deriveGameBoard(gameTurns) {
  const board = Array.from({ length: 3 }, () => Array(3).fill(null));
  for (const { square: { row, col }, player } of gameTurns) {
    board[row][col] = player;
  }
  return board;
}

export function deriveWinner(board) {
  for (const combination of WINNING_COMBINATIONS) {
    const [first, second, third] = combination.map(({ row, column }) => board[row][column]);
    if (first && first === second && first === third) return first;
  }
  return null;
}

export function addTurn(gameTurns, row, col) {
  const board = deriveGameBoard(gameTurns);
  if (!Number.isInteger(row) || !Number.isInteger(col) || row < 0 || row > 2 || col < 0 || col > 2 ||
      board[row][col] !== null || deriveWinner(board) || gameTurns.length === 9) {
    return gameTurns;
  }
  return [{ square: { row, col }, player: deriveActivePlayer(gameTurns) }, ...gameTurns];
}
