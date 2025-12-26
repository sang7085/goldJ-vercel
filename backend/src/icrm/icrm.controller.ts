import {
  Body,
  Controller,
  Post,
  Get,
  Put,
  Patch,
  Delete,
  Param,
  Query,
  Res,
  HttpStatus,
  ParseIntPipe,
  NotFoundException,
} from '@nestjs/common';
import { Response } from 'express';
import { IcrmService } from './icrm.service';
import { ExcelUploadDto } from './dto/excel-upload.dto';
import { FilterIcrmDto } from './dto/filter-icrm.dto';
import { CreateIcrmDto } from './dto/create-icrm.dto';
import { UpdateIcrmDto } from './dto/update-icrm.dto';

@Controller('icrm') // 기본 경로: /api/icrm (ICRM 테이블)
export class IcrmController {
  constructor(private readonly icrmService: IcrmService) {}

  // ICRM 목록 조회
  @Get() // 최종 경로: /api/icrm
  async getList(@Query() dto: FilterIcrmDto, @Res() res: Response) {
    try {
      const result = await this.icrmService.getList(dto);
      return res.status(HttpStatus.OK).json({
        success: true,
        data: result,
      });
    } catch (error) {
      console.error(error);
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message || '서버 오류 발생',
      });
    }
  }

  // ICRM 상세 조회
  @Get(':seq') // 최종 경로: /api/icrm/:seq
  async getItem(
    @Param('seq', ParseIntPipe) seq: number,
    @Res() res: Response,
  ) {
    try {
      const result = await this.icrmService.getItem(seq);
      return res.status(HttpStatus.OK).json({
        success: true,
        data: result,
      });
    } catch (error) {
      console.error(error);
      const status =
        error instanceof NotFoundException
          ? HttpStatus.NOT_FOUND
          : HttpStatus.INTERNAL_SERVER_ERROR;
      return res.status(status).json({
        success: false,
        message: error.message || '서버 오류 발생',
      });
    }
  }

  // ICRM 생성
  @Post() // 최종 경로: /api/icrm
  async createItem(@Body() dto: CreateIcrmDto, @Res() res: Response) {
    try {
      const result = await this.icrmService.createItem(dto);
      return res.status(HttpStatus.OK).json({
        success: true,
        data: result,
        message: '상담내역이 추가되었습니다.',
      });
    } catch (error) {
      console.error(error);
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message || '서버 오류 발생',
      });
    }
  }

  // ICRM 수정
  @Patch(':seq') // 최종 경로: /api/icrm/:seq
  async updateItem(
    @Param('seq', ParseIntPipe) seq: number,
    @Body() dto: UpdateIcrmDto,
    @Res() res: Response,
  ) {
    try {
      const result = await this.icrmService.updateItem(seq, dto);
      return res.status(HttpStatus.OK).json({
        success: true,
        data: result,
        message: '상담내역이 수정되었습니다.',
      });
    } catch (error) {
      console.error(error);
      const status =
        error instanceof NotFoundException
          ? HttpStatus.NOT_FOUND
          : HttpStatus.INTERNAL_SERVER_ERROR;
      return res.status(status).json({
        success: false,
        message: error.message || '서버 오류 발생',
      });
    }
  }

  // ICRM 삭제
  @Delete(':seq') // 최종 경로: /api/icrm/:seq
  async deleteItem(
    @Param('seq', ParseIntPipe) seq: number,
    @Res() res: Response,
  ) {
    try {
      const result = await this.icrmService.deleteItem(seq);
      return res.status(HttpStatus.OK).json(result);
    } catch (error) {
      console.error(error);
      const status =
        error instanceof NotFoundException
          ? HttpStatus.NOT_FOUND
          : HttpStatus.INTERNAL_SERVER_ERROR;
      return res.status(status).json({
        success: false,
        message: error.message || '서버 오류 발생',
      });
    }
  }

  // 엑셀 업로드
  @Post('excel-upload') // 최종 경로: /api/icrm/excel-upload
  async uploadExcel(@Body() dto: ExcelUploadDto, @Res() res: Response) {
    try {
      const result = await this.icrmService.uploadExcel(dto);
      const message = result.duplicateCount > 0
        ? `${result.count}건 업로드 완료. 중복 행 ${result.duplicateCount}건 제외됨.`
        : `${result.count}건 업로드 완료.`;
      return res.status(HttpStatus.OK).json({
        success: true,
        count: result.count,
        duplicateCount: result.duplicateCount,
        totalCount: result.totalCount,
        message,
      });
    } catch (error) {
      console.error(error);
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message || '서버 오류 발생',
      });
    }
  }
}