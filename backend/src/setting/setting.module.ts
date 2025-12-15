import { Module } from '@nestjs/common';
import { SettingService } from './setting.service';
import { SettingController } from './setting.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { SubmissionModule } from 'src/submission/submission.module';

@Module({
  imports: [PrismaModule, SubmissionModule],
  controllers: [SettingController],
  providers: [SettingService],
  exports: [SettingService],
})
export class SettingModule {}
