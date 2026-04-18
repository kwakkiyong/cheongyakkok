import { OnApplicationBootstrap } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NoticeIngestService } from './notice-ingest.service.js';
export declare class CrawlOnStartupService implements OnApplicationBootstrap {
    private readonly config;
    private readonly ingest;
    private readonly logger;
    constructor(config: ConfigService, ingest: NoticeIngestService);
    onApplicationBootstrap(): void;
    private runOnce;
}
