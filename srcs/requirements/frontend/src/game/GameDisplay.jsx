import { PADDLE_HEIGHT, CANVAS_HEIGHT, CANVAS_WIDTH, BALL_SPEED, FRAMERATE, PADDLE_SPACING } from './game_config.js'
import { useRef, useEffect, useState } from 'react'
import { useAuth } from '../AuthContext.jsx';
import { socket } from '../backend_communication/socket'
import { render, renderEndScreen } from "./game_render.js"
import { useTranslation } from 'react-i18next'
import GameControls from './GameControls.jsx';

let hue = 0;

function GameDisplay({ onScoreUpdate, gameModeRO }) {
	const { user } = useAuth();
	const { t } = useTranslation();
	const tRef = useRef(t);
	const canvasRef = useRef(null);

	const leftPaddle = useRef({ y: (CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2) });
	const rightPaddle = useRef({ y: (CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2) });
	const ball = useRef({ x: CANVAS_WIDTH / 2, y: CANVAS_HEIGHT / 2, vx: 3, vy: 2, speed: BALL_SPEED });
	const [paused, setPaused] = useState(false);
	const [started, setStarted] = useState(false);
	const [end, setEnd] = useState(false);
	const endIntervalRef = useRef(null);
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
		tRef.current = t;
	}, [t]);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		console.log('Game mounted');

		if (!socket.connected) socket.connect();
		
		setInterval(() => {
			hue = (hue + 1) % 360;
		}, 10 / FRAMERATE);

		render(ctx, ball, leftPaddle, rightPaddle, gameModeRO, 2);
			
		/*if (!gameStarted) return;
		socket.emit("startGame", { mode: gameMode, settings: settings });*/

		// recevoir l'état du jeu et dessiner
		socket.on('gameState', (state) => {

			if (endIntervalRef.current) {
				clearInterval(endIntervalRef.current);
				endIntervalRef.current = null;
			}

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
			setEnd(true);

			const endInterval = setInterval(() => {
				hue = (hue + 1) % 360;
				render(ctx, ball, leftPaddle, rightPaddle, state.mode, false);
				state.score.leftPlayer > state.score.rightPlayer ? 
					renderEndScreen(ctx, hue, "← " + tRef.current("game.winner"), leftPaddle.current.y + (PADDLE_HEIGHT / 2), PADDLE_SPACING + 10, "left") :
					renderEndScreen(ctx, hue, tRef.current("game.winner") + " →", rightPaddle.current.y + (PADDLE_HEIGHT / 2), CANVAS_WIDTH - PADDLE_SPACING - 10, "right");
			}, 1000 / FRAMERATE);

			endIntervalRef.current = endInterval;
		});

		return () => {
			console.log('Game unmounted')
			socket.off('gameState'); // juste supprimer les listeners
			socket.off('gameOver');
			clearInterval(endIntervalRef.current);
			endIntervalRef.current = null;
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
			<button className='btn-game btn-neutral' onClick={() => socket.emit('pause', { id: user.id })}>{paused === true ? t('game.resume') : t('game.pause')}</button>
			)}
			<canvas ref={canvasRef} width={CANVAS_WIDTH} height={CANVAS_HEIGHT} />
		</div>
	);
}

export default GameDisplay