import { BadRequestException, Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateVisitDto } from './dto/create-visit.dto';
import { CreateViewDto } from './dto/create-view.dto';
import { UpdateStayTimeDto } from './dto/update-stay-time.dto';
import { GetAnalyticsDto } from './dto/get-analytics.dto';
import { AnalyticsType } from './analytics.types';

@Injectable()
export class AnalyticsService {
  constructor(private readonly prisma: PrismaService) {}

  async createVisit(data: CreateVisitDto, ip: string) {
    const now = new Date();

    // 한국 시간 (UTC+9)
    const kstOffset = 9 * 60 * 60 * 1000; // 9시간을 밀리초로
    const kstNow = new Date(now.getTime() + kstOffset);

    // 날짜만 (시간은 00:00:00)
    const dateOnly = new Date(
      kstNow.getFullYear(),
      kstNow.getMonth(),
      kstNow.getDate(),
    );

    return this.prisma.visit.create({
      data: {
        ...data,
        ip: data.ip || ip,
        date: dateOnly, // 날짜만 (2025-12-15 00:00:00)
        time: kstNow, // 한국 시간 (2025-12-15 10:43:53)
        timestamp: now, // UTC 시간
      },
    });
  }

  async createView(data: CreateViewDto, ip: string) {
    const now = new Date();

    // 한국 시간 (UTC+9)
    const kstOffset = 9 * 60 * 60 * 1000;
    const kstNow = new Date(now.getTime() + kstOffset);

    // 날짜만 (시간은 00:00:00)
    const dateOnly = new Date(
      kstNow.getFullYear(),
      kstNow.getMonth(),
      kstNow.getDate(),
    );

    return this.prisma.views.create({
      data: {
        ...data,
        ip: data.ip || ip,
        date: dateOnly, // 날짜만
        time: kstNow, // 한국 시간
        timestamp: now, // UTC 시간
      },
    });
  }

  async updateStayTime(data: UpdateStayTimeDto) {
    // uniqueId로 가장 최근 view 레코드를 찾아서 stayTime 업데이트
    const latestView = await this.prisma.views.findFirst({
      where: { uniqueId: data.uniqueId },
      orderBy: { timestamp: 'desc' },
    });

    if (!latestView) {
      // view 레코드가 없으면 무시 (에러 던지지 않음)
      return { success: true, message: 'No view record found' };
    }

    await this.prisma.views.update({
      where: { seq: latestView.seq },
      data: { stayTime: data.stayTime },
    });

    return { success: true, message: 'Stay time updated' };
  }

  /**
   * 공통 애널리틱스 진입점
   */
  async getAnalytics(query: GetAnalyticsDto) {
    const { type, startDate, endDate, page = 1, limit = 8 } = query;

    // 날짜 범위 파싱 (시작/끝 날짜를 하루 전체로 확장)
    const { from, to } = this.parseDateRange(startDate, endDate);

    switch (type as AnalyticsType) {
      case 'visitor':
        return this.getVisitorList(from, to, page, limit);
      case 'browser':
        return this.getBrowserStats(from, to, page, limit);
      case 'day':
        return this.getDayStats(from, to, page, limit);
      case 'device':
        return this.getDeviceStats(from, to, page, limit);
      case 'domain':
        return this.getDomainStats(from, to, page, limit);
      case 'month':
        return this.getMonthStats(from, to, page, limit);
      case 'os':
        return this.getOsStats(from, to, page, limit);
      case 'time':
        return this.getTimeStats(from, to);
      case 'week':
        return this.getWeekStats(from, to, page, limit);
      case 'year':
        return this.getYearStats(from, to, page, limit);
      default:
        // DTO에서 이미 검증되므로 여기로 올 일은 거의 없음
        throw new BadRequestException('Invalid analytics type');
    }
  }

  /**
   * frontend-admin 대시보드 공용 진입점
   * type 에 따라 내부 전용 메서드를 호출
   *
   * - views: 페이지뷰 Top N (getPageViews)
   * - time: 체류시간 분포 (getTimeOnSite)
   *   (추후 다른 타입이 필요하면 여기에서 분기만 추가하면 됨)
   */
  async getDashboard(type: string, period?: string) {
    switch (type) {
      case 'views':
        return this.getPageViews(period);
      case 'time':
        return this.getTimeOnSite(period);
      default:
        throw new BadRequestException('Invalid dashboard type');
    }
  }

