import { ApiProperty } from '@nestjs/swagger';

export class NeighborEventDto {
  @ApiProperty() seq: number;
  @ApiProperty() title: string;
}

// 게시물 상세 조회 시 사용되는 DTO
export class DetailBoardDto {
  @ApiProperty() seq: number;
  @ApiProperty() title: string;
  @ApiProperty() content: string;
  @ApiProperty() code: string;
  @ApiProperty() cate: string;
  @ApiProperty() writer: string;
  @ApiProperty() date: Date;
  @ApiProperty() category: string;
  @ApiProperty() etc1: string;
  @ApiProperty() etc2: string;
  @ApiProperty() etc3: string;
  @ApiProperty() etc4: string;
  @ApiProperty() etc5: string;
  @ApiProperty() etc6: string;
  @ApiProperty() etc7: string;
  @ApiProperty() etc8: string;
  @ApiProperty() etc9: string;
  @ApiProperty() etc10: string;
  @ApiProperty() isActive: number;

  @ApiProperty({ required: false }) thumbnail?: string;
  @ApiProperty({ required: false }) attachments?: string[];

  @ApiProperty({ required: false }) prevBoard?: NeighborEventDto | null;
  @ApiProperty({ required: false }) nextBoard?: NeighborEventDto | null;

  // --- [이벤트 게시판 전용 필드] ---
  @ApiProperty({ required: false }) state?: string; // ongoing, completed
  @ApiProperty({ required: false }) startDate?: Date | string;
  @ApiProperty({ required: false }) endDate?: Date | string;
}
