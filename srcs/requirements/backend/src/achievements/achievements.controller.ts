import { AchievementsService } from "./achievements.service";
import { Controller, Get, UseGuards, Req } from "@nestjs/common";
import { AuthGuard } from "src/auth/auth.guard";


@Controller('achievements')
export class achievementsController {
	constructor(private readonly achievementsService: AchievementsService) {}

	@Get('myAchievements')
	@UseGuards(AuthGuard)
	async getAchievements(@Req() req: Request) {
		return this.achievementsService.getAchievements(Number(req['user'].id));
	}
}
