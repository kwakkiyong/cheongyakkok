import { CrawlerService } from '../crawler/crawler.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
export type SourceSyncResult = {
    inserted: number;
    skipped: number;
    errors: number;
};
export declare class NoticeIngestService {
    private readonly prisma;
    private readonly crawler;
    private readonly logger;
    constructor(prisma: PrismaService, crawler: CrawlerService);
    syncAll(): Promise<SourceSyncResult>;
    private persistItems;
}
