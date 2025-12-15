import { Controller, Get, Body, Put } from '@nestjs/common';
import { SettingService } from './setting.service';
import { BaseApiResponse } from 'src/common/interfaces/api-response.interface';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { Setting } from '@prisma/client';
import { ApiOperation } from '@nestjs/swagger';

@Controller('setting')
export class SettingController {
  constructor(private readonly settingService: SettingService) {}

  @Get()
  @ApiOperation({ summary: '기본 환경 설정 조회' })
  async getSetting(): Promise<Setting> {
    return await this.settingService.getSetting();
  }

  @Put()
  @ResponseMessage('기본 환경 설정이 저장되었습니다.')
  async upsertSetting(@Body() body: Partial<Setting>): Promise<Setting> {
    return await this.settingService.upsertSetting(body);
  }
}
