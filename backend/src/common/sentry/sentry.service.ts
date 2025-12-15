import * as Sentry from '@sentry/node';
import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class SentryService implements OnModuleInit {
  constructor(private configService: ConfigService) {}

  onModuleInit() {
    const sentryDsn = this.configService.get<string>('SENTRY_DSN');
    const environment = this.configService.get<string>(
      'NODE_ENV',
      'development',
    );

    if (sentryDsn) {
      Sentry.init({
        dsn: sentryDsn,
        environment,
        tracesSampleRate: environment === 'production' ? 0.1 : 1.0,
        profilesSampleRate: environment === 'production' ? 0.1 : 1.0,
        integrations: [
          // Performance Monitoring
          new Sentry.Integrations.Http({ tracing: true }),
        ],
      });
      console.log('✓ Sentry initialized');
    } else {
      console.log('⚠ Sentry DSN not configured, skipping initialization');
    }
  }

  captureException(exception: any, context?: any) {
    Sentry.captureException(exception, { extra: context });
  }

  captureMessage(message: string, level: Sentry.SeverityLevel = 'info') {
    Sentry.captureMessage(message, level);
  }
}
