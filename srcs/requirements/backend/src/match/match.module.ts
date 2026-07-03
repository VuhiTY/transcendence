import { Module } from '@nestjs/common';
import { dbUserModule } from 'src/dbUser/dbUser.module';
import { matchService } from './match.service';

@Module({
  imports: [dbUserModule],
  controllers: [],
  providers: [matchService],
  exports: [matchService],
})
export class matchModule {}
