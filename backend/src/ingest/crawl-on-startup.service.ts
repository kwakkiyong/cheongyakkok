import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NoticeIngestService } from './notice-ingest.service.js';

/**
 * MVP: cron 대신 기동 시 1회 또는 수동(POST)만 허용.
 * 기동 크롤은 HTTP 리스닝 이후 비동기로 실행해 기동 지연을 피함.
 */
@Injectable()
export class CrawlOnStartupService implements OnApplicationBootstrap {
  private readonly logger = new Logger(CrawlOnStartupService.name);

  constructor(
    private readonly config: ConfigService,
    private readonly ingest: NoticeIngestService,
  ) {}

  onApplicationBootstrap(): void {
    const flag: unknown = this.config.get('CRAWL_ON_STARTUP');
    if (flag !== 'true') {
      return;
    }
    setImmediate(() => {
      void this.runOnce();
    });
  }

  private async runOnce(): Promise<void> {
    this.logger.log('CRAWL_ON_STARTUP: 기동 후 크롤링 시작');
    try {
      const r = await this.ingest.syncAll();
      this.logger.log(
        `기동 크롤 완료 — LH 신규 ${r.inserted} · 건너뜀 ${r.skipped} · 에러 ${r.errors}`,
      );
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      this.logger.error(`기동 크롤 실패: ${msg}`);
    }
  }
}
