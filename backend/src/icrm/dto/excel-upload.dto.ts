import { IsArray, IsString, IsNotEmpty } from 'class-validator';
import { Prisma } from '@prisma/client';

// 엑셀 업로드용 ICRM 데이터 타입 (seq, createdAt, updatedAt 제외)
export type ICRMExcelData = Omit<Prisma.ICRMUncheckedCreateInput,
  'seq' | 'createdAt' | 'updatedAt'
>;

export class ExcelUploadDto {
  @IsString()
  @IsNotEmpty()
  type: string;

  @IsArray()
  @IsNotEmpty()
  data: ICRMExcelData[]; // 엑셀 데이터 배열
}