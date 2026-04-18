var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var NoticeIngestService_1;
import { Injectable, Logger } from '@nestjs/common';
import { CrawlerService } from '../crawler/crawler.service.js';
import { canonicalNoticeUrl, urlToExternalRef, } from '../crawler/url-normalize.js';
import { normalizeAnnouncementStatus } from '../common/announcement-status.js';
import { inferNoticeCategoryFromTitle } from '../common/notice-category.js';
import { parseStoredDate } from '../common/parse-stored-date.js';
import { PrismaService } from '../prisma/prisma.service.js';
let NoticeIngestService = NoticeIngestService_1 = class NoticeIngestService {
    prisma;
    crawler;
    logger = new Logger(NoticeIngestService_1.name);
    constructor(prisma, crawler) {
        this.prisma = prisma;
        this.crawler = crawler;
    }
    async syncAll() {
        this.logger.log('공고 동기화(크롤) 시작');
        const batch = await this.crawler.runLh();
        const result = await this.persistItems(batch.items, batch.stats.errors);
        this.logger.log(`공고 동기화 종료 — LH 신규 ${result.inserted} · 건너뜀 ${result.skipped} · 에러 ${result.errors}`);
        return result;
    }
    async persistItems(items, crawlErrors) {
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
                const noticeCategory = item.noticeCategory?.trim() ||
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
            }
            catch (e) {
                errors += 1;
                const msg = e instanceof Error ? e.message : String(e);
                this.logger.warn(`저장 실패·건너뜀 (${item.source} "${item.title.slice(0, 40)}…"): ${msg}`);
            }
        }
        return { inserted, skipped, errors };
    }
};
NoticeIngestService = NoticeIngestService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        CrawlerService])
], NoticeIngestService);
export { NoticeIngestService };
//# sourceMappingURL=notice-ingest.service.js.map