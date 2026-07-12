import { WebSocketGateway, WebSocketServer, SubscribeMessage, ConnectedSocket, OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { eventBus } from "../app.events";
import { UserService } from '../user/user.service';
import { JwtService } from '@nestjs/jwt';

console.log('[EventsGateway] CORS origin (LINK):', process.env.LINK);
@WebSocketGateway({ cors: {
	origin: process.env.LINK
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
				if (user.roomId !== null) {
					client.join(user.roomId);
					client.data.roomId = user.roomId;
					eventBus.emit("emit room", {
							roomId: user.roomId
					});
				}
				for (const friendId of user?.friends) {
					this.server.to(`user:${friendId}`).emit("status", {
						username: user.username,
						status: "online",
					});
				}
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

		console.log('CLIENT RELOAD', client.id);
		const userId = this.getUserId(client);
		this.socketUsers.delete(client.id);
		if (userId !== undefined  && userId !== null) {
			client.leave(`user:${userId}`);
			const user = this.userService.findOne(userId);
			if (user !== undefined) {
				if (user.roomId !== null) {
					client.leave(user.roomId);
					client.data.roomId = null;
				}

				const timer = setTimeout(() => {
					console.log('CLIENT DISCONNECTED', client.id);
					for (const friendId of user?.friends) {
						this.server.to(`user:${friendId}`).emit("status", {
							username: user.username,
							status: "offline",
						});
					}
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
		const userId = this.getUserId(client);
		if (!userId) return;
		const user = this.userService.findOne(userId);
		if (!user) return ;
		for (const friendId of user?.friends) {
			const friend = this.userService.findOne(friendId);
			if (friend) {
				this.server.to(`user:${userId}`).emit("status", {
					username: friend.username,
					status: "online",
				});
			}
		}
	}

	afterInit() {}
}