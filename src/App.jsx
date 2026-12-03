import { useState } from 'react';
import Player from './components/Player.jsx';
import GameBoard from './components/GameBoard.jsx';
import GameOver from './components/GameOver.jsx';
import Log from './components/Log.jsx';
import { addTurn, deriveActivePlayer, deriveGameBoard, deriveWinner } from './utils/game.js';

const PLAYERS = { X: 'Player 1', O: 'Player 2' };

export default function App() {
  const [players, setPlayers] = useState(PLAYERS);
  const [gameTurns, setGameTurns] = useState([]);

  const activePlayer = deriveActivePlayer(gameTurns);
  const gameBoard = deriveGameBoard(gameTurns);
  const winnerSymbol = deriveWinner(gameBoard);
  const winner = winnerSymbol ? players[winnerSymbol] : null;
  const hasDraw = gameTurns.length === 9 && !winnerSymbol;
  const isGameOver = Boolean(winnerSymbol) || hasDraw;

  function handleSelectSquare(row, col) {
    setGameTurns(prevTurns => addTurn(prevTurns, row, col));
  }

  function handleRestart() {
    setGameTurns([]);
  }

  function handlePlayerNameChange(symbol, newName) {
    setPlayers(prevPlayers => ({ ...prevPlayers, [symbol]: newName }));
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          {Object.entries(PLAYERS).map(([symbol, initialName]) => (
            <Player key={symbol} initialName={initialName} symbol={symbol}
              isActive={!isGameOver && activePlayer === symbol}
              onChangeName={handlePlayerNameChange} />
          ))}
        </ol>
        {isGameOver && <GameOver winner={winner} onRestart={handleRestart} />}
        <GameBoard board={gameBoard} onSelectSquare={handleSelectSquare} isGameOver={isGameOver} />
      </div>
      <Log turns={gameTurns} />
    </main>
  );
}
