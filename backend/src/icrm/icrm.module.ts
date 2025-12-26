import { Module } from '@nestjs/common';
import { IcrmController } from './icrm.controller';
import { IcrmService } from './icrm.service';
import { PrismaModule } from '../prisma/prisma.module';
import { ItemModule } from '../item/item.module';

@Module({
  imports: [PrismaModule, ItemModule],
  controllers: [IcrmController],
  providers: [IcrmService],
  exports: [IcrmService],
})
export class IcrmModule {}

