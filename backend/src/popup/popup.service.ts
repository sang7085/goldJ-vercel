import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { StorageService } from '../common/storage/storage.service';
import { CreatePopupDto } from './dto/create-popup.dto';
import { UpdatePopupDto } from './dto/update-popup.dto';
import { FilterPopupDto } from './dto/filter-popup.dto';
import { Popup } from '@prisma/client';
import { PaginatedResponse } from '../common/dto/frontend-user-response.dto';

@Injectable()
export class PopupService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly storageService: StorageService,
  ) {}

  async create(
    createPopupDto: CreatePopupDto,
    files: { imgPc?: Express.Multer.File[]; imgMo?: Express.Multer.File[] },
  ): Promise<Popup> {
    const uploadedFiles: string[] = [];

    try {
      let imgPcUrl: string | null = null;
      let imgMoUrl: string | null = null;

      // PC 이미지 업로드
      if (files.imgPc && files.imgPc.length > 0) {
        imgPcUrl = await this.storageService.uploadFile(files.imgPc[0], 'popup/pc');
        uploadedFiles.push(imgPcUrl);
      }

      // 모바일 이미지 업로드
      if (files.imgMo && files.imgMo.length > 0) {
        imgMoUrl = await this.storageService.uploadFile(files.imgMo[0], 'popup/mo');
        uploadedFiles.push(imgMoUrl);
      }

      const { sort, isActive, startDate, endDate, ...rest } = createPopupDto;

      return await this.prisma.popup.create({
        data: {
          ...rest,
          startDate: startDate ? new Date(startDate) : null,
          endDate: endDate ? new Date(endDate) : null,
          sort: sort ?? 0,
          isActive: isActive,
          imgPc: imgPcUrl,
          imgMo: imgMoUrl,
        },
      });
    } catch (error) {
      console.error('팝업 생성 오류:', error);
      // 업로드된 파일 롤백
      if (uploadedFiles.length > 0) {
        await Promise.all(
          uploadedFiles.map((url) => this.storageService.deleteFile(url)),
        );
      }
      throw new InternalServerErrorException(
        '팝업 생성 중 오류가 발생했습니다.',
      );
    }
  }

  async findAll(filterDto: FilterPopupDto): Promise<PaginatedResponse<Popup>> {
    const {
      page = 1,
      itemsPerPage = 10,
      search,
      isAdmin,
      isActive,
    } = filterDto;
    const skip = (page - 1) * itemsPerPage;

    const where: any = {
      deletedAt: null, // 삭제되지 않은 항목만
    };

    // 관리자가 아닌 경우 활성화된 팝업만 노출하고 날짜 체크
    if (!isAdmin) {
      const now = new Date();
      where.isActive = 1;
      where.startDate = { lte: now };
      where.endDate = { gte: now };
    } else if (isActive === 0 || isActive === 1) {
      // 관리자이면서 isActive 필터가 지정된 경우 해당 상태만 조회
      where.isActive = isActive;
    }

    // 검색 조건
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { content: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [total, items] = await Promise.all([
      this.prisma.popup.count({ where }),
      this.prisma.popup.findMany({
        where,
        skip,
        take: itemsPerPage,
        orderBy: [{ sort: 'desc' }, { createdAt: 'desc' }], // 정렬 순서 내림차순
      }),
    ]);

    return {
      items,
      pagination: {
        total,
        page,
        itemsPerPage,
        pagingLimit: 10,
      },
    };
  }

  async findOne(seq: number): Promise<Popup> {
    const popup = await this.prisma.popup.findFirst({
      where: {
        seq,
        deletedAt: null,
      },
    });

    if (!popup) {
      throw new NotFoundException(`Popup with ID ${seq} not found`);
    }

    return popup;
  }

  async update(
    seq: number,
    updatePopupDto: UpdatePopupDto,
    files: { imgPc?: Express.Multer.File[]; imgMo?: Express.Multer.File[] },
  ): Promise<Popup> {
    const popup = await this.findOne(seq);
    const uploadedFiles: string[] = [];

    try {
      let imgPcUrl = popup.imgPc;
      let imgMoUrl = popup.imgMo;

      // 새 PC 이미지 업로드
      if (files.imgPc && files.imgPc.length > 0) {
        // 기존 이미지 삭제
        if (popup.imgPc) {
          await this.storageService
            .deleteFile(popup.imgPc)
            .catch((err) => console.error('기존 PC 이미지 삭제 실패:', err));
        }
        imgPcUrl = await this.storageService.uploadFile(files.imgPc[0], 'popup/pc');
        uploadedFiles.push(imgPcUrl);
      }

      // 새 모바일 이미지 업로드
      if (files.imgMo && files.imgMo.length > 0) {
        // 기존 이미지 삭제
        if (popup.imgMo) {
          await this.storageService
            .deleteFile(popup.imgMo)
            .catch((err) =>
              console.error('기존 모바일 이미지 삭제 실패:', err),
            );
        }
        imgMoUrl = await this.storageService.uploadFile(files.imgMo[0], 'popup/mo');
        uploadedFiles.push(imgMoUrl);
      }

      const { sort, isActive, startDate, endDate, ...rest } = updatePopupDto;

      const updateData: any = { ...rest };
      if (startDate) updateData.startDate = new Date(startDate);
      if (endDate) updateData.endDate = new Date(endDate);
      if (sort !== undefined && sort !== null) updateData.sort = sort;
      if (isActive !== undefined) updateData.isActive = isActive;
      if (imgPcUrl !== undefined) updateData.imgPc = imgPcUrl;
      if (imgMoUrl !== undefined) updateData.imgMo = imgMoUrl;

      return await this.prisma.popup.update({
        where: { seq },
        data: updateData,
      });
    } catch (error) {
      console.error('팝업 수정 오류:', error);
      // 업로드된 파일 롤백
      if (uploadedFiles.length > 0) {
        await Promise.all(
          uploadedFiles.map((url) => this.storageService.deleteFile(url)),
        );
      }
      throw new InternalServerErrorException(
        '팝업 수정 중 오류가 발생했습니다.',
      );
    }
  }

  async remove(seq: number): Promise<void> {
    await this.findOne(seq); // 존재 확인
    await this.prisma.popup.update({
      where: { seq },
      data: { deletedAt: new Date() }, // 소프트 삭제
    });
  }
}
