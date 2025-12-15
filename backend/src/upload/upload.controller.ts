import {
  BadRequestException,
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { S3Service } from '../common/s3/s3.service';
import { ResponseMessage } from '../common/decorators/response-message.decorator';

@ApiTags('Upload')
@Controller('upload')
export class UploadController {
  constructor(private readonly s3Service: S3Service) {}

  @Post('editor-image')
  @ApiOperation({ summary: '에디터 이미지 업로드' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('image'))
  @ResponseMessage('에디터 이미지가 성공적으로 업로드되었습니다.')
  async uploadEditorImage(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    // 에디터 전용 폴더에 업로드
    const imageUrl = await this.s3Service.uploadFile(file, 'editor');

    return {
      imageUrl,
    };
  }
}
