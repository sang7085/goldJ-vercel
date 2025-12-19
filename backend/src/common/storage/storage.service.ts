import { Injectable, Optional } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { S3Service } from '../s3/s3.service';
import { LocalStorageService } from './local-storage.service';
import { IStorageService } from './storage.interface';
import { getStorageType, StorageType, isLocalStorage } from './storage.util';

@Injectable()
export class StorageService implements IStorageService {
  private storageImpl: IStorageService;
  private readonly storageType: StorageType;

  constructor(
    private readonly configService: ConfigService,
    @Optional() private readonly s3Service: S3Service | null,
    private readonly localStorageService: LocalStorageService,
  ) {
    // 환경변수에서 스토리지 타입 확인
    this.storageType = getStorageType(this.configService);

    // STORAGE_TYPE에 따라 적절한 스토리지 구현체 선택
    // s3일 때만 S3 사용, 나머지는 모두 Local (기본값)
    if (this.storageType === StorageType.S3) {
      if (!this.s3Service) {
        throw new Error(
          'S3 storage is selected but S3Service is not available. Please check AWS environment variables (AWS_S3_BUCKET_NAME, AWS_REGION, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY) or set STORAGE_TYPE=local',
        );
      }
      this.storageImpl = this.s3Service;
    } else {
      // 기본값: Local storage (local이거나 다른 미래 타입들)
      this.storageImpl = this.localStorageService;
    }
  }

  /**
   * 현재 사용 중인 스토리지 타입 반환
   */
  getStorageType(): StorageType {
    return this.storageType;
  }

  /**
   * 로컬 스토리지 사용 여부 확인
   */
  isLocal(): boolean {
    return isLocalStorage(this.configService);
  }

  /**
   * S3 스토리지 사용 여부 확인
   */
  isS3(): boolean {
    return !this.isLocal();
  }

  async uploadFile(file: Express.Multer.File, folder: string): Promise<string> {
    return this.storageImpl.uploadFile(file, folder);
  }

  async deleteFile(fileUrl: string): Promise<void> {
    return this.storageImpl.deleteFile(fileUrl);
  }
}

