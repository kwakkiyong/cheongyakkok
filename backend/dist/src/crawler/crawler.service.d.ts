import { ConfigService } from '@nestjs/config';
import type { CrawledNotice, CrawlSourceStats } from './crawler.types.js';
export declare class CrawlerService {
    private readonly config;
    private readonly logger;
    constructor(config: ConfigService);
    private optionalEnvString;
    private configUrl;
    private configPositiveInt;
    runLh(): Promise<{
        items: CrawledNotice[];
        stats: CrawlSourceStats;
    }>;
    private betweenMajorStepsDelay;
    private crawlLh;
    private filterAndDedupeLh;
    private crawlOneLhList;
    private extractLhListItems;
    private waitForListAnchors;
    private newContext;
    private classifyListingType;
    private inferRegion;
}
