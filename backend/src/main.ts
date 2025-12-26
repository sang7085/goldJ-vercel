import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { SentryInterceptor } from './common/sentry/sentry.interceptor';
import { ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';
import { Reflector } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import * as bcrypt from 'bcrypt';
import * as path from 'path';
import * as express from 'express';

async function bootstrap() {
  // 앱 생성
  // const app = await NestFactory.create(AppModule);
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Nginx(X-Forwarded-For 헤더) 신뢰 설정
  // -> @Ip() 데코레이터로 사용자 IP 추출 가능 해짐
  app.set('trust proxy', 1);

  // CORS 설정
  const configService = app.get(ConfigService);
  app.enableCors({
    origin: configService.get('CORS_ORIGIN')?.split(',') || [
      'http://localhost:3000',
      'http://localhost:3001',
      'http://kyoroho.com',
      'http://www.kyoroho.com',
      'http://admin.kyoroho.com',
      'https://kyoroho.com',
      'https://www.kyoroho.com',
      'https://admin.kyoroho.com',
      'http://goldjclinic.com',
      'http://www.goldjclinic.com',
      'http://admin.goldjclinic.com',
      'https://goldjclinic.com',
      'https://www.goldjclinic.com',
      'https://admin.goldjclinic.com',
    ],
    credentials: true,
  });

  // Sentry 글로벌 인터셉터
  const sentryInterceptor = app.get(SentryInterceptor);
  app.useGlobalInterceptors(sentryInterceptor);

  // 글로벌 API 접두사 설정
  app.setGlobalPrefix('api');

  // 보안 헤더
  // app.use(helmet());

  // 압축
  // app.use(compression());

  // Cookie Parser
  // app.use(cookieParser());

  // 정적 파일 서빙 설정 (로컬 스토리지 모드일 때)
  // helmet보다 먼저 설정하여 정적 파일이 제대로 서빙되도록 함
  const storageType = configService.get<string>('STORAGE_TYPE')?.toLowerCase();
  // s3가 아니면 모두 로컬 스토리지 사용 (기본값이 local)
  if (storageType !== 's3') {
    const uploadDir = configService.get<string>('UPLOAD_DIR') || './uploads';
    const uploadPath = path.isAbsolute(uploadDir)
      ? uploadDir
      : path.join(process.cwd(), uploadDir);
    app.useStaticAssets(uploadPath, {
      prefix: '/uploads/',
    });
  }

  // 보안 헤더 (정적 파일 서빙 이후에 설정)
  // 정적 파일 경로는 CORP 헤더를 제거하도록 미들웨어 추가
  app.use((req, res, next) => {
    if (req.path.startsWith('/uploads/')) {
      // 정적 파일은 CORP 헤더를 제거하고 CORS 허용
      res.removeHeader('Cross-Origin-Resource-Policy');
      res.setHeader('Access-Control-Allow-Origin', '*');
    }
    next();
  });

  app.use(
    helmet({
      crossOriginResourcePolicy: false, // 정적 파일은 위에서 처리하므로 비활성화
      crossOriginEmbedderPolicy: false,
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          imgSrc: [
            "'self'",
            'data:',
            'http://localhost:4000',
            'https:',
            'http:',
          ],
          scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
        },
      },
    }),
  );

  // 압축
  app.use(compression());

  // Cookie Parser
  app.use(cookieParser());

  // Body Parser 설정 (페이로드 크기 제한 증가)
  // 엑셀 업로드 시 많은 데이터가 전송되므로 제한을 늘림 (50MB)
  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ limit: '50mb', extended: true }));

  // 전역 파이프 설정 (Validation Pipe, DTO Validation, 데이터 변환 등)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true, // DTO 타입캐스팅 작동하도록 설정
      transformOptions: {
        enableImplicitConversion: true, // 암묵적 형변환
      },
    }),
  );

  // 전역 인터셉터 등록
  // Reflector를 주입해야 하므로 new로 생성해서 넣어줍니다.
  app.useGlobalInterceptors(new TransformInterceptor(new Reflector()));

  // Swagger 설정
  const config = new DocumentBuilder()
    .setTitle('GoldJ API Docs')
    .setDescription('골드제이의원 백엔드 API 명세서')
    .setVersion('1.0')
    .addBearerAuth() // JWT 인증을 위한 Bearer Auth 설정
    .build();

  const document = SwaggerModule.createDocument(app, config);
  // Swagger UI 경로 설정 (http://localhost:4000/api/docs)
  SwaggerModule.setup('api/docs', app, document);

  const port = configService.get('PORT') || 4000;
  await app.listen(port, '0.0.0.0');

  // const hashedPassword = await bcrypt.hash('ultimatesuccess!@!', 10);
  // console.log(hashedPassword);
  // $2b$10$9P.WUVHbCKI0iRFqepBriOyF.sFhcUOalRel7YTXcixgqM3Jg0KM.
  console.log(`🚀 Application is running on: http://localhost:${port}`);
  console.log(
    `📚 Swagger documentation: http://localhost:${port}/${configService.get('SWAGGER_PATH') || 'api/docs'}`,
  );
}
bootstrap();
