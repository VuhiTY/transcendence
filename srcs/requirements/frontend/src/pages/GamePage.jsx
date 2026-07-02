import { useState } from 'react'
import { Link } from 'react-router-dom'
import Game from '../game/Game.jsx'
import { useRoom } from '../room/useRoom.js'
import '../styles/tmpHome.css'
import { socket } from '../backend_communication/socket.js'

// GamePage —> wraps Game component in a full page
function GamePage()
{
	const { rooms, roomId, roomMsg, onRefresh, onCreate, onJoin, onLeave } = useRoom();
	const [gameMode, setGameMode] = useState(sessionStorage.getItem('gameMode') || null);

	const handleMode = (mode) => {
		sessionStorage.setItem('gameMode', mode);
		setGameMode(mode);
	};

	if (!gameMode){
		console.log('mode selection');
	}
	else {
		if (!roomId) {
			console.log('room selection, gameMode:', gameMode);
		}
		else {
			console.log('game launched i think, gameMode:', gameMode);
		}
	}

	return (
		<div className="page">
			{!gameMode ? (
				<div>
					<table className="blockDark">
					<thead></thead>
					<tbody>
						<tr className="blocklight"><th>
							<input type="button" id="gamemode_solo_training" 
							onClick={() => handleMode("solo_training")} hidden
							/><label for="gamemode_solo_training" className="shiny-btn"
							style={{ "--base": "var(--color1)" }}>
								Training Mode
							</label>
						</th></tr>
						<tr className="blocklight"><th>
							<input type="button" id="gamemode_solo_bot" 
							onClick={() => handleMode("solo_bot")} hidden
							/><label for="gamemode_solo_bot" className="shiny-btn"
							style={{ "--base": "var(--color2)" }}>
								PPPB Mode
							</label>
						</th></tr>
						<tr className="blocklight"><th>
							<input type="button" id="gamemode_local" 
							onClick={() => handleMode("local")} hidden
							/><label for="gamemode_local" className="shiny-btn"
							style={{ "--base": "var(--color3)" }}>
								Local Mode
							</label>
						</th></tr>
						<tr className="blocklight"><th>
							<input type="button" id="gamemode_online" 
							onClick={() => handleMode("online")} hidden
							/><label for="gamemode_online" className="shiny-btn"
							style={{ "--base": "var(--color4)" }}>
								Online Mode
							</label>
						</th></tr>
					</tbody>
					</table>
				</div>
			) : (
				<div>
					{!roomId ? (
						<div>
							<button onClick={() => (setGameMode(null) || sessionStorage.removeItem('gameMode'))}>Game Mode</button>
							<button onClick={() => onCreate()}>Create</button>
							{rooms && rooms.map(room => (
								<div>
								<button onClick={() => onJoin(room.id)}>
									{room.id} - {room.players[0]}: ?/?
								</button>
								</div>
							))}
							<button onClick={() => onRefresh()}>Refresh</button>
						</div>
					) : (
						<div>
							<button onClick={() => onLeave()}>Leave</button>
							<div>
								<Game gameMode={gameMode} onGameOver={() => onLeave()} />
							</div>
							<p>{roomMsg}</p>
						</div>
					)}
				</div>
			)}
		</div>
	);
}

export default GamePage;