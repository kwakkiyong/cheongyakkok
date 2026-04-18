import { Injectable, Logger } from '@nestjs/common';
import { CrawlerService } from '../crawler/crawler.service.js';
import type { CrawledNotice } from '../crawler/crawler.types.js';
import {
  canonicalNoticeUrl,
  urlToExternalRef,
} from '../crawler/url-normalize.js';
import { normalizeAnnouncementStatus } from '../common/announcement-status.js';
import { inferNoticeCategoryFromTitle } from '../common/notice-category.js';
import { parseStoredDate } from '../common/parse-stored-date.js';
import { PrismaService } from '../prisma/prisma.service.js';

export type SourceSyncResult = {
  inserted: number;
  skipped: number;
  errors: number;
};

@Injectable()
export class NoticeIngestService {
  private readonly logger = new Logger(NoticeIngestService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly crawler: CrawlerService,
  ) {}

  async syncAll(): Promise<SourceSyncResult> {
    this.logger.log('공고 동기화(크롤) 시작');
    const batch = await this.crawler.runLh();
    const result = await this.persistItems(batch.items, batch.stats.errors);
    this.logger.log(
      `공고 동기화 종료 — LH 신규 ${result.inserted} · 건너뜀 ${result.skipped} · 에러 ${result.errors}`,
    );
    return result;
  }

  private async persistItems(
    items: CrawledNotice[],
    crawlErrors: number,
  ): Promise<SourceSyncResult> {
    let inserted = 0;
    let skipped = 0;
    let errors = crawlErrors;

    for (const item of items) {
      try {
        const canonical = canonicalNoticeUrl(item.url);
        const exists = await this.prisma.announcement.findFirst({
          where: { source: item.source, url: canonical },
        });
        if (exists) {
          skipped += 1;
          continue;
        }

        const noticeCategory =
          item.noticeCategory?.trim() ||
          inferNoticeCategoryFromTitle(item.title) ||
          null;

        await this.prisma.announcement.create({
          data: {
            title: item.title,
            region: item.region,
            status: normalizeAnnouncementStatus(item.status),
            noticeCategory,
            postedAt: parseStoredDate(item.postedAt ?? undefined),
            applyEndAt: parseStoredDate(item.applyEndAt ?? undefined),
            listingType: item.listingType,
            source: item.source,
            url: canonical,
            externalRef: urlToExternalRef(canonical),
            pdfUrl: null,
          },
        });
        inserted += 1;
      } catch (e) {
        errors += 1;
        const msg = e instanceof Error ? e.message : String(e);
        this.logger.warn(
          `저장 실패·건너뜀 (${item.source} "${item.title.slice(0, 40)}…"): ${msg}`,
        );
      }
    }

    return { inserted, skipped, errors };
  }
}
