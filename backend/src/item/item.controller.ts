import { Body, Controller, Post, Get, Put, Delete, Param, Res, HttpStatus, ParseIntPipe } from '@nestjs/common';
import { Response } from 'express';
import { ItemService } from './item.service';
import { AddItemDto } from './dto/add-item.dto';
import { UpdateItemsDto } from './dto/update-items.dto';
import { SortItemsDto } from './dto/sort-items.dto';

@Controller('item') // 기본 경로: /api/item (ICRM_ITEM 테이블)
export class ItemController {
  constructor(private readonly itemService: ItemService) {}

  // ICRM Item 목록 조회
  @Get() // 최종 경로: /api/item
  async getItems(@Res() res: Response) {
    try {
      const result = await this.itemService.getItems();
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

  // ICRM Item 추가
  @Post() // 최종 경로: /api/item
  async addItem(@Body() dto: AddItemDto, @Res() res: Response) {
    try {
      const result = await this.itemService.addItem(dto);
      return res.status(HttpStatus.OK).json(result);
    } catch (error) {
      console.error(error);
      return res.status(HttpStatus.BAD_REQUEST).json({
        success: false,
        message: error.message || '항목 추가 중 오류가 발생했습니다.',
      });
    }
  }

  // ICRM Item 일괄 업데이트
  @Put() // 최종 경로: /api/item
  async updateItems(@Body() dto: UpdateItemsDto, @Res() res: Response) {
    try {
      const result = await this.itemService.updateItems(dto);
      return res.status(HttpStatus.OK).json(result);
    } catch (error) {
      console.error(error);
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message || '저장 중 오류가 발생했습니다.',
      });
    }
  }

  // ICRM Item 삭제
  @Delete(':seq') // 최종 경로: /api/item/:seq
  async deleteItem(@Param('seq', ParseIntPipe) seq: number, @Res() res: Response) {
    try {
      const result = await this.itemService.deleteItem(seq);
      return res.status(HttpStatus.OK).json(result);
    } catch (error) {
      console.error(error);
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message || '항목 삭제 중 오류가 발생했습니다.',
      });
    }
  }

  // ICRM Item 순서 변경
  @Post('sort') // 최종 경로: /api/item/sort
  async updateSort(@Body() dto: SortItemsDto, @Res() res: Response) {
    try {
      const result = await this.itemService.updateSort(dto);
      return res.status(HttpStatus.OK).json(result);
    } catch (error) {
      console.error(error);
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message || '순서 저장 실패',
      });
    }
  }
}

