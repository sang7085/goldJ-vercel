import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as fs from 'fs/promises';
import * as path from 'path';
import { IStorageService } from './storage.interface';

@Injectable()
export class LocalStorageService implements IStorageService {
  private readonly uploadsDir: string;

  constructor(private readonly configService: ConfigService) {
    // 업로드 디렉토리 경로 설정 (기본값: ./uploads)
    this.uploadsDir =
      this.configService.get<string>('UPLOAD_DIR') || './uploads';

    // 업로드 디렉토리가 없으면 생성
    this.ensureUploadsDirectory();
  }

  private async ensureUploadsDirectory() {
    try {
      await fs.access(this.uploadsDir);
    } catch {
      // 디렉토리가 없으면 생성
      await fs.mkdir(this.uploadsDir, { recursive: true });
    }
  }

  async uploadFile(file: Express.Multer.File, folder: string): Promise<string> {
    // 폴더 경로 생성
    const folderPath = path.join(this.uploadsDir, folder);
    await fs.mkdir(folderPath, { recursive: true });

    // 파일명 생성 (타임스탬프 + 원본 파일명)
    const fileName = `${Date.now()}_${file.originalname}`;
    const filePath = path.join(folderPath, fileName);

    // 파일 저장
    await fs.writeFile(filePath, file.buffer);

    // URL 경로 반환 (정적 파일 서빙을 위한 상대 경로)
    // 예: /uploads/thumbnail/1234567890_image.jpg
    return `/uploads/${folder}/${fileName}`;
  }

  async deleteFile(fileUrl: string): Promise<void> {
    if (!fileUrl) return;

    try {
      // URL에서 실제 파일 경로 추출
      // /uploads/thumbnail/1234567890_image.jpg -> ./uploads/thumbnail/1234567890_image.jpg
      let filePath = fileUrl.startsWith('/uploads/')
        ? fileUrl.substring(1) // 맨 앞의 / 제거
        : fileUrl;

      // 상대 경로인 경우 처리
      if (!path.isAbsolute(filePath)) {
        filePath = path.join(process.cwd(), filePath);
      }

      // 파일 삭제
      await fs.unlink(filePath);
    } catch (error) {
      // 파일이 없거나 삭제 실패 시 에러 무시 (S3Service와 동일한 동작)
      console.error('파일 삭제 실패:', error);
    }
  }
}

