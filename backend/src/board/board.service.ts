import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBoardDto } from './dto/create-board.dto';
import { UpdateBoardDto } from './dto/update-board.dto';
import { Board } from '@prisma/client';
import { StorageService } from '../common/storage/storage.service';
import { FilterBoardDto } from './dto/filter-board.dto';
import { PaginatedResponse } from '../common/dto/frontend-user-response.dto';
import { DetailBoardDto } from './dto/detail-board.dto';

@Injectable()
export class BoardService {
  constructor(
    private prisma: PrismaService,
    private storageService: StorageService,
  ) {}

  async create(
    createBoardDto: CreateBoardDto,
    files: {
      thumbnail?: Express.Multer.File[];
      attachments?: Express.Multer.File[];
    },
  ): Promise<Board> {
    let thumbnailUrl: string | undefined;
    const uploadedFiles: string[] = []; // 롤백을 위해 업로드된 파일 경로 추적

    try {
      if (files.thumbnail && files.thumbnail[0]) {
        thumbnailUrl = await this.storageService.uploadFile(
          files.thumbnail[0],
          'thumbnail',
        );
        uploadedFiles.push(thumbnailUrl);
      }

      let attachmentsUrls: string[] = [];
      if (files.attachments && files.attachments.length > 0) {
        // 순차 처리 혹은 Promise.all 사용. 에러 발생 시 catch로 이동
        attachmentsUrls = await Promise.all(
          files.attachments.map(async (file) => {
            const url = await this.storageService.uploadFile(
              file,
              'attachments',
            );
            uploadedFiles.push(url);
            return url;
          }),
        );
      }

      return await this.prisma.board.create({
        data: {
          ...createBoardDto,
          thumbnail: thumbnailUrl,
          attachments: attachmentsUrls,
          isActive: createBoardDto.isActive,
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
      throw new InternalServerErrorException('게시물 생성 실패');
    }
  }

  /**
   * 메인 페이지용 게시물 조회 (code별로 다른 조건 적용)
   * @param code 게시판 코드 
   * @param limit 조회할 개수 (기본값: 10)
   */
  async findMainBoards(code: string, limit: number = 10): Promise<Board[]> {
    const where: any = {
      code: code,
      isActive: 1,
      deletedAt: null,
    };

    // code별로 다른 메인 페이지 노출 조건 적용
    switch (code) {
      case 'PROMO':
        // PROMO: etc1 === '1'인 것만 메인 페이지 노출
        where.etc1 = '1';
        break;
      // 다른 code의 경우 여기에 추가
      // case 'NEWS':
      //   where.etc2 = '1'; // 예시: NEWS는 etc2 === '1'인 것만
      //   break;
      default:
        // 기본값: code만으로 필터링 (모든 활성 게시물)
        break;
    }

    return this.prisma.board.findMany({
      where,
      orderBy: [
        // etc10(설정 작성일)이 있으면 우선 정렬, 없으면 createdAt(실제 생성일)로 정렬
        { etc10: { sort: 'desc', nulls: 'last' } },
        { createdAt: 'desc' },
      ],
      take: limit,
    });
  }

  async findAll(
    filterBoardDto: FilterBoardDto,
    isAdmin: boolean,
  ): Promise<PaginatedResponse<any>> {
    const { code, state, search, page, itemsPerPage, pagingLimit, category } =
      filterBoardDto;

    // 기본 필터링
    const where: any = {
      code: { not: null },
      deletedAt: null,
    };

    // frontend-user 요청 시
    if (!isAdmin) {
      where.isActive = 1;
    }

    // 게시판 종류 필터링
    if (code) where.code = code;

    // 검색
    if (search) {
      where.OR = [
        // insensitive : 대소문자 구분 없이 검색 (postgreSQL 전용)
        { title: { contains: search, mode: 'insensitive' } },
        { content: { contains: search, mode: 'insensitive' } },
      ];
    }

    // 카테고리 필터링
    if (category && category !== 'all') {
      where.cate = category;
    }

    // // 이벤트 게시판 전용 - 진행 상태 필터링
    // if (code === BoardType.EVENT && state && state !== 'all') {
    //   /*
    //     gte (Greater Than or Equal): 크거나 같다 (미래)
    //     lte (Less Than or Equal): 작거나 같다 (과거)
    //   */
    //   const now = new Date().toISOString();
    //   if (state === 'ongoing') {
    //     // 진행중
    //     where.AND = [{ etc1: { lte: now } }, { etc2: { gte: now } }];
    //   } else if (state === 'completed') {
    //     // 마감
    //     where.etc2 = { lt: now };
    //   }
    // }

    // 페이지네이션 변수 정리 (리턴값에 쓰기 위해 변수로 뺌)
    const currentPage = page ?? 1;
    const currentItemsPerPage = itemsPerPage ?? 10;
    const currentPagingLimit = pagingLimit ?? 10; // 프론트 요청값 혹은 기본값

    const skip = (currentPage - 1) * currentItemsPerPage;

    // 리스트와 전체 개수를 병렬로 조회 (성능 최적화)
    const [list, total] = await Promise.all([
      this.prisma.board.findMany({
        where,
        take: currentItemsPerPage,
        skip,
        orderBy: { seq: 'desc' },
      }),
      this.prisma.board.count({ where }),
    ]);

    // frontend-user 요청 시 데이터 매핑해주기 (Mapping)
    const mappedItems = list.map((item) => {
      const baseItem = { ...item };

      // [CASE A] 이벤트 게시판인 경우 -> 날짜(상태) 계산 및 상태값 주입
      // if (item.code === BoardType.EVENT) {
      //   const now = new Date();
      //   const startDate = item.etc1 ? new Date(item.etc1) : null;
      //   const endDate = item.etc2 ? new Date(item.etc2) : null;

      //   let calculatedState = 'ongoing';
      //   // 종료일이 있고 현재보다 과거라면 '마감'
      //   if (endDate && endDate < now) {
      //     calculatedState = 'completed';
      //   }
      //   // 시작일 체크가 필요하다면 여기에 추가

      //   return {
      //     ...baseItem,
      //     startDate: item.etc1, // 프론트 요청대로 매핑
      //     endDate: item.etc2,
      //     state: calculatedState,
      //   };
      // }
      // // [CASE B] 유튜브 게시판
      // else if (item.code === BoardType.YOUTUBE) {
      //   return {
      //     ...baseItem,
      //     category: item.cate, // 카테고리
      //     url: item.etc1, // 유튜브 링크 식별값
      //     tags: item.etc2.split('#').filter(Boolean), // #태그 문자열값
      //   };
      // }
      // // [CASE C] 소식/언론 게시판
      // else if (item.code === BoardType.NEWS) {
      //   return {
      //     ...baseItem,
      //     category: item.cate, // 카테고리
      //     media: item.etc1, // 미디어 타입
      //     date: item.createdAt,
      //     url: item.etc2, // 언론 카테고리 외부 링크
      //   };
      // }
      // // [CASE D] 리뷰 게시판
      // else if (item.code === BoardType.REVIEW) {
      //   return {
      //     ...baseItem,
      //     category: item.cate, // 카테고리
      //     reviewerName: item.etc1, // 이름
      //     reviewerAge: item.etc2, // 나이
      //     date: item.createdAt,
      //   };
      // }

      // [CASE @] 그 외 게시판 (NOTICE 등) -> 원본 그대로 반환하거나 다른 매핑 적용
      return baseItem;
    });

    return {
      items: mappedItems,
      pagination: {
        page: currentPage,
        total: total,
        itemsPerPage: currentItemsPerPage,
        pagingLimit: currentPagingLimit,
      },
    };
  }

  async findOne(seq: number, isAdmin: boolean): Promise<DetailBoardDto> {
    const board = await this.prisma.board.findUnique({
      where: { seq: seq, deletedAt: null },
    });

    if (!board) throw new NotFoundException('게시물을 찾을 수 없습니다.');
    if (!isAdmin && board.isActive !== 1) {
      // throw new NotFoundException('삭제되거나 비공개된 게시물입니다.');
      throw new NotFoundException('게시물을 찾을 수 없습니다.');
    }

    const whereNeighbor: any = { code: board.code };
    if (!isAdmin) {
      whereNeighbor.isActive = 1;
    }

    const [prevBoard, nextBoard] = await Promise.all([
      this.prisma.board.findFirst({
        where: { ...whereNeighbor, seq: { lt: seq } },
        orderBy: { seq: 'desc' },
        select: { seq: true, title: true },
      }),
      this.prisma.board.findFirst({
        where: { ...whereNeighbor, seq: { gt: seq } },
        orderBy: { seq: 'asc' },
        select: { seq: true, title: true },
      }),
    ]);

    const baseResponse: DetailBoardDto = {
      seq: board.seq,
      title: board.title,
      content: board.content,
      code: board.code,
      cate: board.cate,
      date: board.etc10 ? new Date(board.etc10) : board.createdAt,
      category: board.cate,
      thumbnail: board.thumbnail,
      attachments: board.attachments as string[],
      etc1: board.etc1,
      etc2: board.etc2,
      etc3: board.etc3,
      etc4: board.etc4,
      etc5: board.etc5,
      etc6: board.etc6,
      etc7: board.etc7,
      etc8: board.etc8,
      etc9: board.etc9,
      etc10: board.etc10,
      isActive: board.isActive,
      writer: board.writer,
      prevBoard: prevBoard
        ? { seq: prevBoard.seq, title: prevBoard.title }
        : null,
      nextBoard: nextBoard
        ? { seq: nextBoard.seq, title: nextBoard.title }
        : null,
    };

    // [CASE A] 이벤트 게시판인 경우
    // if (!isAdmin && board.code === BoardType.EVENT) {
    //   const now = new Date();
    //   const startDate = board.etc1 ? new Date(board.etc1) : null;
    //   const endDate = board.etc2 ? new Date(board.etc2) : null;

    //   let calculatedState = 'ongoing';
    //   if (endDate && endDate < now) {
    //     calculatedState = 'completed';
    //   }

    //   // 기본 객체에 이벤트 전용 필드 병합
    //   return {
    //     ...baseResponse,
    //     startDate: startDate || board.createdAt,
    //     endDate: endDate || board.createdAt,
    //     state: calculatedState,
    //   };
    // }

    return baseResponse;
  }

  async update(
    seq: number,
    updateBoardDto: UpdateBoardDto,
    files?: {
      thumbnail?: Express.Multer.File[];
      attachments?: Express.Multer.File[];
    },
  ): Promise<Board> {
    const board = await this.prisma.board.findUnique({
      where: { seq },
    });

    if (!board) {
      throw new NotFoundException('게시물을 찾을 수 없습니다.');
    }

    const uploadedFiles: string[] = [];

    try {
      let thumbnailUrl = board.thumbnail;
      let attachmentsUrls: string[] = (board.attachments as string[]) || [];

      // 새 썸네일 업로드
      if (files?.thumbnail && files.thumbnail.length > 0) {
        // 기존 썸네일 삭제
        if (board.thumbnail) {
          await this.storageService
            .deleteFile(board.thumbnail)
            .catch((err) => console.error('기존 썸네일 삭제 실패:', err));
        }
        thumbnailUrl = await this.storageService.uploadFile(
          files.thumbnail[0],
          'thumbnail',
        );
        uploadedFiles.push(thumbnailUrl);
      }

      // 새 첨부파일 업로드
      if (files?.attachments && files.attachments.length > 0) {
        attachmentsUrls = await Promise.all(
          files.attachments.map(async (file) => {
            const url = await this.storageService.uploadFile(
              file,
              'attachments',
            );
            uploadedFiles.push(url);
            return url;
          }),
        );
      }

      const updateData: any = { ...updateBoardDto };

      if (updateBoardDto.isActive !== undefined) {
        updateData.isActive = updateBoardDto.isActive;
      }

      if (thumbnailUrl !== undefined) updateData.thumbnail = thumbnailUrl;
      if (attachmentsUrls.length > 0) updateData.attachments = attachmentsUrls;

      return await this.prisma.board.update({
        where: { seq },
        data: updateData,
      });
    } catch (error) {
      console.error('게시물 수정 오류:', error);
      // 업로드된 파일 롤백
      if (uploadedFiles.length > 0) {
        await Promise.all(
          uploadedFiles.map((url) => this.storageService.deleteFile(url)),
        );
      }
      throw new InternalServerErrorException(
        '게시물 수정 중 오류가 발생했습니다.',
      );
    }
  }

  async remove(seq: number): Promise<Board> {
    // console.log("remove", seq);
    return this.prisma.board.update({
      where: { seq },
      data: {
        deletedAt: new Date(),
        isActive: 0,
      },
    });
  }
}
