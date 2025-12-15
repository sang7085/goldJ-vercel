import { Injectable } from '@nestjs/common';
import {
  register,
  collectDefaultMetrics,
  Counter,
  Histogram,
} from 'prom-client';

@Injectable()
export class MetricsService {
  private httpRequestCounter: Counter;
  private httpRequestDuration: Histogram;

  constructor() {
    // 기본 메트릭 수집 (CPU, 메모리 등)
    collectDefaultMetrics({ register });

    // HTTP 요청 카운터
    this.httpRequestCounter = new Counter({
      name: 'http_requests_total',
      help: 'Total number of HTTP requests',
      labelNames: ['method', 'route', 'status'],
      registers: [register],
    });

    // HTTP 요청 지속 시간
    this.httpRequestDuration = new Histogram({
      name: 'http_request_duration_seconds',
      help: 'Duration of HTTP requests in seconds',
      labelNames: ['method', 'route', 'status'],
      buckets: [0.1, 0.5, 1, 2, 5],
      registers: [register],
    });
  }

  async getMetrics(): Promise<string> {
    return register.metrics();
  }

  incrementHttpRequest(method: string, route: string, status: number): void {
    this.httpRequestCounter.inc({ method, route, status: status.toString() });
  }

  observeHttpDuration(
    method: string,
    route: string,
    status: number,
    duration: number,
  ): void {
    this.httpRequestDuration.observe(
      { method, route, status: status.toString() },
      duration,
    );
  }
}
