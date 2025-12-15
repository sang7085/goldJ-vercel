import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Setting } from '@prisma/client';

@Injectable()
export class SettingService {
  constructor(private readonly prisma: PrismaService) {}

  async getSetting(): Promise<Setting | null> {
    return this.prisma.setting.findFirst();
  }

  async upsertSetting(data: Partial<Setting>): Promise<Setting> {
    const existing = await this.prisma.setting.findFirst();

    if (existing) {
      return this.prisma.setting.update({
        where: { seq: existing.seq },
        data,
      });
    }

    return this.prisma.setting.create({
      // seq는 auto increment
      data: data as Omit<Setting, 'seq' | 'createdAt' | 'updatedAt'>,
    });
  }
}
