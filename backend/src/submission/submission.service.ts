import { PrismaService } from 'src/prisma/prisma.service';
import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { StorageService } from 'src/common/storage/storage.service';
import {
  getStorageType,
  isLocalStorage,
} from 'src/common/storage/storage.util';
import { ConfigService } from '@nestjs/config';
import { CreateSubmissionDto } from './dto/create-submission.dto';
import { Submission } from '@prisma/client';
import { FilterSubmissionDto } from './dto/filter-submission.dto';
import { PaginatedResponse } from 'src/common/dto/frontend-user-response.dto';
import { UpdateSubmissionDto } from './dto/update-submission.dto';

@Injectable()
export class SubmissionService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly storageService: StorageService,
    private readonly configService: ConfigService,
  ) {}

  async create(
    createSubmissionDto: CreateSubmissionDto,
    files: { attachments?: Express.Multer.File[] },
  ): Promise<Submission> {
    let attachmentsUrls: string[] = Array.isArray(
      createSubmissionDto.attachments,
    )
      ? [...createSubmissionDto.attachments]
      : [];
    const uploadedFiles: string[] = []; // 롤백을 위해 업로드된 파일 경로 추적

    try {
      if (files?.attachments && files.attachments.length > 0) {
        const uploaded = await Promise.all(
          files.attachments.map(async (file) => {
            const url = await this.storageService.uploadFile(
              file,
              'attachments',
            );
            uploadedFiles.push(url);
            return url;
          }),
        );
        attachmentsUrls = [...attachmentsUrls, ...uploaded];
      }

      const { reserveDate, reserveTime, ...rest } = createSubmissionDto;

      const parsedReserveDate = reserveDate ? new Date(reserveDate) : null;

      // "HH:mm" → Date (기준일 1970-01-01, 시간만 사용, @db.Time에 저장)
      const parsedReserveTime = reserveTime
        ? new Date(`1970-01-01T${reserveTime}:00`) // ex) "10:30" → "1970-01-01T10:30:00"
        : null;

      return await this.prisma.submission.create({
        data: {
          ...rest,
          reserveDate: parsedReserveDate,
          reserveTime: parsedReserveTime,
          attachments: attachmentsUrls,
        },
      });
    } catch (error) {
      console.error('error:', error);

      // DB 저장 실패 시 S3에 올라간 파일들 삭제 (고아 파일 방지)
      if (uploadedFiles.length > 0) {
        await Promise.all(
          uploadedFiles.map((url) => this.storageService.deleteFile(url)),
        );
      }
      throw new InternalServerErrorException('사용자 폼 저장 실패');
    }
  }

  /**
   * 사용자 폼(온라인 상담 등) 수정 (첨부파일 포함)
   */
  async update(
    updateSubmissionDto: UpdateSubmissionDto,
    files: { attachments?: Express.Multer.File[] },
  ): Promise<Submission> {
    const seq = Number(updateSubmissionDto.seq);
    if (!seq || Number.isNaN(seq)) {
      throw new InternalServerErrorException(
        '유효하지 않은 작성글 번호입니다.',
      );
    }

    let attachmentsUrls: string[] = Array.isArray(
      updateSubmissionDto.attachments,
    )
      ? [...updateSubmissionDto.attachments]
      : [];
    const uploadedFiles: string[] = [];

    try {
      if (files?.attachments && files.attachments.length > 0) {
        const uploaded = await Promise.all(
          files.attachments.map(async (file) => {
            const url = await this.storageService.uploadFile(
              file,
              'attachments',
            );
            uploadedFiles.push(url);
            return url;
          }),
        );
        attachmentsUrls = [...attachmentsUrls, ...uploaded];
      }

      const {
        reserveDate,
        reserveTime,
        seq: _seq,
        ...rest
      } = updateSubmissionDto;

      const parsedReserveDate = reserveDate ? new Date(reserveDate) : null;
      const parsedReserveTime = reserveTime
        ? new Date(`1970-01-01T${reserveTime}:00`)
        : null;

      return await this.prisma.submission.update({
        where: { seq },
        data: {
          ...rest,
          reserveDate: parsedReserveDate,
          reserveTime: parsedReserveTime,
          attachments: attachmentsUrls,
        },
      });
    } catch (error) {
      console.error('error:', error);

      if (uploadedFiles.length > 0) {
        await Promise.all(
          uploadedFiles.map((url) => this.storageService.deleteFile(url)),
        );
      }
      throw new InternalServerErrorException('사용자 폼 수정 실패');
    }
  }

  /**
   * frontend-admin 메모, 상태 수정
   */
  async updateMemo(
    seq: number,
    memo: string,
    status: string,
  ): Promise<Submission> {
    return await this.prisma.submission.update({
      where: { seq: seq },
      data: { memo, status },
    });
  }

  async findAll(
    filterSubmissionDto: FilterSubmissionDto,
  ): Promise<PaginatedResponse<Submission>> {
    const { code, search, title, page, itemsPerPage, pagingLimit } =
      filterSubmissionDto;

    const where: any = {
      code,
      deletedAt: null,
    };

    // title로 정확한 일치 필터링
    if (title) {
      where.title = title;
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { hp: { contains: search, mode: 'insensitive' } },
        { content: { contains: search, mode: 'insensitive' } },
      ];
    }

    const currentPage = page ?? 1;
    const currentItemsPerPage = itemsPerPage ?? 10;
    const currentPagingLimit = pagingLimit ?? 10;
    const skip = (currentPage - 1) * currentItemsPerPage;

    const [items, total] = await Promise.all([
      this.prisma.submission.findMany({
        where,
        take: currentItemsPerPage,
        skip,
        orderBy: { seq: 'desc' },
      }),
      this.prisma.submission.count({ where }),
    ]);

    return {
      items,
      pagination: {
        page: currentPage,
        total,
        itemsPerPage: currentItemsPerPage,
        pagingLimit: currentPagingLimit,
      },
    };
  }

  /**
   * 비밀번호 검증 (작성글)
   */
  async verifyPassword(
    seq: number,
    pwd: string,
  ): Promise<{ verified: boolean }> {
    const submission = await this.prisma.submission.findUnique({
      where: { seq },
    });

    if (!submission || !submission.pwd) {
      return { verified: false };
    }

    return { verified: submission.pwd === pwd };
  }

  /**
   * 온라인 상담 상세 조회
   */
  async findOne(seq: number) {
    const submission = await this.prisma.submission.findFirst({
      where: {
        seq,
        deletedAt: null,
      },
    });

    if (!submission) {
      throw new NotFoundException('작성글을 찾을 수 없습니다.');
    }

    return submission;
  }

  async countDashboard(): Promise<number> {
    return await this.prisma.submission.count({
      where: {
        OR: [{ status: null }, { status: '' }],
      },
    });
  }
}
