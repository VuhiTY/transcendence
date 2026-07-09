import { WebSocketGateway, WebSocketServer, SubscribeMessage, ConnectedSocket, OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { eventBus } from "../app.events";
import { UserService } from '../user/user.service';
import { JwtService } from '@nestjs/jwt';

@WebSocketGateway({ cors: { 
	origin: 'http://localhost:5173'
},
	path: '/socket.io',
})

export class EventsGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
	@WebSocketServer()
	server!: Server;
	constructor(
		private userService: UserService, 
		private jwtService: JwtService
	) {}
	private socketUsers = new Map<string, number>();
	private disconnectTimers = new Map<number, ReturnType<typeof setTimeout>>();

	private getUserId(client: Socket): number | null {
	const cookieHeader = client.handshake.headers.cookie ?? '';
		const match = cookieHeader.match(/(?:^|;\s*)token=([^;]+)/);
		if (!match) return null;
		try {
			const payload = this.jwtService.verify<{ id: string }>(match[1]);
			const id = Number(payload.id);
			return isNaN(id) ? null : id;
		}
		catch {
			return null;
		}
	}

  	async handleConnection(client: Socket) {
		console.log('CLIENT CONNECTED', client.id);
		const userId = this.getUserId(client);
		if (userId !== null) {
			client.join(`user:${userId}`);
			console.log(`${userId} joined his socket`);
			this.socketUsers.set(client.id, userId);
			let user: any | null = null;
			try {
				user = await this.userService.addById(userId);
			} catch (e) {
				console.error(`addById failed for user ${userId}`, e);
				return;
			}
			const timer = this.disconnectTimers.get(userId);
			if (timer) {
				clearTimeout(timer);
				this.disconnectTimers.delete(userId);
			}
			//const user = await this.userService.addById(userId);
			if (user !== null) {
				console.log(user.id, " was in ", user.roomId);
				if (user.roomId !== null) {
					client.join(user.roomId);
					client.data.roomId = user.roomId;
					eventBus.emit("emit room", {
							roomId: user.roomId
					});
				}
				console.log('emit online to friends');
				for (const friendId of user?.friends) {
					console.log(friendId);
					this.server.to(`user:${friendId}`).emit("status", {
						username: user.username,
						status: "online",
					});
				}
				console.log('end of emit');
			}

			this.server.emit('message', {
				type: 'notification',
				payload: {
					title: `New User connected: ${client.id}`,
					text: `${client.id}`
				}
			});
		}
	}

	handleDisconnect(client: Socket) {

		console.log('CLIENT DISCONNECTED', client.id);
		const userId = this.getUserId(client);
		this.socketUsers.delete(client.id);
		if (userId !== undefined  && userId !== null) {
			client.leave(`user:${userId}`);
			console.log(`${userId} left his socket`);
			const user = this.userService.findOne(userId);
			if (user !== undefined) {
				console.log(user.id, " is in ", user.roomId);
				if (user.roomId !== null) {
					client.leave(user.roomId);
					client.data.roomId = null;
				}

				const timer = setTimeout(() => {
					console.log("killing user", userId);
					console.log('emit offline to friends');
					for (const friendId of user?.friends) {
						console.log(friendId);
						this.server.to(`user:${friendId}`).emit("status", {
							username: user.username,
							status: "offline",
						});
					}
					console.log('end of emit');
					const stillOnline =
						[...this.socketUsers.values()].some(id => id === userId);
					if (!stillOnline) {
						this.userService.remove(userId);
					}
					this.disconnectTimers.delete(userId!);
					this.server.emit('message', {
						type: 'notification',
						payload: {
							title: `User disconnected: ${client.id}`,
							text: `${client.id}`
					}});
				}, 1000 * 5);
				this.disconnectTimers.set(userId!, timer);
			}
		}
	}

	@SubscribeMessage("friendStatus")
	handleSubscribe(@ConnectedSocket() client: Socket) {
		console.log("received friend status");
		const userId = this.getUserId(client);
		if (!userId) return;
		const user = this.userService.findOne(userId);
		if (!user) return ;
		for (const friendId of user?.friends) {
			const friend = this.userService.findOne(friendId);
			if (friend) {
				console.log(userId, "thinks", friendId, ":", friend.username, "is online");
				this.server.to(`user:${userId}`).emit("status", {
					username: friend.username,
					status: "online",
				});
			} else console.log(userId, "thinks", friendId, "is offline");
		}
	}

	afterInit() {
		// Broadcast a message every 2 seconds
		/*setInterval(() => {
			this.server.emit('message', {
				type: 'health_check',
				payload: {
					title: 'Hello',
					text: `Hello from server! ${new Date().toISOString()}`
			}});
			this.server.emit('list', {
				type: 'online',
				payload: {
					array: [...this.userService.findAll().values()]
					//array: this.users
				}
			});
		}, 2000);*/
	}
}