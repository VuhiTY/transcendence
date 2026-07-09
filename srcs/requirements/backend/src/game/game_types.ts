export interface Ball {
	x: number;
	y: number;
	vx: number;
	vy: number;
	speed: number;
}

export interface Paddle {
	y: number;
}

export interface Score {
	leftPlayer: number;
	rightPlayer: number;
}

export interface Keys {
	w: boolean;
	s: boolean;
	up: boolean;
	down: boolean;
}

export interface GameState {
	gameOver: boolean;
	paused: boolean;
	started: boolean;
}

export interface Settings {
	scoreToWin: number;
	ballSpeed: number;
	maxBallSpeed: number;
	paddleSpeed: number;
	endlessMode: boolean;
	set: boolean;
}