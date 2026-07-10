import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { ACHIEVEMENTS, achievement } from './achievement.definitions';
import { eventBus } from "../app.events";

@Injectable()
export class AchievementsService {
	constructor(private prisma: PrismaService) {}

	async checkAchievements(userId: number): Promise<achievement[]> {
		const user = await this.prisma.user.findUnique({ where: { id: userId } });
		if (!user) return [];

		const stats = { gamesPlayed: user.gamesPlayed, gamesWon: user.gamesWon, totalScore: user.totalScore };
		const newAchievement = ACHIEVEMENTS.filter(a => !user.achievements.includes(a.key) && a.check(stats));
		if (newAchievement.length === 0) return [];

		for(const achievement of newAchievement) {
			console.log(`achievement unlocked: ${achievement?.name}`);
			eventBus.emit("achievement", {
				userId: String(userId),
				key: achievement?.key,
				message: `Achievement unlocked: ${achievement?.name}`
			});
		}
		await this.prisma.user.update({
			where: { id: userId },
			data: { achievements: { push: newAchievement.map(a => a.key) } }
		});
		return newAchievement;
	}

	async getAchievements(userId: number) {
		const user = await this.prisma.user.findUnique({ where: { id: userId }, select: { achievements: true } });
		if (!user) return null;

		return ACHIEVEMENTS.map(achievement => ({
			key: achievement.key,
			name: achievement.name,
			description: achievement.description,
			unlocked: user.achievements.includes(achievement.key)
		}));
	}
}
