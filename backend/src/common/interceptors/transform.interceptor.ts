import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ResponseMessageKey } from '../decorators/response-message.decorator';
import { BaseApiResponse } from '../interfaces/api-response.interface';

@Injectable()
export class TransformInterceptor<T>
  implements NestInterceptor<T, BaseApiResponse<T>>
{
  constructor(private reflector: Reflector) {}

  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<BaseApiResponse<T>> {
    // 컨트롤러 핸들러에 @ResponseMessage로 설정한 메시지를 가져옴
    const message =
      this.reflector.get<string>(ResponseMessageKey, context.getHandler()) ||
      'API 요청이 성공했습니다.';

    return next.handle().pipe(
      map((data) => ({
        success: true,
        message,
        data: data ?? null, // 데이터가 없으면 null 처리
      })),
    );
  }
}