  /**
   * 대시보드 - 페이지뷰 Top N (Views 테이블 기준)
   */
  async getPageViews(period?: string) {
    const { from, to } = this.getRangeForPeriod(period);

    const where =
      from && to
        ? {
            timestamp: {
              gte: from,
              lte: to,
            },
          }
        : undefined;

    const views = await this.prisma.views.findMany({
      where,
      select: { homepage: true },
    });

    const map = new Map<string, number>();
    for (const v of views) {
      const page = v.homepage || '/';
      map.set(page, (map.get(page) || 0) + 1);
    }

    const items = Array.from(map.entries()).map(([page, count]) => ({
      page,
      views: count,
    }));

    items.sort((a, b) => b.views - a.views);

    // 상위 8개만 반환
    const topItems = items.slice(0, 8);

    return {
      items: topItems,
      total: items.length,
      page: 1,
    };
  }

  /**
   * 대시보드 - 체류시간 분포 (Views.stayTime 기준, 문자열 카테고리)
   */
  async getTimeOnSite(period?: string) {
    const { from, to } = this.getRangeForPeriod(period);

    const where =
      from && to
        ? {
            timestamp: {
              gte: from,
              lte: to,
            },
          }
        : undefined;

    const views = await this.prisma.views.findMany({
      where,
      select: { stayTime: true },
    });

    const map = new Map<string, number>();
    for (const v of views) {
      const key = v.stayTime || '0';
      map.set(key, (map.get(key) || 0) + 1);
    }

    const labels = Array.from(map.keys()).sort();
    const data = labels.map((label) => map.get(label) || 0);
    const total_sessions = data.reduce((s, v) => s + v, 0);

    return {
      labels,
      data,
      total_sessions,
    };
  }

  private parseDateRange(startDate?: string, endDate?: string) {
    if (!startDate || !endDate) {
      return {
        from: undefined as Date | undefined,
        to: undefined as Date | undefined,
      };
    }

    const from = new Date(startDate);
    const to = new Date(endDate);
    // to 날짜를 하루 끝으로 맞추기
    to.setHours(23, 59, 59, 999);

    return { from, to };
  }

  /**
   * 공통: Date(from/to) 기준 visit.date where 절 생성
   */
  private buildDateWhere(from?: Date, to?: Date) {
    const where =
      from && to
        ? {
            timestamp: {
              gte: from,
              lte: to,
            },
          }
        : undefined;
    return where;
  }

  /**
   * 공통: count 필드가 있는 rows에 대해 페이지네이션 + percentage 계산
   */
  private paginateWithPercent<T extends { count: number }>(
    rows: T[],
    page: number,
    limit: number,
  ) {
    const total = rows.length;
    const sumCount = rows.reduce((s, r) => s + r.count, 0) || 1;

    const start = (page - 1) * limit;
    const paged = rows.slice(start, start + limit);

    const items = paged.map((row) => ({
      ...row,
      percentage: (row.count / sumCount) * 100,
    }));

    return { items, total, page };
  }

  private getRangeForPeriod(period?: string) {
    if (!period)
      return {
        from: undefined as Date | undefined,
        to: undefined as Date | undefined,
      };

    const to = new Date();
    const from = new Date(to);

    if (period === 'today') {
      from.setHours(0, 0, 0, 0);
      to.setHours(23, 59, 59, 999);
      return { from, to };
    }

    if (period === 'week') {
      from.setDate(to.getDate() - 6);
      from.setHours(0, 0, 0, 0);
      to.setHours(23, 59, 59, 999);
      return { from, to };
    }

    if (period === 'month') {
      from.setMonth(to.getMonth() - 1);
      from.setHours(0, 0, 0, 0);
      to.setHours(23, 59, 59, 999);
      return { from, to };
    }

    // 그 외(전체 등)는 필터 없이 전체
    return {
      from: undefined as Date | undefined,
      to: undefined as Date | undefined,
    };
  }

