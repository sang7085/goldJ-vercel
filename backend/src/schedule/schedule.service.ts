import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateDefaultScheduleDto } from './dto/update-default-schedule.dto';
import { CreateScheduleDto } from './dto/create-schedule.dto';

@Injectable()
export class ScheduleService {
  constructor(private readonly prisma: PrismaService) {}

  // 기본 예약 환경 설정 조회 (row 1 유지)
  async getDefaultSchedule() {
    const schedule = await this.prisma.settingScheduleDefault.findFirst();
    // 없으면 초기값 row 1 생성 후 반환
    if (!schedule) {
      return this.prisma.settingScheduleDefault.create({
        data: {
          isClosedSun: 1,
          isClosedMon: 0,
          isClosedTue: 0,
          isClosedWed: 1,
          isClosedThu: 0,
          isClosedFri: 0,
          isClosedSat: 0,
          openTimeSun: '',
          closeTimeSun: '',
          openTimeMon: '09:00',
          closeTimeMon: '18:00',
          openTimeTue: '09:00',
          closeTimeTue: '18:00',
          openTimeWed: '',
          closeTimeWed: '18:00',
          openTimeThu: '09:00',
          closeTimeThu: '18:00',
          openTimeFri: '09:00',
          closeTimeFri: '18:00',
          openTimeSat: '08:30',
          closeTimeSat: '16:00',
          lunchStart: '13:00',
          lunchEnd: '14:00',
          slotIntervalMinutes: 60,
        },
      });
    }
    return schedule;
  }

  // 기본 예약 환경 설정 수정 (Upsert 로직)
  async updateDefaultSchedule(dto: UpdateDefaultScheduleDto) {
    // row 1 있으면 수정, 없으면 생성
    const existing = await this.prisma.settingScheduleDefault.findFirst();

    if (existing) {
      return this.prisma.settingScheduleDefault.update({
        where: { seq: existing.seq },
        data: dto,
      });
    } else {
      return this.prisma.settingScheduleDefault.create({
        data: dto,
      });
    }
  }

  // 예약 스케줄 조회
  async getSchedule(dateString: string) {
    const targetDate = new Date(dateString);
    return this.prisma.settingSchedule.findUnique({
      where: { date: targetDate },
    });
  }

  // 예약 스케줄 설정
  async updateSchedule(dto: CreateScheduleDto) {
    const targetDate = new Date(dto.date);

    // 빈 문자열을 null로 변환
    const openTime = dto.openTime && dto.openTime.trim() !== '' ? dto.openTime : null;
    const closeTime = dto.closeTime && dto.closeTime.trim() !== '' ? dto.closeTime : null;

    return this.prisma.settingSchedule.upsert({
      where: { date: targetDate },
      update: {
        isClosed: dto.isClosed,
        openTime: openTime,
        closeTime: closeTime,
      },
      create: {
        date: targetDate,
        isClosed: dto.isClosed,
        openTime: openTime,
        closeTime: closeTime,
      },
    });
  }

  // frontend-user request - 예약 캘린더 메타 정보
  async getCalendarMeta(from: string, to: string) {
    const fromDate = new Date(from);
    const toDate = new Date(to);

    // setting schedule default -> daypicker에 dayOfWeek 처리용
    const defaultSchedule =
      await this.prisma.settingScheduleDefault.findFirst();

    const disabledWeekdays: number[] = [];
    if (defaultSchedule) {
      const dayKeys = [
        'Sun',
        'Mon',
        'Tue',
        'Wed',
        'Thu',
        'Fri',
        'Sat',
      ] as const;
      dayKeys.forEach((suffix, index) => {
        const isClosed = (defaultSchedule as any)[`isClosed${suffix}`];
        if (isClosed === 1) {
          disabledWeekdays.push(index); // Date.getDay() 와 동일한 인덱스
        }
      });
    }

    // setting schedule -> daypicker에 disabledDates 처리용
    const specialClosedSchedules = await this.prisma.settingSchedule.findMany({
      where: {
        date: {
          gte: fromDate,
          lte: toDate,
        },
        isClosed: 1,
      },
      select: {
        date: true,
      },
    });

    const disabledDates = specialClosedSchedules.map((s) =>
      this.formatDate(s.date),
    );

    // openTime, closeTime이 설정된 날짜 조회 
    const scheduledDates = await this.prisma.settingSchedule.findMany({
      where: {
        date: {
          gte: fromDate,
          lte: toDate,
        },
        isClosed: 0,
        AND: [
          { openTime: { not: null } },
          { closeTime: { not: null } },
        ],
      },
      select: {
        date: true,
      },
    });

    const scheduledDateStrings = scheduledDates.map((s) =>
      this.formatDate(s.date),
    );

    return {
      disabledWeekdays,
      disabledDates,
      scheduledDates: scheduledDateStrings,
    };
  }

