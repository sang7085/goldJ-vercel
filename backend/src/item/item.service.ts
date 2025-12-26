import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AddItemDto } from './dto/add-item.dto';
import { UpdateItemsDto } from './dto/update-items.dto';
import { SortItemsDto } from './dto/sort-items.dto';

@Injectable()
export class ItemService {
  constructor(private readonly prisma: PrismaService) {}

  // ICRM Item 목록 조회 (type별로 그룹화)
  async getItems() {
    // type별로 그룹화하여 조회
    const items = await this.prisma.iCRMItem.findMany({
      orderBy: { sort: 'asc' },
    });

    // type별로 그룹화
    const options: Record<string, any[]> = {};
    items.forEach((item) => {
      if (!item.type) return;
      if (!options[item.type]) {
        options[item.type] = [];
      }
      options[item.type].push({
        seq: item.seq,
        type: item.type,
        value: item.value,
        status: item.status ?? 1,
        sort: item.sort ?? 0,
        order: item.sort ?? 0, // 레거시 호환성
      });
    });

    // type 목록 조회
    const types = await this.prisma.iCRMItem.findMany({
      select: { type: true },
      distinct: ['type'],
      orderBy: { sort: 'asc' },
    });

    return {
      types: types.map((t) => t.type).filter(Boolean),
      options,
    };
  }

  // ICRM Item 추가
  async addItem(dto: AddItemDto) {
    const { type, value, sort } = dto;

    // 중복 체크 (같은 type 내에서 value 중복 체크)
    const existing = await this.prisma.iCRMItem.findFirst({
      where: {
        type,
        value,
      },
    });

    if (existing) {
      throw new BadRequestException('이미 존재하는 항목입니다.');
    }

    // 같은 type 내에서 sort 중복 체크
    const existingSort = await this.prisma.iCRMItem.findFirst({
      where: {
        type,
        sort,
      },
    });

    if (existingSort) {
      throw new BadRequestException('이미 사용 중인 순서입니다.');
    }

    const item = await this.prisma.iCRMItem.create({
      data: {
        type,
        value,
        sort,
        status: 1, // 기본값 활성화
      },
    });

    return {
      success: true,
      message: '항목이 성공적으로 추가되었습니다.',
      seq: item.seq,
      data: {
        type: item.type,
        value: item.value,
        sort: item.sort,
        status: item.status,
        seq: item.seq,
      },
    };
  }

  // ICRM Item 일괄 업데이트
  async updateItems(dto: UpdateItemsDto) {
    const { category, data } = dto;

    // 트랜잭션으로 일괄 업데이트
    const results = await this.prisma.$transaction(
      data.map((item) =>
        this.prisma.iCRMItem.update({
          where: { seq: item.seq },
          data: {
            ...(item.status !== undefined && { status: item.status }),
            ...(item.value !== undefined && { value: item.value }),
            ...(item.sort !== undefined && { sort: item.sort }),
          },
        }),
      ),
    );

    return {
      success: true,
      message: `총 ${results.length}개 항목이 성공적으로 저장되었습니다.`,
      data: {
        successCount: results.length,
        errorCount: 0,
      },
    };
  }

  // ICRM Item 삭제
  async deleteItem(seq: number) {
    const item = await this.prisma.iCRMItem.findUnique({
      where: { seq },
    });

    if (!item) {
      throw new NotFoundException('항목을 찾을 수 없습니다.');
    }

    await this.prisma.iCRMItem.delete({
      where: { seq },
    });

    return {
      success: true,
      message: '삭제 성공.',
      affected_rows: 1,
    };
  }

  // ICRM Item 순서 변경 (드래그 앤 드롭)
  async updateSort(dto: SortItemsDto) {
    const { type, items } = dto;

    // 트랜잭션으로 일괄 업데이트
    const results = await this.prisma.$transaction(
      items.map((item) =>
        this.prisma.iCRMItem.update({
          where: { seq: item.seq },
          data: { sort: item.sort },
        }),
      ),
    );

    return {
      success: true,
      message: '순서가 변경되었습니다',
      data: {
        successCount: results.length,
      },
    };
  }
}

