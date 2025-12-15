import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { SentryService } from './sentry.service';
import * as Sentry from '@sentry/node';

jest.mock('@sentry/node');

describe('SentryService', () => {
  let service: SentryService;
  let configService: ConfigService;

  const mockConfigService = {
    get: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SentryService,
        {
          provide: ConfigService,
          useValue: mockConfigService,
        },
      ],
    }).compile();

    service = module.get<SentryService>(SentryService);
    configService = module.get<ConfigService>(ConfigService);

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('onModuleInit', () => {
    it('should initialize Sentry when DSN is provided', () => {
      mockConfigService.get.mockImplementation(
        (key: string, defaultValue?: any) => {
          if (key === 'SENTRY_DSN') return 'https://test@sentry.io/123';
          if (key === 'NODE_ENV') return 'production';
          return defaultValue;
        },
      );

      service.onModuleInit();

      expect(Sentry.init).toHaveBeenCalledWith({
        dsn: 'https://test@sentry.io/123',
        environment: 'production',
        tracesSampleRate: 0.1,
        profilesSampleRate: 0.1,
        integrations: expect.any(Array),
      });
    });

    it('should use higher sample rates in development', () => {
      mockConfigService.get.mockImplementation(
        (key: string, defaultValue?: any) => {
          if (key === 'SENTRY_DSN') return 'https://test@sentry.io/123';
          if (key === 'NODE_ENV') return 'development';
          return defaultValue;
        },
      );

      service.onModuleInit();

      expect(Sentry.init).toHaveBeenCalledWith({
        dsn: 'https://test@sentry.io/123',
        environment: 'development',
        tracesSampleRate: 1.0,
        profilesSampleRate: 1.0,
        integrations: expect.any(Array),
      });
    });

    it('should not initialize Sentry when DSN is not provided', () => {
      mockConfigService.get.mockImplementation(
        (key: string, defaultValue?: any) => {
          if (key === 'SENTRY_DSN') return null;
          if (key === 'NODE_ENV') return 'development';
          return defaultValue;
        },
      );

      const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
      service.onModuleInit();

      expect(Sentry.init).not.toHaveBeenCalled();
      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining('Sentry DSN not configured'),
      );
      consoleSpy.mockRestore();
    });
  });

  describe('captureException', () => {
    it('should capture exception with context', () => {
      const error = new Error('Test error');
      const context = {
        method: 'GET',
        url: '/api/test',
        user: '123',
      };

      service.captureException(error, context);

      expect(Sentry.captureException).toHaveBeenCalledWith(error, {
        extra: context,
      });
    });

    it('should capture exception without context', () => {
      const error = new Error('Test error');

      service.captureException(error);

      expect(Sentry.captureException).toHaveBeenCalledWith(error, {
        extra: undefined,
      });
    });
  });

  describe('captureMessage', () => {
    it('should capture message with default info level', () => {
      service.captureMessage('Test message');

      expect(Sentry.captureMessage).toHaveBeenCalledWith(
        'Test message',
        'info',
      );
    });

    it('should capture message with custom level', () => {
      service.captureMessage('Warning message', 'warning');

      expect(Sentry.captureMessage).toHaveBeenCalledWith(
        'Warning message',
        'warning',
      );
    });

    it('should capture message with error level', () => {
      service.captureMessage('Error message', 'error');

      expect(Sentry.captureMessage).toHaveBeenCalledWith(
        'Error message',
        'error',
      );
    });
  });
});
