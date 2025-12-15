import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  HttpException,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { SentryService } from './sentry.service';

@Injectable()
export class SentryInterceptor implements NestInterceptor {
  constructor(private readonly sentryService: SentryService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      catchError((error) => {
        // HTTP 에러가 아니거나 5xx 에러인 경우만 Sentry에 전송
        if (!(error instanceof HttpException) || error.getStatus() >= 500) {
          const request = context.switchToHttp().getRequest();

          this.sentryService.captureException(error, {
            method: request.method,
            url: request.url,
            user: request.user?.id,
            body: request.body,
            query: request.query,
          });
        }

        return throwError(() => error);
      }),
    );
  }
}
