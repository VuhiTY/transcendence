import { WebSocketGateway, WebSocketServer, SubscribeMessage, MessageBody, ConnectedSocket } from '@nestjs/websockets';
import { Server } from 'socket.io';
import { Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import { RoomService } from '../room/room.service';
import { UserService } from '../user/user.service';
import { dbUserService } from '../dbUser/dbUser.service';
import { update } from '../game/game_update';
import { Ball, Paddle, Score, Keys, GameState, Settings } from '../game/game_types';
import { CANVAS_WIDTH, CANVAS_HEIGHT, PADDLE_HEIGHT, BALL_SPEED, FRAMERATE, SCORE_TO_WIN } from '../game/game_config';

@WebSocketGateway({ 
    cors: { origin: 'http://localhost:5173' },
    path: '/socket.io',
})
export class GameGateway {
    @WebSocketServer()
    server!: Server;

    constructor(
        public roomService: RoomService,
		public userService: UserService,
        public dbUser: dbUserService
    ) {
        console.log('GameGateway created');
    }

	@SubscribeMessage("getRoom")
	getRoom() {
		this.server.emit('list', {
			type: 'rooms',
			payload: {
				array: this.roomService.findAll()
			}
		});
	}

	@SubscribeMessage("createRoom")
	createRoom(
		@ConnectedSocket() socket: any,
		@MessageBody() data: {
			userId: string,
			mode: string,
			settings: Settings
		}
	) {
		console.log(data.userId, ' attempts to create room');
		if (!data.userId) return ;
		const user = this.userService.findOne(data.userId);
		if (user === undefined) return ;
		const max = (data.mode === 'online') ? 2 : 1;
		const room = this.roomService.new(data.userId, max);
		if (room === undefined) return ;
		room.gameMode = data.mode;
		room.settings = data.settings;
		socket.data.roomId = room.id;
		user.roomId = room.id;
		socket.join(room.id);
		this.server.to(room.id).emit('message', {
			type: 'notification',
			payload: {
				title: 'roomMsg',
				text: `1/${room.getMaxPlayers()}: ${room.id}`,
				roomId: room.id,
				players: [data.userId],
				spectators: []
			}
		});
	}

	@SubscribeMessage("joinRoom")
	joinRoom(
		@ConnectedSocket() socket: any,
		@MessageBody() data: {
			userId: string
			roomId: string,
		}
	) {
		const roomId = data.roomId;
		//if (!roomId) roomId = this.roomService.findAny();
		console.log(data.userId, ' attempts to join ', roomId);
		const user = this.userService.findOne(data.userId);
		if (user === undefined) return ;
		if (!roomId) return ;
		const room = this.roomService.join(roomId, data.userId);
		if (room === undefined) return ;
		const max = room.getMaxPlayers();
		socket.data.roomId = roomId;
		user.roomId = room.id;
		socket.join(roomId);
		this.server.to(socket.data.roomId).emit('message', {
			type: 'notification',
			payload: {
				title: 'roomMsg',
				text: `${room.getPlayers().length}/${(max < 0) ? '?' : max}: ${socket.data.roomId}`,
				roomId: roomId,
				players: room.getPlayers(),
				spectators: room.getSpectators()
			}
		});
	}
	@SubscribeMessage("leaveRoom")
	leaveRoom(
		@ConnectedSocket() socket: any,
		@MessageBody() data: {
			userId: string
		}
	) {
		console.log(data.userId, ' attempts to leave ', socket.data.roomId);
		if (!socket.data.roomId) return ;
		const roomId = socket.data.roomId;
		const room = this.roomService.findOne(roomId);
		if (room === undefined) return ;
		if (data.userId !== null) {
			const user = this.userService.findOne(data.userId);
			if (user === undefined) return ;
			this.roomService.leave(roomId, data.userId);
			user.roomId = null;
			console.log(data.userId, ' left room ', roomId);
		}
		socket.leave(roomId);
		socket.data.roomId = null;
		console.log(data.userId, ' left socket room ', roomId);
		this.server.to(roomId).emit('message', {
			type: 'notification',
			payload: {
				title: 'roomMsg',
				text: `${room.getPlayers().length}/${room.getMaxPlayers()}: ${roomId}`,
				players: room.getPlayers(),
				spectators: room.getSpectators()
			}
		});
	}

    @SubscribeMessage('inputs')
    handleInputs(
		@MessageBody() data: { 
			id: string,
			keys: Keys },
		@ConnectedSocket() socket: any) {
		if (!socket.data.roomId) return ;
		const room = this.roomService.findOne(socket.data.roomId);
		if (room === undefined) return ;
		if (room.gameMode === 'local') {
			// local means both ws and ud come from the same user and control the right player
			room.keys = data.keys;
			return ;
		}
		const players = room.getPlayers();
		if (players[0] === data.id) {
			room.keys.w = data.keys.w || data.keys.up;
			room.keys.s = data.keys.s || data.keys.down;
		}
		if (players.length > 1 && players[1] === data.id) {
			room.keys.up = data.keys.w || data.keys.up;
			room.keys.down = data.keys.s || data.keys.down;
		}
    }

	@SubscribeMessage('pause')
	handlePause(
		@MessageBody() data: { 
			id: string },
		@ConnectedSocket() socket: any) {
		if (!socket.data.roomId) return ;
		const room = this.roomService.findOne(socket.data.roomId);
		if (room === undefined) return ;
		const players = room.getPlayers();
		console.log("yay", players.length);
		if (players[0] === data.id || (players.length > 1 && players[1] === data.id)) {
			room.gameState.paused = !room.gameState.paused;
		}
	}

	@SubscribeMessage('endGame')
	handleEndGame(
		@ConnectedSocket() socket: any) {
		if (!socket.data.roomId) return ;
		const room = this.roomService.findOne(socket.data.roomId);
		if (room === undefined) return ;
		room.endGame = true;
	}

	@SubscribeMessage('chatMessage')
	async handleChatMessage(
		@ConnectedSocket() socket: any,
		@MessageBody() data: { userId: string; message: string }) {
		if (!socket.data.roomId) return ;
		const message = data.message?.trim();
		if (!message) return ;
		const now = Date.now();
		if (socket.data.lastChat && now - socket.data.lastChat < 500) return ;
		socket.data.lastChat = now;
		// resolve username server-side 
		const user = await this.dbUser.findById(Number(data.userId));
		this.server.to(socket.data.roomId).emit('chatMessage', {
			username: user?.username ?? 'Unknown',
			message,
			timestamp: now,
			roomId: socket.data.roomId,
		});
	}

    @SubscribeMessage('startGame')
    handleStartGame(
		@ConnectedSocket() socket: any) {
		if (!socket.data.roomId) return ;
		const room = this.roomService.findOne(socket.data.roomId);
		if (room === undefined) return ;
        if (room.gameInterval) return; // déjà lancé

		room.ball = { 
			x: CANVAS_WIDTH / 2, 
			y: CANVAS_HEIGHT / 2, 
			vx: Math.random() > 0.5 ? 3 : -3,
			vy: (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 3) + 1),
			speed: room.settings.ballSpeed,
		};
		room.leftPaddle = { y: CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2 };
		room.rightPaddle = { y: CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2 };
		room.score = { leftPlayer: 0, rightPlayer: 0 };
		room.keys = { w: false, s: false, up: false, down: false };
		room.gameState = { gameOver: false, paused: false };
		room.resetPending = false;
		room.endGame = false;
		room.gameEnded = false;
		room.lastTime = Date.now();

		const roomId = socket.data.roomId;

        room.gameInterval = setInterval(() => {
			const now = Date.now();
			const deltaTime = (now - room.lastTime) / 1000;
			room.lastTime = now;

			if (!room.gameState.gameOver && !room.gameState.paused) {
				update(room.ball, room.leftPaddle, room.rightPaddle, room.gameState, room.score, room.keys, deltaTime, room.gameMode, room.settings);
			}
			else if (room.gameState.gameOver && !room.gameState.paused) {
				if (!room.resetPending) {
					room.resetPending = true;
					setTimeout(() => {
						room.ball = {
							x: CANVAS_WIDTH / 2,
							y: CANVAS_HEIGHT / 2,
							vx: Math.random() > 0.5 ? 3 : -3,
							vy: (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 3) + 1),
							speed: room.settings.ballSpeed 
						};
						room.leftPaddle = { y: CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2 };
						room.rightPaddle = { y: CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2 };
						room.gameState.gameOver = false;
						room.resetPending = false;
					}, 2000);
				}
			}

			// vérification après update, pas dans un else
			if ((!room.settings.endlessMode && (room.score.leftPlayer >= room.settings.scoreToWin || room.score.rightPlayer >= room.settings.scoreToWin)) || (room.endGame && room.gameMode != "online")) {
				if (room.gameEnded) return;
				room.gameEnded = true;
				clearInterval(room.gameInterval);
				room.gameInterval = null;
				this.server.to(room.id).emit('gameOver', { score: room.score });
				const players = room.getPlayers();
				const isNaturalWin = room.score.leftPlayer >= room.settings.scoreToWin || room.score.rightPlayer >= room.settings.scoreToWin;
				players.forEach(id => {
					const uid = parseInt(id, 10);
					if (!isNaN(uid)) this.dbUser.playedGame(uid).catch(() => {});
				});
				if (isNaturalWin) {
					const winnerIdx = room.score.leftPlayer >= room.settings.scoreToWin ? 0 : 1;
					const winnerId = players[winnerIdx] ?? players[0];
					if (winnerId) {
						const uid = parseInt(winnerId, 10);
						if (!isNaN(uid)) this.dbUser.wonGame(uid).catch(() => {});
					}
				}
				return;
			}
			
			this.server.to(room.id).emit('gameState', {
				ball: room.ball,
				leftPaddle: room.leftPaddle,
				rightPaddle: room.rightPaddle,
				score: room.score,
				gameState: room.gameState,
				gameMode: room.gameMode
			});
		}, 1000 / FRAMERATE);
    }
}