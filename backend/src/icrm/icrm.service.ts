import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { ExcelUploadDto } from './dto/excel-upload.dto';
import { FilterIcrmDto } from './dto/filter-icrm.dto';
import { CreateIcrmDto } from './dto/create-icrm.dto';
import { UpdateIcrmDto } from './dto/update-icrm.dto';
import { ItemService } from '../item/item.service';

@Injectable()
export class IcrmService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly itemService: ItemService,
  ) {}

  // ICRM 목록 조회 (페이지네이션, 검색, 필터링)
  async getList(dto: FilterIcrmDto) {
    const {
      page = 1,
      itemsPerPage = 10,
      search,
      searchType,
      month,
      startdate,
      enddate,
      manager1,
      manager2,
      name,
      funnel,
      proc,
      call_type,
      status2,
      inflow_dt,
      reserv_dt,
      recall_dt2,
      hp,
      reserv_result,
    } = dto;

    const where: any = {};

    // 검색어 처리
    if (search) {
      if (searchType === 'name') {
        where.name = { contains: search, mode: 'insensitive' };
      } else if (searchType === 'hp') {
        where.hp = { contains: search, mode: 'insensitive' };
      } else {
        // 전체 검색
        where.OR = [
          { name: { contains: search, mode: 'insensitive' } },
          { hp: { contains: search, mode: 'insensitive' } },
        ];
      }
    }

    // 필터 처리
    if (manager1) where.manager1 = manager1;
    if (manager2) where.manager2 = manager2;
    if (name) where.name = { contains: name, mode: 'insensitive' };
    if (funnel) where.funnel = funnel;
    if (proc) where.proc = proc;
    if (call_type) where.call_type = call_type;
    if (status2) where.status2 = status2;
    if (inflow_dt) where.inflow_dt = inflow_dt;
    if (reserv_dt) where.reserv_dt = reserv_dt;
    if (recall_dt2) where.recall_dt2 = recall_dt2;
    if (hp) where.hp = { contains: hp, mode: 'insensitive' };
    if (reserv_result) where.reserv_result = reserv_result;

    // 날짜 범위 필터
    if (startdate || enddate) {
      where.inflow_dt = {};
      if (startdate) {
        where.inflow_dt.gte = startdate;
      }
      if (enddate) {
        where.inflow_dt.lte = enddate;
      }
    }

    // 월별 필터 (YYYY-MM 형식)
    if (month) {
      where.inflow_dt = { startsWith: month };
    }

    const skip = (page - 1) * itemsPerPage;

    const [items, total] = await Promise.all([
      this.prisma.iCRM.findMany({
        where,
        take: itemsPerPage,
        skip,
        orderBy: [
          { createdAt: 'desc' },
          { seq: 'desc' },
        ],
      }),
      this.prisma.iCRM.count({ where }),
    ]);

    // 옵션 데이터 가져오기
    const itemOptions = await this.itemService.getItems();

    return {
      items,
      pagination: {
        page,
        total,
        itemsPerPage,
        totalPages: Math.ceil(total / itemsPerPage),
      },
      options: itemOptions.options,
    };
  }

  // ICRM 상세 조회
  async getItem(seq: number) {
    const item = await this.prisma.iCRM.findUnique({
      where: { seq },
    });

    if (!item) {
      throw new NotFoundException('ICRM 항목을 찾을 수 없습니다.');
    }

    return item;
  }

  // ICRM 생성
  async createItem(dto: CreateIcrmDto) {
    // 빈 문자열을 null로 변환
    const formattedData: any = { ...dto };
    Object.keys(formattedData).forEach((key) => {
      if (formattedData[key] === '') {
        formattedData[key] = null;
      }
    });

    return await this.prisma.iCRM.create({
      data: formattedData,
    });
  }

  // ICRM 수정
  async updateItem(seq: number, dto: UpdateIcrmDto) {
    const item = await this.prisma.iCRM.findUnique({
      where: { seq },
    });

    if (!item) {
      throw new NotFoundException('ICRM 항목을 찾을 수 없습니다.');
    }

    // 빈 문자열을 null로 변환
    const formattedData: any = { ...dto };
    Object.keys(formattedData).forEach((key) => {
      if (formattedData[key] === '') {
        formattedData[key] = null;
      }
    });

    return await this.prisma.iCRM.update({
      where: { seq },
      data: formattedData,
    });
  }

  // ICRM 삭제
  async deleteItem(seq: number) {
    const item = await this.prisma.iCRM.findUnique({
      where: { seq },
    });

    if (!item) {
      throw new NotFoundException('ICRM 항목을 찾을 수 없습니다.');
    }

    await this.prisma.iCRM.delete({
      where: { seq },
    });

    return { success: true, message: '삭제되었습니다.' };
  }

  // 행의 고유 키 생성 함수 (code 제외, 정규화된 값으로 비교)
  private getRowKey(row: any): string {
    // code, seq, createdAt, updatedAt 제외
    const excludeKeys = ['code', 'seq', 'createdAt', 'updatedAt'];
    const normalizedRow: any = {};

    // 모든 키를 정렬하여 일관된 순서로 비교
    const sortedKeys = Object.keys(row)
      .filter(key => !excludeKeys.includes(key))
      .sort();

    sortedKeys.forEach(key => {
      let value = row[key];
      
      // null과 undefined를 동일하게 처리 (빈 문자열로 정규화)
      if (value === null || value === undefined || value === '') {
        normalizedRow[key] = '';
      } else {
        // 문자열로 변환하여 비교 (숫자도 문자열로)
        normalizedRow[key] = String(value).trim();
      }
    });

    // 정렬된 키 순서로 JSON 문자열 생성
    return JSON.stringify(normalizedRow, sortedKeys);
  }

  // 엑셀 업로드
  async uploadExcel(dto: ExcelUploadDto) {
    const { type, data } = dto;

    // String 타입으로 변환해야 하는 필드들 (Prisma 스키마 기준)
    const stringFields = [
      'code', 'inflow_dt', 'manager1', 'manager2', 'call_type', 'route_type', 
      'funnel', 'work_dt', 'proc', 'proc_interest', 'name', 'hp', 'ad_cd', 
      'sex', 'addr', 'memo', 'memo2', 'memo3', 'status', 'status2', 'status3',
      'recall_dt', 'recall_dt2', 'recall_cnt', 'reserv_dt', 'reserv_ti', 
      'reserv_result', 'etc', 'id', 'ad_id', 'ad_name', 'adset_id', 
      'adset_name', 'campaign_id', 'campaign_name', 'form_id', 'form_name',
      'is_organic', 'platform', 'call_agree', 'adgroup_id', 'adgroup_name',
      'source', 'source_action', 'ad_type', 'ad_account', 'business_account'
    ];

    // 1. 데이터 전처리 (빈 문자열 "" -> null 변환 및 타입 맞춤)
    const formattedData = data.map((row) => {
      const newRow = { ...row };

      // DB의 컬럼들을 순회하며 빈 값 처리 및 타입 변환
      Object.keys(newRow).forEach((key) => {
        const value = newRow[key];

        // 엑셀 빈 칸("")은 null로 변경해야 DB 에러 안 남
        if (value === '') {
          newRow[key] = null;
        } else if (stringFields.includes(key) && value !== null && value !== undefined) {
          // String 타입 필드는 숫자여도 문자열로 변환
          newRow[key] = String(value);
        }
      });

      return newRow;
    });

    // 2. code별로 그룹화
    const groupedByCode: { [key: string]: any[] } = {};
    formattedData.forEach((row: any) => {
      const code = row.code || 'UNKNOWN';
      if (!groupedByCode[code]) {
        groupedByCode[code] = [];
      }
      groupedByCode[code].push(row);
    });

    // 3. 각 code 그룹 내에서 중복 제거
    const uniqueData: any[] = [];
    let duplicateCount = 0;

    Object.keys(groupedByCode).forEach((code) => {
      const group = groupedByCode[code];
      const seen = new Set<string>();

      group.forEach((row) => {
        // 정규화된 키 생성 (code 제외)
        const rowKey = this.getRowKey(row);

        if (!seen.has(rowKey)) {
          seen.add(rowKey);
          uniqueData.push(row);
        } else {
          duplicateCount++;
        }
      });
    });

    // 4. DB에 일괄 저장 (중복 제거된 데이터만)
    const result = await this.prisma.iCRM.createMany({
      data: uniqueData,
      skipDuplicates: true,
    });

    return {
      count: result.count,
      duplicateCount,
      totalCount: formattedData.length,
    };
  }
}