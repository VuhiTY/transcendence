import { PADDLE_HEIGHT, CANVAS_HEIGHT, CANVAS_WIDTH, BALL_SPEED, FRAMERATE } from './game_config.js'
import { useRef, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../AuthContext.jsx';
import { socket } from '../backend_communication/socket'
import { render } from "./game_render.js"
import GameControls from './GameControls.jsx';

function GameDisplay({ onScoreUpdate, gameModeRO }) {
	const { t } = useTranslation();
	const { user } = useAuth();
	const canvasRef = useRef(null);

	const leftPaddle = useRef({ y: (CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2) });
	const rightPaddle = useRef({ y: (CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2) });
	const ball = useRef({ x: CANVAS_WIDTH / 2, y: CANVAS_HEIGHT / 2, vx: 3, vy: 2, speed: BALL_SPEED });
	const [paused, setPaused] = useState(false);
	const [started, setStarted] = useState(false);
	// const [gameMode, setGameMode] = useState("");


	const score = useRef({ leftPlayer: 0, rightPlayer: 0 });
	const [countdown, setCountdown] = useState(null);
	/*const [gameStarted, setGameStarted] = useState(sessionStorage.getItem('gameStarted') === 'true');
	const [isPaused, setIsPaused] = useState(false);
	const isPausedRef = useRef(false);*/

	useEffect(() => {
		if (!socket.connected) socket.connect();
		socket.on('connect', () => {
			console.log('connecté au backend', socket.id);
		});

		socket.on('SFX', (data) => {
				const audio = new Audio(`/Audio/${data.sound}.mp3`);
				console.log("playing audio : /Audio/", data.sound, ".mp3");
				audio.volume = 0.1;	
				audio.play();
			});

		return () => {
			socket.off('connect');
			socket.off('SFX');
		};
	}, []);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		console.log('Game mounted');

		render(ctx, ball, leftPaddle, rightPaddle, gameModeRO, 2);
		/*if (!gameStarted) return;
		socket.emit("startGame", { mode: gameMode, settings: settings });*/

		// recevoir l'état du jeu et dessiner
		socket.on('gameState', (state) => {
			ball.current = state.ball;
			leftPaddle.current = state.leftPaddle;
			rightPaddle.current = state.rightPaddle;
			onScoreUpdate(state.score);
			setPaused(state.gameState.paused);
			setStarted(state.gameState.started);

			render(ctx, ball, leftPaddle, rightPaddle, state.gameMode, state.gameState.paused);
		});

		socket.on('gameOver', (state) => {
			onScoreUpdate(state.score);
			setStarted(false);
		});

		return () => {
			console.log('Game unmounted')
			socket.off('gameState'); // juste supprimer les listeners
			socket.off('gameOver');
		};
	}, []);

	function startGame() {
		if (!socket.connected) socket.connect();
		socket.emit("startGame");
	}

	return (
		<div>
			{started === false ? (
			<button className='btn-game btn-start' onClick={() => startGame()}>{t('game.start')}</button>) : (
			<button className='btn-game btn-neutral' onClick={() => socket.emit('pause', { id: user.id })}>{t(paused === true ? 'game.resume' : 'game.pause')}</button>
			)}
			<canvas ref={canvasRef} width={CANVAS_WIDTH} height={CANVAS_HEIGHT} />
			<div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
			</div>
		</div>
	);
}

export default GameDisplay