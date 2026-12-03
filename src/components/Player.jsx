import { useState } from 'react';

export default function Player({ initialName, symbol, isActive, onChangeName }) {
  const [isEditing, setIsEditing] = useState(false);
  const [playerName, setPlayerName] = useState(initialName);

  function handleEditClick() {
    if (isEditing) {
      const name = playerName.trim();
      if (!name) return;
      setPlayerName(name);
      onChangeName(symbol, name);
    }
    setIsEditing(editing => !editing);
  }

  return (
    <li className={isActive ? 'active' : undefined}>
      <span className="player">
        {isEditing ? (
          <input type="text" required aria-label={`Player ${symbol} name`} value={playerName}
            onChange={event => setPlayerName(event.target.value)} />
        ) : (
          <span className="player-name">{playerName}</span>
        )}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={handleEditClick}>{isEditing ? 'Save' : 'Edit'}</button>
    </li>
  );
}
