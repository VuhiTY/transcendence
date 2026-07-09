import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import '../styles/GamePage.css'
import GameBleachers from './GameBleachers'
import GameChat from './GameChat'
import GameHeader from './GameHeader'
import GameDisplay from './GameDisplay'

function GamePage({ gameMode, players, spectators, roomId }) {
	const { t } = useTranslation();
	const [score, setScore] = useState({ leftPlayer: 0, rightPlayer: 0 });

	return (
		<div className="game-page">
			<GameHeader score={score} gameMode={gameMode} players={players} />
			<div className="game-canvas-wrapper">
				<GameDisplay onScoreUpdate={setScore} gameModeRO={gameMode} />
				{/* <Game gameMode={gameMode} onScoreUpdate={setScore} settings={settings} onLeave={onLeave} /> */}
			</div>
			<GameBleachers spectators={spectators} />
			<GameChat roomId={roomId} />
			<h3>{t('game.press_space_clap')}</h3>
		</div>
	);
}

export default GamePage