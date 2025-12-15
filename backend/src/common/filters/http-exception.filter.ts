import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
} from '@nestjs/common';
import { Response } from 'express';
import { BaseApiResponse } from '../interfaces/api-response.interface';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const status = exception.getStatus();
    const exceptionResponse = exception.getResponse();

    // 에러 메시지 추출 로직
    let errorMessage = '서버 오류가 발생했습니다.';

    if (typeof exceptionResponse === 'string') {
      errorMessage = exceptionResponse;
    } else if (typeof exceptionResponse === 'object') {
      // DTO Validation 에러는 message가 배열로 옴
      const msg = (exceptionResponse as any).message;
      errorMessage = Array.isArray(msg) ? msg[0] : msg;
    }

    // 응답 타입에 제네릭 <null>을 명시해서 타입 안전성 확보
    const responseBody: BaseApiResponse<null> = {
      success: false,
      message: errorMessage,
      data: null,
    };

    response.status(status).json(responseBody);
  }
}