  // 1. Visitor (전체 방문자 로그)
  private async getVisitorList(
    from: Date | undefined,
    to: Date | undefined,
    page: number,
    limit: number,
  ) {
    const where = this.buildDateWhere(from, to);

    const skip = (page - 1) * limit;

    const [itemsRaw, total] = await this.prisma.$transaction([
      this.prisma.visit.findMany({
        where,
        skip,
        take: limit,
        orderBy: { seq: 'desc' },
        select: {
          seq: true,
          ip: true,
          referrer: true,
          homepage: true,
          device: true,
          browser: true,
          os: true,
          timestamp: true,
        },
      }),
      this.prisma.visit.count({ where }),
    ]);

    const items = itemsRaw.map((v) => ({
      id: v.seq,
      ip: v.ip,
      referer: v.referrer,
      homepage: v.homepage,
      agent: v.device,
      browser: v.browser,
      os: v.os,
      timestamp: v.timestamp,
    }));

    return {
      items,
      total,
      page,
    };
  }

  // 2. Browser 통계
  private async getBrowserStats(
    from: Date | undefined,
    to: Date | undefined,
    page: number,
    limit: number,
  ) {
    const where = this.buildDateWhere(from, to);

    // 전체 방문 기록에서 브라우저별 집계를 메모리에서 수행
    const visits = await this.prisma.visit.findMany({
      where,
      select: { browser: true },
    });

    const map = new Map<string, number>();
    for (const v of visits) {
      const key = v.browser || '-';
      map.set(key, (map.get(key) || 0) + 1);
    }

    const all = Array.from(map.entries()).map(([browser, count]) => ({
      browser,
      count,
    }));
    all.sort((a, b) => b.count - a.count);

    const { items, total } = this.paginateWithPercent(all, page, limit);

    return {
      items,
      total,
      page,
    };
  }

  // 3. Day 통계 (일자별)
  private async getDayStats(
    from: Date | undefined,
    to: Date | undefined,
    page: number,
    limit: number,
  ) {
    const where = this.buildDateWhere(from, to);

    const visits = await this.prisma.visit.findMany({
      where,
      select: { date: true },
    });

    const map = new Map<string, number>();
    for (const v of visits) {
      if (!v.date) continue;
      const key = v.date.toISOString().slice(0, 10);
      map.set(key, (map.get(key) || 0) + 1);
    }

    const all = Array.from(map.entries()).map(([day, count]) => ({
      day,
      count,
    }));
    all.sort((a, b) => (a.day < b.day ? -1 : 1));

    const { items, total } = this.paginateWithPercent(all, page, limit);

    return {
      items,
      total,
      page,
    };
  }

  // 4. Device 통계
  private async getDeviceStats(
    from: Date | undefined,
    to: Date | undefined,
    page: number,
    limit: number,
  ) {
    const where = this.buildDateWhere(from, to);

    const visits = await this.prisma.visit.findMany({
      where,
      select: { device: true },
    });

    const map = new Map<string, number>();
    for (const v of visits) {
      const key = v.device || '-';
      map.set(key, (map.get(key) || 0) + 1);
    }

    const all = Array.from(map.entries()).map(([device, count]) => ({
      device,
      count,
    }));
    all.sort((a, b) => b.count - a.count);

    const { items, total } = this.paginateWithPercent(all, page, limit);

    return {
      items,
      total,
      page,
    };
  }

  // 5. Domain 통계
  private async getDomainStats(
    from: Date | undefined,
    to: Date | undefined,
    page: number,
    limit: number,
  ) {
    const where = this.buildDateWhere(from, to);

    // referrer에서 도메인 추출 (대략적인 파싱)
    const visits = await this.prisma.visit.findMany({
      where,
      select: { referrer: true },
    });

    const domainMap = new Map<string, number>();
    for (const v of visits) {
      const ref = v.referrer || '';
      if (!ref) {
        // referrer가 없으면 Direct로 집계
        domainMap.set('Direct', (domainMap.get('Direct') || 0) + 1);
        continue;
      }
      try {
        const url = new URL(ref.startsWith('http') ? ref : `http://${ref}`);
        const host = url.host || '-';
        domainMap.set(host, (domainMap.get(host) || 0) + 1);
      } catch {
        domainMap.set(ref, (domainMap.get(ref) || 0) + 1);
      }
    }

    const all = Array.from(domainMap.entries()).map(([domain, count]) => ({
      domain,
      count,
    }));
    all.sort((a, b) => b.count - a.count);

    const { items, total } = this.paginateWithPercent(all, page, limit);

    return {
      items,
      total,
      page,
    };
  }

