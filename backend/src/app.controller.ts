import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health')
  getHealth(): string {
    return 'healthy';
  }
  
  @Get('info')
  getAppInfo() {
    const now = new Date();
    
    // 한국 시간 (UTC+9)
    const kstOffset = 9 * 60; // 9시간을 분으로
    const kstTime = new Date(now.getTime() + kstOffset * 60 * 1000);
    
    return {
      data: {
        environment: process.env.ACTIVE_ENVIRONMENT || 'unknown',
        nodeEnv: process.env.NODE_ENV,
        version: process.env.npm_package_version || '1.0.0',
        timestamp: now.toISOString(), // UTC
        timestampKST: kstTime.toISOString(), // 한국 시간
        timezone: 'Asia/Seoul (UTC+9)',
      },
    };
  }
}
