import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { MetricsModule } from './metrics/metrics.module';
import { ThrottlerModule } from '@nestjs/throttler';
import { ScheduleModule as NestScheduleModule } from '@nestjs/schedule';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { SentryInterceptor } from './common/sentry/sentry.interceptor';
import { SentryModule } from './common/sentry/sentry.module';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { BoardModule } from './board/board.module';
import { SubmissionModule } from './submission/submission.module';
import { AnalyticsModule } from './analytics/analytics.module';
import { PopupModule } from './popup/popup.module';
import { UploadModule } from './upload/upload.module';
import { SettingModule } from './setting/setting.module';
import { ScheduleModule } from './schedule/schedule.module';
import { IcrmModule } from './icrm/icrm.module';
import { ItemModule } from './item/item.module';

@Module({
  imports: [
    // 환경변수 설정
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env.prod'],
    }),

    // Rate Limiting
    ThrottlerModule.forRoot([
      {
        ttl: parseInt(process.env.THROTTLE_TTL || '60', 10) * 1000,
        limit: parseInt(process.env.THROTTLE_LIMIT || '100', 10),
      },
    ]),

    // 스케줄러 (NestJS 스케줄러 모듈)
    NestScheduleModule.forRoot(),

    // 모듈
    PrismaModule,
    MetricsModule,
    SentryModule,
    AuthModule,
    UserModule,
    BoardModule,
    SubmissionModule,
    AnalyticsModule,
    PopupModule,
    UploadModule,
    SettingModule,
    ScheduleModule,
    IcrmModule,
    ItemModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_INTERCEPTOR,
      useClass: SentryInterceptor,
    },
  ],
})
export class AppModule {}
