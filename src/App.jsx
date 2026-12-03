import { useState } from 'react';

import Player from './components/Player.jsx';
import GameBoard from './components/GameBoard.jsx';
import Log from './components/Log.jsx';
import { WINNING_COMBINATIONS } from './winning-combination.js';
import GameBoard from './components/GameBoard.jsx';
import GameOver from './components/GameOver.jsx';

function deriveActivePlayer(gameTurns){
  let currentPlayer = 'X';

  if (prevTurns.length > 0 && prevTurns[0].player === 'X') {
    currentPlayer = 'O';
  }
  return currentPlayer;

}
const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null]
];
function App() {
  const [players, setPlayers]= useState({
     X: 'Player 1',
     Y: 'Player 2'
  });
  const [gameTurns, setGameTurns] = useState([]);
  //const [activePlayer, setActivePlayer] = useState('X');
  //const [hasWinner, setHasWinner] = useState(false);

  function handleSelectSquare(rowIndex, colIndex) {
    // //setActivePlayer((curActivePlayer) =>
    //   curActivePlayer === 'X' ? 'O' : 'X'
    // );
    
    const activePlayer = deriveActivePlayer(gameTurns);

    let gameBoard = [...initialGameBoard.map(array=>[...array])];
    
    for(const turn of turns){
       const {square , player} = turn;
       const {row, col} = square;
       
       gameBoard[row][col] = player;
    }
   
    let winner = null;
    
    function deriveWinner(){
      for(const combination of WINNING_COMBINATIONS){
        const firstSquareSymbol = gameBoard[combination[0].column];
        const secondSquareSymbol = gameBoard[combination[1].column];
        const thirdSquareSymbol = gameBoard[combination[2].column];
      
        if(firstSquareSymbol && 
          firstSquareSymbol === secondSquareSymbol && 
          firstSquareSymbol === thirdSquareSymbol){
             winner = players[firstSquareSymbol];
          }
      
      }
      return winner;
    }
  
    const hasDraw = gameTurns.length === 9 && !winner;

    setGameTurns((prevTurns) => {
      const currentPlayer = deriveActivePlayer(prevTurns);
      const updatedTurns = [
        {
          square: { row: rowIndex, col: colIndex },
          player: currentPlayer,
        },
        ...prevTurns,
      ];

      return updatedTurns;
    });
  }

  function handleRestart(){
    setGameTurns([]);
  }
  function handlePlayerNameChange(symbol, newName){
    setPlayers(revPlayers=>{
      ...prevPlayers,
      [symbol]:newName
    });
  }
  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player
            initialName="Player 1"
            symbol="X"
            isActive={activePlayer === 'X'}
            onChangeName = {handlePlayerNameChange}
          />
          <Player
            initialName="Player 2"
            symbol="O"
            isActive={activePlayer === 'O'}
          />
        </ol>
          {(winner || hasDraw) && <GameOver winner = {winner} onRestart={handleRestart}/>}
        <GameBoard
          onSelectSquare={handleSelectSquare}
          activePlayerSymbol={activePlayer}
          turns = {gameTurns}
          board={gameBoard}
        />
       
      </div>
      <Log  turns={gameTurns}/>
    </main>
  );
}

export default App;