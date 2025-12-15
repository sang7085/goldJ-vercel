import { Controller, Post, Body, Ip, Get, Query } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { CreateVisitDto } from './dto/create-visit.dto';
import { CreateViewDto } from './dto/create-view.dto';
import { UpdateStayTimeDto } from './dto/update-stay-time.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { GetAnalyticsDto } from './dto/get-analytics.dto';

@ApiTags('Analytics')
@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Post('visit')
  @ApiOperation({
    summary: '방문 기록 저장',
    description: '사용자 세션 시작 시 호출',
  })
  async createVisit(@Body() createVisitDto: CreateVisitDto, @Ip() ip: string) {
    return this.analyticsService.createVisit(createVisitDto, ip);
  }

  @Post('view')
  @ApiOperation({
    summary: '페이지 조회 기록 저장',
    description: '페이지 이동 시 호출',
  })
  async createView(@Body() createViewDto: CreateViewDto, @Ip() ip: string) {
    return this.analyticsService.createView(createViewDto, ip);
  }

  @Post('view/update-stay-time')
  @ApiOperation({
    summary: '체류시간 업데이트',
    description: '페이지를 떠날 때 마지막 view의 체류시간을 업데이트',
  })
  async updateStayTime(@Body() updateStayTimeDto: UpdateStayTimeDto) {
    return this.analyticsService.updateStayTime(updateStayTimeDto);
  }

  @Get()
  @ApiOperation({
    summary: '방문자 통계 조회',
    description: 'type에 따른 방문 통계 조회',
  })
  async getAnalytics(@Query() query: GetAnalyticsDto) {
    return this.analyticsService.getAnalytics(query);
  }

  @Get('dashboard')
  @ApiOperation({
    summary: '대시보드 통계 조회',
    description: 'frontend-admin 대시보드용',
  })
  async getDashboard(
    @Query('type') type: string,
    @Query('period') period?: string,
  ) {
    return this.analyticsService.getDashboard(type, period);
  }
}
