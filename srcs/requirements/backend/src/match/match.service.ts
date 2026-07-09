import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { dbUserService } from "src/dbUser/dbUser.service";

@Injectable()
export class matchService {
	constructor(private prisma: PrismaService,
		private dbUser: dbUserService
	) {}

	async results(gameMode: string, player1Id: number, player1Score: number, player2Id: number, player2Score: number, winnerId: number) {
		await this.dbUser.playedGame(player1Id, player1Score);
		await this.dbUser.playedGame(player2Id, player2Score);
		await this.dbUser.wonGame(winnerId);
		return this.prisma.match.create({ data: { gameMode, player1Id, player2Id, player1Score, player2Score, winnerId } });
	}

	async getHistory(userId: number) {
		return this.prisma.match.findMany({
			where: { OR:[{ player1Id: userId }, { player2Id: userId }] },
			orderBy: { overAt: 'desc' },
			include: {
				player1: { select: { username: true, avatarPath: true } },
				player2: { select: { username: true, avatarPath: true } },
				winner:  { select: { username: true, avatarPath: true } }
			}
		})
	}
}