  // 6. Month 통계
  private async getMonthStats(
    from: Date | undefined,
    to: Date | undefined,
    page: number,
    limit: number,
  ) {
    const where = this.buildDateWhere(from, to);

    const visits = await this.prisma.visit.findMany({
      where,
      select: { date: true },
    });

    const map = new Map<string, number>();
    for (const v of visits) {
      if (!v.date) continue;
      const d = v.date;
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      map.set(key, (map.get(key) || 0) + 1);
    }

    const all = Array.from(map.entries()).map(([month, count]) => ({
      month,
      count,
    }));
    all.sort((a, b) => (a.month < b.month ? -1 : 1));

    const { items, total } = this.paginateWithPercent(all, page, limit);

    return {
      items,
      total,
      page,
    };
  }

  // 7. OS 통계
  private async getOsStats(
    from: Date | undefined,
    to: Date | undefined,
    page: number,
    limit: number,
  ) {
    const where = this.buildDateWhere(from, to);

    const visits = await this.prisma.visit.findMany({
      where,
      select: { os: true },
    });

    const map = new Map<string, number>();
    for (const v of visits) {
      const key = v.os || '-';
      map.set(key, (map.get(key) || 0) + 1);
    }

    const all = Array.from(map.entries()).map(([os, count]) => ({
      os,
      count,
    }));
    all.sort((a, b) => b.count - a.count);

    const { items, total } = this.paginateWithPercent(all, page, limit);

    return {
      items,
      total,
      page,
    };
  }

  // 8. Time(시간대) 통계
  private async getTimeStats(from: Date | undefined, to: Date | undefined) {
    const where: any = {};
    if (from && to) {
      where.timestamp = {
        gte: from,
        lte: to,
      };
    }

    const visits = await this.prisma.visit.findMany({
      where,
      select: { timestamp: true },
    });

    const buckets = Array(24).fill(0) as number[];
    for (const v of visits) {
      const ts = v.timestamp;
      if (!ts) continue;
      const h = ts.getHours();
      buckets[h]++;
    }

    const items = buckets.map((count, hour) => ({
      time: hour.toString().padStart(2, '0'),
      count,
    }));

    return {
      items,
      total: items.length,
      page: 1,
    };
  }

  // 9. Week(요일) 통계
  private async getWeekStats(
    from: Date | undefined,
    to: Date | undefined,
    page: number,
    limit: number,
  ) {
    const where = this.buildDateWhere(from, to);

    const visits = await this.prisma.visit.findMany({
      where,
      select: { date: true },
    });

    const map = new Map<number, number>(); // 0(일)~6(토)
    for (const v of visits) {
      if (!v.date) continue;
      const dow = v.date.getDay(); // 0~6
      map.set(dow, (map.get(dow) || 0) + 1);
    }

    const all = Array.from(map.entries()).map(([week, count]) => ({
      week,
      count,
    }));
    all.sort((a, b) => a.week - b.week);

    const { items, total } = this.paginateWithPercent(all, page, limit);

    return {
      items,
      total,
      page,
    };
  }

  // 10. Year(연도) 통계
  private async getYearStats(
    from: Date | undefined,
    to: Date | undefined,
    page: number,
    limit: number,
  ) {
    const where = this.buildDateWhere(from, to);

    const visits = await this.prisma.visit.findMany({
      where,
      select: { date: true },
    });

    const map = new Map<number, number>();
    for (const v of visits) {
      if (!v.date) continue;
      const year = v.date.getFullYear();
      map.set(year, (map.get(year) || 0) + 1);
    }

    const all = Array.from(map.entries()).map(([year, count]) => ({
      year,
      count,
    }));
    all.sort((a, b) => b.year - a.year);

    const { items, total } = this.paginateWithPercent(all, page, limit);

    return {
      items,
      total,
      page,
    };
  }
}
