import { Module } from '@nestjs/common';
import { SubmissionController } from './submission.controller';
import { SubmissionService } from './submission.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { S3Module } from 'src/common/s3/s3.module';

@Module({
  imports: [PrismaModule, S3Module],
  controllers: [SubmissionController],
  providers: [SubmissionService],
})
export class SubmissionModule {}
