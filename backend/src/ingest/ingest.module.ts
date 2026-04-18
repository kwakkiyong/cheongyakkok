import { Module } from '@nestjs/common';
import { CrawlerModule } from '../crawler/crawler.module.js';
import { CrawlOnStartupService } from './crawl-on-startup.service.js';
import { IngestController } from './ingest.controller.js';
import { NoticeIngestService } from './notice-ingest.service.js';

@Module({
  imports: [CrawlerModule],
  controllers: [IngestController],
  providers: [NoticeIngestService, CrawlOnStartupService],
})
export class IngestModule {}
