export default function GameBoard({ onSelectSquare, board, isGameOver }) {
  return (
    <ol id="game-board">
      {board.map((row, rowIndex) => (
        <li key={rowIndex}>
          <ol>
            {row.map((symbol, colIndex) => (
              <li key={colIndex}>
                <button aria-label={`Row ${rowIndex + 1}, column ${colIndex + 1}${symbol ? `: ${symbol}` : ''}`}
                  onClick={() => onSelectSquare(rowIndex, colIndex)}
                  disabled={isGameOver || symbol !== null}>{symbol}</button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
