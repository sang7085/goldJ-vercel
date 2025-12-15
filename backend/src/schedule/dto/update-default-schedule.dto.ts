import { IsInt, IsOptional, IsString, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateDefaultScheduleDto {
  // 요일별 휴무 여부 (0 or 1)
  @IsInt() @Min(0) @Max(1) @IsOptional() isClosedSun?: number;
  @IsInt() @Min(0) @Max(1) @IsOptional() isClosedMon?: number;
  @IsInt() @Min(0) @Max(1) @IsOptional() isClosedTue?: number;
  @IsInt() @Min(0) @Max(1) @IsOptional() isClosedWed?: number;
  @IsInt() @Min(0) @Max(1) @IsOptional() isClosedThu?: number;
  @IsInt() @Min(0) @Max(1) @IsOptional() isClosedFri?: number;
  @IsInt() @Min(0) @Max(1) @IsOptional() isClosedSat?: number;

  // 요일별 운영 시간 (String)
  @IsString() @IsOptional() openTimeSun?: string;
  @IsString() @IsOptional() closeTimeSun?: string;
  @IsString() @IsOptional() openTimeMon?: string;
  @IsString() @IsOptional() closeTimeMon?: string;
  @IsString() @IsOptional() openTimeTue?: string;
  @IsString() @IsOptional() closeTimeTue?: string;
  @IsString() @IsOptional() openTimeWed?: string;
  @IsString() @IsOptional() closeTimeWed?: string;
  @IsString() @IsOptional() openTimeThu?: string;
  @IsString() @IsOptional() closeTimeThu?: string;
  @IsString() @IsOptional() openTimeFri?: string;
  @IsString() @IsOptional() closeTimeFri?: string;
  @IsString() @IsOptional() openTimeSat?: string;
  @IsString() @IsOptional() closeTimeSat?: string;

  // 점심시간 & 슬롯 간격
  @IsString() @IsOptional() lunchStart?: string;
  @IsString() @IsOptional() lunchEnd?: string;

  @IsInt()
  @IsOptional()
  @Min(5)
  @Type(() => Number)
  slotIntervalMinutes?: number;
}