  // frontend-user request - 예약 가능일 조회
  // 기본 예약 환경 설정과 특정 스케줄 설정 머지해서 백엔드에서 연산 최종적으로 사용자에게 리턴
  async getAvailableTimes(dateString: string) {
    const targetDate = new Date(dateString);
    const dayOfWeek = targetDate.getDay();
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const suffix = days[dayOfWeek]; // 요일 접미사 동적 접근

    // 날짜별 특수 설정값
    const specialSchedule = await this.prisma.settingSchedule.findUnique({
      where: { date: targetDate },
    });
    // 기본 예약 환경 설정값
    const defaultSchedule =
      await this.prisma.settingScheduleDefault.findFirst();

    let isClosed = 0;
    let openTime = '';
    let closeTime = '';
    let interval = defaultSchedule?.slotIntervalMinutes || 60;
    const lunchStart = defaultSchedule?.lunchStart || '';
    const lunchEnd = defaultSchedule?.lunchEnd || '';

    if (specialSchedule) {
      // override) 날짜별 특수 설정값이 있으면
      isClosed = specialSchedule.isClosed;
      
      // openTime, closeTime이 모두 설정되어 있으면 특수 설정 사용
      if (specialSchedule.openTime && specialSchedule.closeTime) {
        openTime = specialSchedule.openTime;
        closeTime = specialSchedule.closeTime;
      } else if (defaultSchedule) {
        // 특수 설정에 시간이 없으면 기본 설정의 해당 요일 시간 사용
        openTime = defaultSchedule[`openTime${suffix}`] || '';
        closeTime = defaultSchedule[`closeTime${suffix}`] || '';
      }
    } else if (defaultSchedule) {
      // default) 기본 설정 적용
      isClosed = defaultSchedule[`isClosed${suffix}`];
      openTime = defaultSchedule[`openTime${suffix}`] || '';
      closeTime = defaultSchedule[`closeTime${suffix}`] || '';
    }

    // 안전 장치: 간격 값이 없거나 0 이하이면 기본값
    if (!interval || interval <= 0) {
      interval = 60;
    }

    if (isClosed === 1 || !openTime || !closeTime) {
      return [];
    }

    return this.generateTimeSlots(
      openTime,
      closeTime,
      interval,
      lunchStart,
      lunchEnd,
    );
  }

  private generateTimeSlots(
    start: string,
    end: string,
    interval: number,
    lunchStart: string,
    lunchEnd: string,
  ) {
    const slots = []; // 최종 리턴값
    let current = this.timeToMinutes(start);
    const endMinutes = this.timeToMinutes(end);
    const lunchStartMin = lunchStart ? this.timeToMinutes(lunchStart) : -1;
    const lunchEndMin = lunchEnd ? this.timeToMinutes(lunchEnd) : -1;

    while (current < endMinutes) {
      // 점심시간 제외 로직
      if (lunchStartMin !== -1 && lunchEndMin !== -1) {
        if (current >= lunchStartMin && current < lunchEndMin) {
          current += interval;
          continue;
        }
      }

      const timeLabel = this.minutesToTime(current);
      slots.push({ value: timeLabel, label: timeLabel });
      current += interval;
    }

    return slots;
  }

  private timeToMinutes(time: string): number {
    const [h, m] = time.split(':').map(Number);
    return h * 60 + m;
  }

  private minutesToTime(minutes: number): string {
    const h = Math.floor(minutes / 60)
      .toString()
      .padStart(2, '0');
    const m = (minutes % 60).toString().padStart(2, '0');
    return `${h}:${m}`;
  }

  private formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
