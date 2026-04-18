import { ConfigService } from '@nestjs/config';
import { NoticeIngestService } from './notice-ingest.service.js';
export declare class IngestController {
    private readonly ingest;
    private readonly config;
    constructor(ingest: NoticeIngestService, config: ConfigService);
    syncNotices(secretHeader?: string): Promise<{
        inserted: number;
        skipped: number;
        errors: number;
    }>;
}
