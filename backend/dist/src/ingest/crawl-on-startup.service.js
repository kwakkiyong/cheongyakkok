var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var CrawlOnStartupService_1;
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NoticeIngestService } from './notice-ingest.service.js';
let CrawlOnStartupService = CrawlOnStartupService_1 = class CrawlOnStartupService {
    config;
    ingest;
    logger = new Logger(CrawlOnStartupService_1.name);
    constructor(config, ingest) {
        this.config = config;
        this.ingest = ingest;
    }
    onApplicationBootstrap() {
        const flag = this.config.get('CRAWL_ON_STARTUP');
        if (flag !== 'true') {
            return;
        }
        setImmediate(() => {
            void this.runOnce();
        });
    }
    async runOnce() {
        this.logger.log('CRAWL_ON_STARTUP: 기동 후 크롤링 시작');
        try {
            const r = await this.ingest.syncAll();
            this.logger.log(`기동 크롤 완료 — LH 신규 ${r.inserted} · 건너뜀 ${r.skipped} · 에러 ${r.errors}`);
        }
        catch (e) {
            const msg = e instanceof Error ? e.message : String(e);
            this.logger.error(`기동 크롤 실패: ${msg}`);
        }
    }
};
CrawlOnStartupService = CrawlOnStartupService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ConfigService,
        NoticeIngestService])
], CrawlOnStartupService);
export { CrawlOnStartupService };
//# sourceMappingURL=crawl-on-startup.service.js.map