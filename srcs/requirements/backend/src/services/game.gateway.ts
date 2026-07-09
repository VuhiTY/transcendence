import { WebSocketGateway, WebSocketServer, SubscribeMessage, MessageBody, ConnectedSocket } from '@nestjs/websockets';
import { Server } from 'socket.io';
import { eventBus } from "../app.events";
import { RoomService } from '../room/room.service';
import { UserService } from '../user/user.service';
import { dbUserService } from '../dbUser/dbUser.service';
import { update } from '../game/game_update';
import { matchService } from '../match/match.service';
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
        public dbUser: dbUserService,
		public matchService: matchService
    ) {
        console.log('GameGateway created');
		eventBus.on("user deleted", (data: any) => {
			console.log("gateway detected a room leave:", data.userId);
			this.leaveRoom(data.roomId, data.userId);
		});
		eventBus.on("emit room", (data: any) => {
			console.log("gateway detected a room emit:", data.roomId);
			this.emitRoom(data.roomId);
		});
		eventBus.on("achievement", (data: any) => {
			console.log("EMIT ACHIEVEMENT");
			this.server.to(`user:${data.userId}`).emit('banner', {
				payload: {
					message: data.message
				}
			});
		});
    }

	@SubscribeMessage("getRoom")
	getRoom(
		@MessageBody() data: {
			userId: string,
		}
	) {
		if (!data.userId) return ;
		this.server.to(`user:${data.userId}`).emit('list', {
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

	emitRoom(roomId: string) {
		if (roomId == undefined) return console.log("roomId undefined");
		const room = this.roomService.findOne(roomId);
		if (room == undefined) return console.log("room undefined");
		const max = room.getMaxPlayers();
		this.server.to(roomId).emit('message', {
			type: 'notification',
			payload: {
				title: 'roomMsg',
				text: `${room.getPlayers().length}/${(max < 0) ? '?' : max}: ${roomId}`,
				roomId: roomId,
				players: room.getPlayers(),
				spectators: room.getSpectators()
			}
		});
		console.log("successfull room emit");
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
		console.log(data.userId, ' attempts to join ', roomId);
		const user = this.userService.findOne(data.userId);
		if (user === undefined) return ;
		if (!roomId) return ;
		const room = this.roomService.join(roomId, data.userId);
		if (room === undefined) return ;
		socket.data.roomId = roomId;
		user.roomId = room.id;
		socket.join(roomId);
		this.emitRoom(roomId);
		
	}

	leaveRoom(roomId: string, userId: string) {
		const room = this.roomService.findOne(roomId);
		if (room === undefined) return console.log("room to leave not found:", roomId, typeof roomId);
		if (userId !== null) {
			this.roomService.leave(roomId, userId);
			const user = this.userService.findOne(userId);
			if (user !== undefined) user.roomId = null;
			console.log(userId, ' left room ', roomId);
		}
		else console.log("user to leave not found:", userId, typeof userId);
		this.server.to(roomId).emit('message', {
			type: 'notification',
			payload: {
				title: 'roomMsg',
				text: `${room.getPlayers().length}/${room.getMaxPlayers()}: ${roomId}`,
				players: room.getPlayers(),
				spectators: room.getSpectators()
			}
		});
		console.log("urgency leave success");
	}
	@SubscribeMessage("leaveRoom")
	leaveRoomSocket(
		@ConnectedSocket() socket: any,
		@MessageBody() data: {
			userId: string
		}
	) {
		console.log(data.userId, ' attempts to leave ', socket.data.roomId);
		if (!socket.data.roomId) return ;
		this.leaveRoom(socket.data.roomId, data.userId);
		socket.leave(socket.data.roomId);
		console.log(data.userId, ' left socket room ', socket.data.roomId);
		socket.data.roomId = null;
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
		const players = room.getPlayers();
		if (room.gameMode === 'local') {
			// local means both ws and ud come from the same user and control the right player
			if (players[0] === data.id) {
				room.keys = data.keys;
			}
			return ;
		}
		if (players[0] === data.id) {
			room.keys.w = data.keys.w || data.keys.up;
			room.keys.s = data.keys.s || data.keys.down;
		}
		if (players.length > 1 && players[1] === data.id) {
			room.keys.up = data.keys.w || data.keys.up;
			room.keys.down = data.keys.s || data.keys.down;
		}
    }

	@SubscribeMessage('SFX')
	handleSoundEffect(
		@ConnectedSocket() socket: any,
		@MessageBody() data: { sound: string }
	) {
		if (!socket.data.roomId) return;
		this.server.to(socket.data.roomId).emit('SFX', { sound: data.sound });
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
		room.gameState = { gameOver: false, paused: false, started: true };
		room.resetPending = false;
		room.endGame = false;
		room.gameEnded = false;
		room.lastTime = Date.now();

		const roomId = socket.data.roomId;

        room.gameInterval = setInterval(() => {
			const now = Date.now();
			const deltaTime = (now - room.lastTime) / 1000;
			room.lastTime = now;

			if (!room.gameState.paused) {
				update(room.ball, room.leftPaddle, room.rightPaddle, room.gameState, room.score, room.keys, deltaTime, room.gameMode, room.settings);
			}
			if (room.gameState.gameOver && !room.gameState.paused) {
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
						// room.leftPaddle = { y: CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2 };
						// room.rightPaddle = { y: CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2 };
						room.gameState.gameOver = false;
						room.resetPending = false;
					}, 2000);
				}
			}

			// vérification après update, pas dans un else
			if ((!room.settings.endlessMode && (room.score.leftPlayer >= room.settings.scoreToWin || room.score.rightPlayer >= room.settings.scoreToWin)) || (room.endGame && room.gameMode != "online")) {
				this.server.to(room.id).emit('gameOver', { score: room.score });
				const players = room.getPlayers();
				if (players.length > 1) {
					const p1Id = parseInt(players[0], 10);
					const p2Id = parseInt(players[1], 10);
					const winnerId = room.score.leftPlayer > room.score.rightPlayer ? p1Id : p2Id;
					
					this.matchService.results(
						room.gameMode,
						p1Id,
						room.score.leftPlayer,
						p2Id,
						room.score.rightPlayer,
						winnerId
					);
				}
				clearInterval(room.gameInterval);
				room.gameInterval = null;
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