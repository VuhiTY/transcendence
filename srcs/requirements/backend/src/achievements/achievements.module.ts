import { Module } from '@nestjs/common';
import { AchievementsService } from './achievements.service';
import { achievementsController } from './achievements.controller';

@Module({
	providers: [AchievementsService],
	controllers: [achievementsController],
	exports: [AchievementsService],
})
export class AchievementsModule {}
