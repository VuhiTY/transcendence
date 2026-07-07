import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { JwtModule } from '@nestjs/jwt';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { GroupModule } from './group/group.module';
import { RoomModule } from './room/room.module';
import { AuthModule } from './auth/auth.module';
import { SocketModule } from './services/socket.module';
import { dbUserModule } from './dbUser/dbUser.module';
import { matchModule } from './match/match.module';
import { AchievementsModule } from './achievements/achievements.module';

@Module({
  imports: [
	PrismaModule,
	RoomModule,
	GroupModule,
	UserModule,
	SocketModule,
	JwtModule.register({
		global:true,
		secret: "super_cool_secret_to_change_absolutely_pls",
		signOptions: {expiresIn: '7d'},
		}),
	AuthModule,
	AchievementsModule,
	dbUserModule,
	matchModule
	],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
