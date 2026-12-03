import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addTurn, deriveActivePlayer, deriveGameBoard, deriveWinner } from '../src/utils/game.js';
import { WINNING_COMBINATIONS } from '../src/winning-combination.js';
const play = moves => moves.reduce((turns, [row, col]) => addTurn(turns, row, col), []);
test('empty board, alternating moves and immutability', () => {
  const empty = [];
  const first = addTurn(empty, 0, 0);
  const second = addTurn(first, 1, 1);
  assert.equal(deriveActivePlayer(empty), 'X');
  assert.equal(deriveActivePlayer(first), 'O');
  assert.equal(deriveActivePlayer(second), 'X');
  assert.deepEqual(empty, []);
  assert.deepEqual(deriveGameBoard(second), [['X', null, null], [null, 'O', null], [null, null, null]]);
});
for (const [index, combination] of WINNING_COMBINATIONS.entries()) {
  test(`winning line ${index + 1} for either symbol`, () => {
    for (const player of ['X', 'O']) {
      const board = deriveGameBoard([]);
      for (const { row, column } of combination) board[row][column] = player;
      assert.equal(deriveWinner(board), player);
    }
  });
}
test('occupied and invalid squares rejected', () => {
  const turns = play([[0, 0]]);
  assert.equal(addTurn(turns, 0, 0), turns);
  assert.equal(addTurn(turns, -1, 0), turns);
});
test('winner stops further moves', () => {
  const turns = play([[0,0],[1,0],[0,1],[1,1],[0,2]]);
  assert.equal(deriveWinner(deriveGameBoard(turns)), 'X');
  assert.equal(addTurn(turns, 2, 2), turns);
});
test('draw and reset', () => {
  const turns = play([[0,0],[0,1],[0,2],[1,1],[1,0],[1,2],[2,1],[2,0],[2,2]]);
  assert.equal(turns.length, 9);
  assert.equal(deriveWinner(deriveGameBoard(turns)), null);
  assert.equal(addTurn(turns, 2, 2), turns);
  assert.deepEqual(deriveGameBoard([]), Array.from({length:3}, () => Array(3).fill(null)));
});
