import { Module } from '@nestjs/common';
import { dbUserModule } from 'src/dbUser/dbUser.module';
import { matchService } from './match.service';
import { matchController } from './match.controller';

@Module({
  imports: [dbUserModule],
  controllers: [matchController],
  providers: [matchService],
  exports: [matchService],
})
export class matchModule {}
