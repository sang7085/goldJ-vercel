import { Controller, Get, Put, Body, Query, Post } from '@nestjs/common';
import { ScheduleService } from './schedule.service';
import { UpdateDefaultScheduleDto } from './dto/update-default-schedule.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { CreateScheduleDto } from './dto/create-schedule.dto';

@ApiTags('Schedule')
@Controller('schedule')
export class ScheduleController {
  constructor(private readonly scheduleService: ScheduleService) {}

  @Get('default')
  @ApiOperation({ summary: '기본 예약 설정 조회' })
  async getDefaultSchedule() {
    return this.scheduleService.getDefaultSchedule();
  }

  @Put('default')
  @ApiOperation({ summary: '기본 예약 설정 저장' })
  @ResponseMessage('예약 환경 설정이 성공적으로 저장되었습니다.')
  async updateDefaultSchedule(@Body() dto: UpdateDefaultScheduleDto) {
    return this.scheduleService.updateDefaultSchedule(dto);
  }

  @Get()
  @ApiOperation({ summary: '예약 스케줄 조회' })
  async getSchedule(@Query('date') date: string) {
    return this.scheduleService.getSchedule(date);
  }

  @Post()
  @ApiOperation({ summary: '예약 스케줄 설정' })
  @ResponseMessage('예약 스케줄이 성공적으로 저장되었습니다.')
  async updateSchedule(@Body() dto: CreateScheduleDto) {
    return this.scheduleService.updateSchedule(dto);
  }

  @Get('calendar-meta')
  @ApiOperation({ summary: 'frontend-user request. 예약 캘린더 메타 정보' })
  async getCalendarMeta(@Query('from') from: string, @Query('to') to: string) {
    return this.scheduleService.getCalendarMeta(from, to);
  }

  @Get('available-times')
  @ApiOperation({ summary: 'frontend-user request. 예약 가능일 조회' })
  async getAvailableTimes(@Query('date') date: string) {
    const slots = await this.scheduleService.getAvailableTimes(date);
    return slots;
  }
}
