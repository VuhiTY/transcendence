import { useState } from 'react'
import { useRoom } from '../room/useRoom.js'
import GameMenu2 from './GameMenu2.jsx'
import GameRules from './GameRules.jsx'

function GameMenu() {
	const [roomStatus, setRoomStatus] = useState(sessionStorage.getItem('roomStatus') || null);
	const { rooms, roomId, roomMsg, onRefresh, onCreate, onJoin, onLeave } = useRoom();
	const [gameMode, setGameMode] = useState(null);
	const [settings, setSettings] = useState({
		scoreToWin: 10,
		ballSpeed: 120,
		maxBallSpeed: 240,
		paddleSpeed: 480,
		endlessMode: false,
		set: false
	});

	function handleRoomStatus(status) {
		setRoomStatus(status);
		if (status === null) sessionStorage.removeItem('roomStatus');
		else sessionStorage.setItem('roomStatus', status);
	}

	function handleGameMode(mode) {
		setGameMode(mode);
		if (mode === null) sessionStorage.removeItem('gameMode');
		else sessionStorage.setItem('gameMode', mode);
	};

	function JoinRoom() {
		return (
			<div>
				<button onClick={() => onRefresh()}>Refresh</button>
				<div>{(rooms) ? (rooms.map(room => (

					<div key={room.id}>
					<button onClick={() => onJoin(room.id)}>
						{room.id} - {room.gameMode}: {room.status}
					</button>
					</div> )))
					: 
					<p>No room available</p>
	
				}</div>
			</div>
		);
	}

	function CreateRoom() {
		return (
			<div> {(gameMode === null) ?
				(<div>
					<button onClick={() => handleGameMode("solo_training")}>Training Mode</button>
					<button onClick={() => handleGameMode("solo_bot")}>PPPB Mode</button>
					<button onClick={() => handleGameMode("local")}>Local Mode</button>
					<button onClick={() => handleGameMode("online")}>Online Mode</button>
				</div>) : (<div>
					<button onClick={() => handleGameMode(null)}>Back</button>
					<p>Rules are stuck to default</p>
				</div>)
			} </div>
		);
	}

	return (
		<div>
			<h3>-{roomStatus}-</h3>
			<p>I am in '{roomId}'</p>
			<p>{roomMsg}</p>
			<div> {(roomStatus === null) ? (<div>

				<p>{'Create -> GameMode -> Rules'}</p>
				<button onClick={() => handleRoomStatus('hosting')}>Create</button>
				<p>{'Join -> list of rooms'}</p>
				<button onClick={() => handleRoomStatus('joining')}>Join</button>

			</div>) : (<div>

				<button onClick={() => handleRoomStatus(null)}>Back</button>

				<div> {(roomStatus === 'hosting') ? (<div>
						<p>{'Create -> GameMode -> rules -> create room -> load guest params -> play'}</p>
						<CreateRoom />
				</div>) : (<div>
						<p>{'Join -> join room -> load guest params -> play'}</p>
						<JoinRoom />
				</div>)} </div>

			<button onClick={() => onLeave()}>Leave</button>
			</div>)} </div>

			<GameMenu2 />
		</div>
	);
}

export default GameMenu