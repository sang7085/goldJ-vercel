import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { S3Client, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { Upload } from '@aws-sdk/lib-storage'; // v2의 s3.upload 대체

@Injectable()
export class S3Service {
  private readonly s3Client: S3Client;
  private readonly bucketName: string;

  constructor(private readonly configService: ConfigService) {
    this.bucketName = this.configService.get<string>('AWS_S3_BUCKET_NAME');

    // S3 설정값 검증 (로컬 모드에서는 필수 아님)
    const region = this.configService.get<string>('AWS_REGION');
    const accessKeyId = this.configService.get<string>('AWS_ACCESS_KEY_ID');
    const secretAccessKey = this.configService.get<string>(
      'AWS_SECRET_ACCESS_KEY',
    );

    // S3 사용 시 필요한 환경변수 확인 (없어도 에러는 나지 않음 - 실제 사용 시 체크)
    // if (!this.bucketName || !region || !accessKeyId || !secretAccessKey) {
    //   console.warn(
    //     '⚠️  S3 환경변수가 설정되지 않았습니다. S3 사용 시 AWS_S3_BUCKET_NAME, AWS_REGION, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY가 필요합니다.',
    //   );
    // }

    // Client 설정 방식 변경
    this.s3Client = new S3Client({
      region: region || 'ap-northeast-2',
      credentials: {
        accessKeyId: accessKeyId || '',
        secretAccessKey: secretAccessKey || '',
      },
    });
  }

  async uploadFile(file: Express.Multer.File, folder: string): Promise<string> {
    // S3 설정값 검증
    if (!this.bucketName) {
      throw new Error(
        'AWS_S3_BUCKET_NAME 환경변수가 설정되지 않았습니다. S3를 사용하려면 환경변수를 설정하거나 STORAGE_TYPE=local로 변경하세요.',
      );
    }

    const region = this.configService.get<string>('AWS_REGION');
    if (!region) {
      throw new Error(
        'AWS_REGION 환경변수가 설정되지 않았습니다. S3를 사용하려면 환경변수를 설정하거나 STORAGE_TYPE=local로 변경하세요.',
      );
    }

    const fileName = `${folder}/${Date.now()}_${file.originalname}`;

    // 업로드 로직 (lib-storage 사용)
    // v2의 s3.upload()와 가장 유사한 고수준 업로드 방식입니다.
    const upload = new Upload({
      client: this.s3Client,
      params: {
        Bucket: this.bucketName,
        Key: fileName,
        Body: file.buffer,
        ContentType: file.mimetype,
        // ACL: 'public-read', // 필요 시 주석 해제 (버킷 정책에 따라 에러날 수 있음)
      },
    });

    try {
      await upload.done();
    } catch (error: any) {
      if (error.name === 'NoSuchBucket') {
        throw new Error(
          `S3 버킷 "${this.bucketName}"이 존재하지 않습니다. 버킷 이름을 확인하거나 STORAGE_TYPE=local로 변경하여 로컬 스토리지를 사용하세요.`,
        );
      }
      throw error;
    }

    // S3 URL 반환
    return `https://${this.bucketName}.s3.${region}.amazonaws.com/${fileName}`;
  }

  async deleteFile(fileUrl: string): Promise<void> {
    if (!fileUrl) return;

    // URL에서 Key 추출 (https://버킷주소/폴더/파일명 -> 폴더/파일명)
    const key = fileUrl.split('.amazonaws.com/')[1];

    // 삭제 로직 (Command 패턴)
    const command = new DeleteObjectCommand({
      Bucket: this.bucketName,
      Key: key,
    });

    await this.s3Client.send(command);
  }
}
