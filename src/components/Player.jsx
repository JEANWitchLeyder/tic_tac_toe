import {useState} from 'react';
export default function Player({initialName, symbol , isActive, onChangeName}){
    const [isEditing, setIsEditing] = useState(false);
    const [playerName, setPlayerName] = useState(initialName);    
    
    const handleEditClick = ()=>{
        setIsEditing(isEditing => !isEditing);// get the lastest value (true)
        setIsEditing(isEditing => !isEditing);// get the lastest value (false)
        //this is a best practice in React
        
        if(isEditing){
            onChangeName(symbol, playerName);
        }
         
    }

    function handleChange(event){
      setPlayerName(event.target.value);
    }
    let editablePlayerName =  <span className="player-name">{playerName}</span>;
    //let btnCaption = 'Edit';
    if(isEditing){
        playerName = <input type="text" required value={playerName} onChange={handleChange}/>
        //btnCaption = 'save';
    }

    return (
        <li classname = {isActive ? 'active' : undefined}>
        <span className="player">
         {playerName}
        <span className="player-symbol">{symbol}</span>
        </span>
        <button onClick={()=>handleEditClick}>{isEditing ? 'Save' : 'Edit'}</button>
      </li>
    )
}