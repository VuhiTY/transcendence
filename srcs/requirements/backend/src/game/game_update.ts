import { PADDLE_SPEED, PADDLE_HEIGHT, PADDLE_WIDTH, PADDLE_SPACING, MAX_BALL_SPEED, CANVAS_HEIGHT, CANVAS_WIDTH, BALL_ACCELERATION, SCORE_TO_WIN, BALL_SHIFTING, BALL_SPEED } from './game_config'
import { Ball, Paddle, GameState, Score, Keys, Settings } from './game_types';

export function update(ball: Ball, leftPaddle: Paddle, rightPaddle: Paddle, gameState: GameState, score: Score, keys: Keys, deltaTime: number, gameMode: string, settings: Settings) {

	if (ball.x <= 0 || ball.x >= CANVAS_WIDTH) {
		if (ball.x <= 0 && !gameState.gameOver) score.rightPlayer += 1;
		if (ball.x >= CANVAS_WIDTH && !gameState.gameOver) score.leftPlayer += 1;
		gameState.gameOver = true;
	}

	if (keys.w && leftPaddle.y - settings.paddleSpeed * deltaTime > -settings.paddleSpeed * deltaTime)
        leftPaddle.y -= settings.paddleSpeed * deltaTime;
    if (keys.s && leftPaddle.y + settings.paddleSpeed * deltaTime < CANVAS_HEIGHT - PADDLE_HEIGHT + settings.paddleSpeed * deltaTime)
        leftPaddle.y += settings.paddleSpeed * deltaTime;
	if (gameMode == "solo_bot") {
		if (ball.x >= (CANVAS_WIDTH / 2) && ball.vx > 0)
		{
			if ((ball.y >= (rightPaddle.y + PADDLE_HEIGHT / 2)) && (rightPaddle.y + settings.paddleSpeed * deltaTime) < (CANVAS_HEIGHT - PADDLE_HEIGHT) + settings.paddleSpeed * deltaTime)
				rightPaddle.y += settings.paddleSpeed * deltaTime;
			if ((ball.y <= (rightPaddle.y + PADDLE_HEIGHT / 2)) && (rightPaddle.y - settings.paddleSpeed * deltaTime) > 0 - settings.paddleSpeed * deltaTime)
				rightPaddle.y -= settings.paddleSpeed * deltaTime;
		}
	}
	else {
		if (keys.up && rightPaddle.y - settings.paddleSpeed * deltaTime > -settings.paddleSpeed * deltaTime)
			rightPaddle.y -= settings.paddleSpeed * deltaTime;
		if (keys.down && rightPaddle.y + settings.paddleSpeed * deltaTime < CANVAS_HEIGHT - PADDLE_HEIGHT + settings.paddleSpeed * deltaTime)
			rightPaddle.y += settings.paddleSpeed * deltaTime;
	}
	
	if (gameState.gameOver) return;

	// Annoying ass collisions test left
	if (ball.vy > 0 && (ball.x <= (PADDLE_WIDTH + PADDLE_SPACING) && ball.x > PADDLE_SPACING) && ((ball.y > leftPaddle.y) && (ball.y < (leftPaddle.y + Math.abs(ball.vy))))) {ball.y = leftPaddle.y; ball.vy = -ball.vy;}
	else if (ball.vy < 0 && (ball.x <= (PADDLE_WIDTH + PADDLE_SPACING) && ball.x > PADDLE_SPACING) && ((ball.y < (leftPaddle.y + PADDLE_HEIGHT)) && (ball.y > (leftPaddle.y + PADDLE_HEIGHT - 10)))) {ball.y = (leftPaddle.y + PADDLE_HEIGHT); ball.vy = -ball.vy;}

	else if (ball.vx < 0 && (ball.x <= (PADDLE_WIDTH + PADDLE_SPACING) && ball.x >= (PADDLE_WIDTH + PADDLE_SPACING) - (Math.abs(ball.vx) * ball.speed)) && (ball.y > leftPaddle.y && ball.y < (leftPaddle.y + PADDLE_HEIGHT))) {
		ball.x = (PADDLE_WIDTH + PADDLE_SPACING);
		ball.vx = -ball.vx;
		if (ball.speed < settings.maxBallSpeed) ball.speed += BALL_ACCELERATION;
		ball.vy += (Math.random() > 0.5 ? Math.random() / 3 : -(Math.random() / 3));
	}

	// Annoying ass collisions test right
	if (ball.vy > 0 && (ball.x >= (CANVAS_WIDTH - (PADDLE_WIDTH + PADDLE_SPACING)) && ball.x < (CANVAS_WIDTH - PADDLE_SPACING)) && ((ball.y > rightPaddle.y) && (ball.y < (rightPaddle.y + Math.abs(ball.vy))))) {ball.y = rightPaddle.y; ball.vy = -ball.vy;}
	else if (ball.vy < 0 && (ball.x >= (CANVAS_WIDTH - (PADDLE_WIDTH + PADDLE_SPACING)) && ball.x < (CANVAS_WIDTH - PADDLE_SPACING)) && ((ball.y < (rightPaddle.y + PADDLE_HEIGHT)) && (ball.y > (rightPaddle.y + PADDLE_HEIGHT - 10)))) {ball.y = (rightPaddle.y + PADDLE_HEIGHT); ball.vy = -ball.vy;}

	// if ((ball.x <= (PADDLE_WIDTH + PADDLE_SPACING) && ball.x >= (PADDLE_WIDTH + PADDLE_SPACING) - (Math.abs(ball.vx) * ball.speed)) && (ball.y > leftPaddle.y && ball.y < (leftPaddle.y + PADDLE_HEIGHT))) {ball.x = (PADDLE_WIDTH + PADDLE_SPACING); ball.vx = -ball.vx; if (ball.speed < settings.maxBallSpeed) {ball.speed += BALL_ACCELERATION;} ball.vy += (Math.random() > 0.5 ? Math.random() / 3 : -(Math.random() / 3));}
	// if ((ball.x >= (CANVAS_WIDTH - (PADDLE_WIDTH + PADDLE_SPACING)) && ball.x <= (CANVAS_WIDTH - (PADDLE_WIDTH + PADDLE_SPACING)) +  (Math.abs(ball.vx) * ball.speed)) && (ball.y > rightPaddle.y && ball.y < (rightPaddle.y + PADDLE_HEIGHT)) || (gameMode == "solo_training" && (ball.x >= (CANVAS_WIDTH - (PADDLE_WIDTH + PADDLE_SPACING))))) {ball.x = (CANVAS_WIDTH - (PADDLE_WIDTH + PADDLE_SPACING)); ball.vx = -ball.vx; if (ball.speed < settings.maxBallSpeed) {ball.speed += BALL_ACCELERATION;} ball.vy += (Math.random() > 0.5 ? Math.random() / 3 : -(Math.random() / 3));}


	else if (ball.vx > 0 && (ball.x >= (CANVAS_WIDTH - (PADDLE_WIDTH + PADDLE_SPACING)) && ball.x <= (CANVAS_WIDTH - (PADDLE_WIDTH + PADDLE_SPACING)) + (Math.abs(ball.vx) * ball.speed)) && (ball.y > rightPaddle.y && ball.y < (rightPaddle.y + PADDLE_HEIGHT)) || (gameMode === "solo_training" && ball.x >= (CANVAS_WIDTH - (PADDLE_WIDTH + PADDLE_SPACING)))) {
		ball.x = (CANVAS_WIDTH - (PADDLE_WIDTH + PADDLE_SPACING));
		ball.vx = -ball.vx;
		if (ball.speed < settings.maxBallSpeed) ball.speed += BALL_ACCELERATION;
		ball.vy += (Math.random() > 0.5 ? Math.random() / 3 : -(Math.random() / 3));
	}

	if (ball.y <= 0) {ball.y = 0; ball.vy = -ball.vy;}
	if (ball.y >= CANVAS_HEIGHT) {ball.y = CANVAS_HEIGHT; ball.vy = -ball.vy;}


	ball.y += ball.vy * ball.speed * deltaTime + 1 - 1;
	ball.x += ball.vx * ball.speed * deltaTime;
	return;
}