import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import {
  Body,
  Controller,
  Get,
  Ip,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  UploadedFiles,
  UseInterceptors,
  Patch,
} from '@nestjs/common';
import { SubmissionService } from './submission.service';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { CreateSubmissionDto } from './dto/create-submission.dto';
import { Submission } from '@prisma/client';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { FilterSubmissionDto } from './dto/filter-submission.dto';
import { PaginatedResponse } from 'src/common/dto/frontend-user-response.dto';
import { VerifyPasswordDto } from './dto/verify-password.dto';
import { UpdateSubmissionDto } from './dto/update-submission.dto';

@ApiTags('Submission')
@Controller('submission')
export class SubmissionController {
  constructor(private readonly submissionService: SubmissionService) {}

  @Post()
  @ApiOperation({ summary: '사용자 폼 요청' })
  @ResponseMessage(
    '성공적으로 접수되었습니다. 빠른 시일 내에 연락드리겠습니다.',
  )
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'attachments', maxCount: 10 }]),
  )
  async create(
    @Body() createSubmissionDto: CreateSubmissionDto,
    @Ip() ip: string,
    @UploadedFiles() files: { attachments?: Express.Multer.File[] },
  ): Promise<Submission> {
    // DTO Ip 필드에 실제 Ip 추출한거 주입하깅
    createSubmissionDto.ip = ip;
    return this.submissionService.create(createSubmissionDto, files);
  }

  @Put()
  @ApiOperation({ summary: '사용자 폼 요청 수정' })
  @ResponseMessage('성공적으로 수정되었습니다.')
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'attachments', maxCount: 10 }]),
  )
  async update(
    @Body() updateSubmissionDto: UpdateSubmissionDto,
    @UploadedFiles() files: { attachments?: Express.Multer.File[] },
  ): Promise<Submission> {
    return this.submissionService.update(updateSubmissionDto, files);
  }

  @Patch(':seq')
  @ApiOperation({ summary: 'frontend-admin 수정 (메모, 상태)' })
  @ResponseMessage('성공적으로 수정되었습니다.')
  async updateMemo(
    @Param('seq', ParseIntPipe) seq: number,
    @Body() body: { memo: string; status: string },
  ): Promise<Submission> {
    return this.submissionService.updateMemo(seq, body.memo, body.status);
  }

  @Get()
  @ApiOperation({ summary: '사용자 폼 요청 목록 조회' })
  @ApiResponse({ status: 200, type: PaginatedResponse<Submission> })
  async findAll(
    @Query() filterSubmissionDto: FilterSubmissionDto,
  ): Promise<PaginatedResponse<Submission>> {
    return this.submissionService.findAll(filterSubmissionDto);
  }

  @Post(':seq/verify-password')
  @ApiOperation({ summary: '사용자 폼 비밀번호 검증' })
  @ResponseMessage('비밀번호 검증이 완료되었습니다.')
  async verifyPassword(
    @Param('seq', ParseIntPipe) seq: number,
    @Body() body: VerifyPasswordDto,
  ): Promise<{ verified: boolean }> {
    return this.submissionService.verifyPassword(seq, body.pwd);
  }

  @Get('countDashboard')
  @ApiOperation({
    summary: 'frontend-admin Request',
    description: 'status null 카운팅',
  })
  async countDashboard(): Promise<number> {
    return this.submissionService.countDashboard();
  }

  @Get(':seq')
  @ApiOperation({ summary: '사용자 폼 상세 조회' })
  async findOne(@Param('seq', ParseIntPipe) seq: number): Promise<Submission> {
    return this.submissionService.findOne(seq);
  }
}
