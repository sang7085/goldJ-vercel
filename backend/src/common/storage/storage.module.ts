import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { StorageService } from './storage.service';
import { LocalStorageService } from './local-storage.service';
import { S3Module } from '../s3/s3.module';

@Module({
  imports: [ConfigModule, S3Module],
  providers: [StorageService, LocalStorageService],
  exports: [StorageService],
})
export class StorageModule {}

