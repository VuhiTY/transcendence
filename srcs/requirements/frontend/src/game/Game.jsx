import { useRef, useEffect, useState } from 'react'
import { io } from 'socket.io-client'
import { socket } from '../backend_communication/socket'
import { PADDLE_HEIGHT, CANVAS_HEIGHT, CANVAS_WIDTH, BALL_SPEED, FRAMERATE } from './game_config.js'
import { render } from "./game_render2.js"
import { useAuth } from '../AuthContext.jsx';
import Message from '../Message.jsx';
// import { useRoom } from '../room/useRoom.js'
// import gameMode from '../pages/GameMenu.jsx'

function Game({ gameMode, onScoreUpdate, settings, onLeave }) {
	const canvasRef = useRef(null);
	const leftPaddle = useRef({ y: (CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2) });
	const rightPaddle = useRef({ y: (CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2) });
	const ball = useRef({ x: CANVAS_WIDTH / 2, y: CANVAS_HEIGHT / 2, vx: 3, vy: 2, speed: BALL_SPEED });
	const keysBE = useRef({ w: false, s: false, up: false, down: false });
	const score = useRef({ leftPlayer: 0, rightPlayer: 0 });
	const { user } = useAuth();
	const [gameStarted, setGameStarted] = useState(sessionStorage.getItem('gameStarted') === 'true');
	const [isPaused, setIsPaused] = useState(false);
	const isPausedRef = useRef(false);

	// clear sessionStorage on unmount to avoid stale gameStarted state
	useEffect(() => {
		return () => { sessionStorage.removeItem('gameStarted'); };
	}, []);
	console.log('did game started ?? ', gameStarted);
	console.log('endless mode ?? ', settings.endlessMode);

	// écoute du clavier
	useEffect(() => {
		const handleKeyDown = (e) => {
			if (e.key === "w" || e.key === "W") keysBE.current.w = true;
			if (e.key === "s" || e.key === "S") keysBE.current.s = true;
			if (e.key === "ArrowUp") keysBE.current.up = true;
			if (e.key === "ArrowDown") keysBE.current.down = true;
		};
		const handleKeyUp = (e) => {
			if (e.key === "w" || e.key === "W") keysBE.current.w = false;
			if (e.key === "s" || e.key === "S") keysBE.current.s = false;
			if (e.key === "ArrowUp") keysBE.current.up = false;
			if (e.key === "ArrowDown") keysBE.current.down = false;
		};
		window.addEventListener("keydown", handleKeyDown);
		window.addEventListener("keyup", handleKeyUp);
		return () => {
			window.removeEventListener("keydown", handleKeyDown);
			window.removeEventListener("keyup", handleKeyUp);
		}
	}, []);

	useEffect(() => {
		if (!socket.connected) socket.connect();
		//socket = io('/', { path: '/backend/socket.io' });

		socket.on('connect', () => {
			console.log('connecté au backend', socket.id);
		});

		/*return () => {
			socket.disconnect();
		};*/
	}, []);

	// connexion socket + boucle de rendu
	useEffect(() => {
		
		const canvas = canvasRef.current;
		const ctx = canvas.getContext("2d");
		
		console.log('Game mounted AAAAAAAAAAA');

		render(ctx, ball, leftPaddle, rightPaddle, score, gameMode, isPausedRef.current, gameStarted);
		if (!gameStarted) return;
		socket.emit("startGame", { mode: gameMode, settings: settings });

		// envoyer les inputs au backend 60fps
		const inputInterval = setInterval(() => {
			socket.emit('inputs', {
				id: user.id,
				keys: keysBE.current });
		}, 1000 / FRAMERATE);

		// recevoir l'état du jeu et dessiner
		socket.on('gameState', (state) => {
			ball.current = state.ball;
			leftPaddle.current = state.leftPaddle;
			rightPaddle.current = state.rightPaddle;
			score.current = state.score;
			onScoreUpdate(state.score);
			
			isPausedRef.current = state.gameState.paused;
    		setIsPaused(state.gameState.paused);
			render(ctx, ball, leftPaddle, rightPaddle, score, gameMode, isPausedRef.current, gameStarted);
		});

		function hitGameOver() {
			sessionStorage.removeItem('gameStarted');
			//sessionStorage.removeItem('gameMode');
			
			console.log('game is over');
			setIsPaused(false);
			// onGameOver();
			setGameStarted(false); // on revient à l'écran du bouton
			score.current = data.score;
			score.current.leftPlayer = 0; // on garde le score final
			score.current.rightPlayer = 0; // on garde le score final
		}

		socket.on('gameOver', (data) => {
			hitGameOver();
		});

		return () => {
			console.log('Game unmounted BBBBBBBBBBB') 
			clearInterval(inputInterval);
			socket.off('gameState'); // juste supprimer les listeners
			socket.off('gameOver');  // sans déconnecter le socket
		};
	}, [gameStarted]);

	const handleStart = () => {
		sessionStorage.setItem('gameStarted', 'true');
		setGameStarted(true);
	};

	function handleEnd() {
		sessionStorage.removeItem('gameStarted');
		setGameStarted(false);
		// onGameOver();
		socket.emit('endGame');
		console.log('End Game button was pressed');
	}

	function handleLeave () {
		sessionStorage.removeItem('gameStarted');
		setGameStarted(false);
		sessionStorage.removeItem('gameStarted');
		console.log('game is over');
		setIsPaused(false);
		setGameStarted(false);
		clearInterval(inputInterval);
		socket.off('gameState');
		socket.off('gameOver');
		console.log('Leave Game button was pressed');
		onLeave();

		// // sessionStorage.removeItem('gameStarted');
		// sessionStorage.removeItem('gameMode');
		
		// console.log('game is over');
		// setIsPaused(false);
		// // onGameOver();
		// // setGameStarted(false); // on revient à l'écran du bouton
		// // score.current = data.score;
		// score.current.leftPlayer = 0; // on garde le score final
		// score.current.rightPlayer = 0;
		// return () => {
		// 	clearInterval(inputInterval);
		// 	socket.off('gameState'); // juste supprimer les listeners
		// 	socket.off('gameOver');  // sans déconnecter le socket
		// };

	}

	// function handleEnd(str) {
	// 	sessionStorage.removeItem('gameStarted');
	// 	setGameStarted(false);
	// 	// onGameOver();
	// 	if (str === "end"){
	// 		socket.emit('endGame');
	// 	}
	// 	else if (str === "leave") {
	// 		socket.emit('leaveGame');
	// 		onLeave();
	// 	}
	// 	console.log('End Game button was pressed');
	// }

	const handlePause = () => { socket.emit('pause'); }
	return (
	<>
		<button className='btn-game btn-leave' onClick={() => handleLeave()}>Leave</button>
		<canvas ref={canvasRef} width={CANVAS_WIDTH} height={CANVAS_HEIGHT} />
		{!gameStarted ? (
			<div>
				<button className="btn-game btn-start" onClick={handleStart}>Start the game !</button>
			</div>
		) : (
			<div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
				{gameMode != "online" ? (
					<div>
						<button className="btn-game btn-neutral" onClick={handlePause}>
							{isPaused == true ? "Resume" : "Pause"}
						</button>
						<button className="btn-game btn-neutral" onClick={() => handleEnd()}>End Game</button>
					</div>
				) : (
					null
				)}
			</div>
		)}
	</>
	);
}

export default Game;