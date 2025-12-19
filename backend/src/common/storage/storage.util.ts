import { ConfigService } from '@nestjs/config';

/**
 * 스토리지 타입 열거형
 */
export enum StorageType {
  S3 = 's3',
  LOCAL = 'local',
}

/**
 * 환경변수에서 스토리지 타입을 가져오는 헬퍼 함수
 */
export function getStorageType(configService: ConfigService): StorageType {
  const storageType = configService.get<string>('STORAGE_TYPE')?.toLowerCase();
  
  // s3나 다른 타입이 명시적으로 지정된 경우에만 해당 타입 사용
  if (storageType === 's3') {
    return StorageType.S3;
  }
  
  // 기본값은 LOCAL (환경변수가 없거나 local인 경우)
  return StorageType.LOCAL;
}

/**
 * 현재 스토리지 타입이 로컬인지 확인
 */
export function isLocalStorage(configService: ConfigService): boolean {
  return getStorageType(configService) === StorageType.LOCAL;
}

/**
 * 현재 스토리지 타입이 S3인지 확인
 */
export function isS3Storage(configService: ConfigService): boolean {
  return getStorageType(configService) === StorageType.S3;
}

