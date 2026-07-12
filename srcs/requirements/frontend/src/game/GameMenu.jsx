import { useState } from 'react'
import { useRoom } from '../room/useRoom.js'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../AuthContext.jsx';
import GameRules from './GameRules.jsx'
import GameDisplay from './GameDisplay.jsx'
import GamePage from './GamePage.jsx'
import '../styles/GamePage.css'

import { socket } from '../backend_communication/socket'
import GameControls from './GameControls.jsx'
import GameMenuJoinRoom from './GameMenuJoinRoom.jsx';

function GameMenu() {
	const { t } = useTranslation();
	const { user } = useAuth();
	const [roomStatus, setRoomStatus] = useState(sessionStorage.getItem('roomStatus') || null);
	const { rooms, roomId, roomMsg, onRefresh, onCreate, onJoin, onLeave, players, spectators } = useRoom();
	const [gameMode, setGameMode] = useState(sessionStorage.getItem('gameMode') || null);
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
		sessionStorage.setItem('gameMode', mode);
	};

	function onValidate() {
		if (settings.scoreToWin < 1) {setSettings({...settings, scoreToWin: 1}); return;}
		if (settings.scoreToWin > 100) {setSettings({...settings, scoreToWin: 100}); return}
		onCreate(gameMode, settings);
	};

	function JoinRoom() {
		return (
			<div>
				<button className='btn-game btn-neutral' onClick={() => onRefresh()}>{t('game.room_refresh')}</button>
				<div>
					{/* <table className=''>
						<thead></thead>
						<tbody>
						<tr> */}
						{(rooms) ? (rooms.map(room => (
					<div key={room.id}>
					<input type="button" id="menu_join_room"
						onClick={() => onJoin(room.id) || setGameMode(room.gameMode)} hidden
						/><label htmlFor="menu_join_room" className="shiny-btn"
						style={{ "--base": "var(--color1)" }}>
							<GameMenuJoinRoom room={room} />
						</label>
					{/* <button onClick={() => (onJoin(room.id) || setGameMode(room.gameMode))}>
						<GameMenuJoinRoom room={room} />
					</button> */}
					</div> )))
					:
					<p>{t('game.no_room_available')}</p>

				}
				{/* </tr></tbody></table> */}
				</div>
			</div>
		);
	}

	function CreateRoom() {
		return (
			<div> {(gameMode === null) ?
				(<div>
					<button className='btn-game btn-neutral' onClick={() => handleRoomStatus(null)}>{t('game.back')}</button><br />
					<button className='btn-game btn-neutral' onClick={() => handleGameMode("solo_training")}>{t('game.mode_training')}</button>
					<button className='btn-game btn-neutral' onClick={() => handleGameMode("solo_bot")}>{t('game.mode_pppb')}</button>
					<button className='btn-game btn-neutral' onClick={() => handleGameMode("local")}>{t('game.mode_local')}</button>
					<button className='btn-game btn-neutral' onClick={() => handleGameMode("online")}>{t('game.mode_online')}</button>
				</div>) : (<div>
					<button className='btn-game btn-neutral' onClick={() => handleGameMode(null)}>{t('game.back')}</button>
					<GameRules settings={settings} setSettings={setSettings} validate={() => onValidate()} />
				</div>)
			} </div>
		);
	}

	function handleLeave() {
		sessionStorage.removeItem("gameMode");
		setGameMode(null);
		handleRoomStatus(null);
		onLeave();
	}

	return (
		<div className="page bg-color" style={{background: 'linear-gradient(180deg, var(--block-neutral-color) 0%, var(--block-dark-color) 100%)'}}>
		{user ? (
			<div>
				<GameControls />
				{/* <h3>-{roomStatus}-</h3>
				<p>I am in '{roomId}'</p>
				<p>{roomMsg}</p> */}
				<div> {(roomId === null) ? <div>
					<div> {(roomStatus === null) ? (<div>

						<button className='btn-game btn-neutral' onClick={() => handleRoomStatus('hosting')}>{t('game.room_create')}</button>
						<button className='btn-game btn-neutral' onClick={() => handleRoomStatus('joining')}>{t('game.room_join')}</button>

					</div>) : (<div>

						<div> {(roomStatus === 'hosting') ? (<div>
								<CreateRoom />
						</div>) : (<div>
								<button className='btn-game btn-neutral' onClick={() => handleRoomStatus(null)}>{t('game.back')}</button>
								<JoinRoom />
						</div>)} </div>

					</div>)} </div>
				</div> : (<div>
					<button className='btn-game btn-neutral' onClick={() => handleLeave()}>{t('game.leave')}</button>
					<GamePage gameMode={gameMode} players={players} spectators={spectators} roomId={roomId}/>
				</div> )} </div>
			</div>
		) : (
			<h3>{t('game.login_required')}</h3>
		)}
		</div>
	);
}

export default GameMenu