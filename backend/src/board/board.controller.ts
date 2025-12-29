import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Patch,
  ParseIntPipe,
  UseInterceptors,
  UploadedFiles,
  Query,
  DefaultValuePipe,
  ParseBoolPipe,
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { BoardService } from './board.service';
import { CreateBoardDto } from './dto/create-board.dto';
import { UpdateBoardDto } from './dto/update-board.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Board } from '@prisma/client';
import { ResponseMessage } from '../common/decorators/response-message.decorator';
import { FilterBoardDto } from './dto/filter-board.dto';
import { PaginatedResponse } from '../common/dto/frontend-user-response.dto';
import { DetailBoardDto } from './dto/detail-board.dto';

@ApiTags('Board(User)')
@Controller('board')
export class BoardController {
  constructor(private readonly boardService: BoardService) {}

  @Post()
  @ApiOperation({ summary: '게시물 생성' })
  @ResponseMessage('게시물이 성공적으로 생성되었습니다.')
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'thumbnail', maxCount: 1 },
      { name: 'attachments', maxCount: 10 },
    ]),
  )
  async create(
    @Body() createBoardDto: CreateBoardDto,
    @UploadedFiles()
    files: {
      thumbnail?: Express.Multer.File[];
      attachments?: Express.Multer.File[];
    },
  ): Promise<Board> {
    return this.boardService.create(createBoardDto, files);
  }

  @Get('main/:code')
  @ApiOperation({ summary: '메인 페이지용 게시물 조회 (code별)' })
  @ApiResponse({ status: 200, description: '메인 페이지용 게시물 배열' })
  @ResponseMessage('메인 페이지용 게시물을 성공적으로 조회했습니다.')
  async findMainBoards(
    @Param('code') code: string,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ): Promise<Board[]> {
    return this.boardService.findMainBoards(code, limit);
  }

  @Get()
  @ApiOperation({ summary: '게시물 목록 조회' })
  @ApiResponse({ status: 200, type: PaginatedResponse<Board> })
  @ResponseMessage('게시물 목록을 성공적으로 조회했습니다.')
  async findAll(
    @Query() filterBoardDto: FilterBoardDto,
    @Query('isAdmin', new DefaultValuePipe(false), ParseBoolPipe)
    isAdmin: boolean,
  ): Promise<PaginatedResponse<Board>> {
    return this.boardService.findAll(filterBoardDto, isAdmin);
  }

  @Get(':seq')
  @ApiOperation({ summary: '게시물 상세 조회' })
  @ResponseMessage('게시물 상세를 성공적으로 조회했습니다.')
  async findOne(
    @Param('seq', ParseIntPipe) seq: number,
    @Query('isAdmin', new DefaultValuePipe(false), ParseBoolPipe)
    isAdmin: boolean,
  ): Promise<DetailBoardDto> {
    return this.boardService.findOne(seq, isAdmin);
  }

  @Patch(':seq')
  @ApiOperation({ summary: '게시물 수정' })
  @ResponseMessage('게시물이 성공적으로 수정되었습니다.')
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'thumbnail', maxCount: 1 },
      { name: 'attachments', maxCount: 10 },
    ]),
  )
  async update(
    @Param('seq', ParseIntPipe) seq: number,
    @Body() updateBoardDto: UpdateBoardDto,
    @UploadedFiles()
    files?: {
      thumbnail?: Express.Multer.File[];
      attachments?: Express.Multer.File[];
    },
  ): Promise<Board> {
    return this.boardService.update(seq, updateBoardDto, files);
  }

  @Delete(':seq')
  @ApiOperation({ summary: '게시물 삭제(논리적 삭제)' })
  @ResponseMessage('게시물이 성공적으로 삭제되었습니다.')
  async remove(@Param('seq', ParseIntPipe) seq: number): Promise<Board> {
    return this.boardService.remove(seq);
  }
}
