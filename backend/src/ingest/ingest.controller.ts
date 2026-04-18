import {
  Controller,
  HttpCode,
  Post,
  UnauthorizedException,
  Headers,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NoticeIngestService } from './notice-ingest.service.js';

@Controller('ingest')
export class IngestController {
  constructor(
    private readonly ingest: NoticeIngestService,
    private readonly config: ConfigService,
  ) {}

  /**
   * LH 공고 목록 크롤 동기화 (순차·지연·robots 고려)
   * 헤더 `x-ingest-secret` 가 INGEST_SECRET 과 일치해야 함(INGEST_SECRET 설정 시)
   */
  @Post('notices/sync')
  @HttpCode(200)
  async syncNotices(
    @Headers('x-ingest-secret') secretHeader?: string,
  ): Promise<{
    inserted: number;
    skipped: number;
    errors: number;
  }> {
    const expected = this.config.get<string>('INGEST_SECRET')?.trim();
    if (expected && secretHeader !== expected) {
      throw new UnauthorizedException('유효하지 않은 수집 시크릿입니다.');
    }
    return this.ingest.syncAll();
  }
}
