import { ConfigService } from '@nestjs/config';
import type { ColumnMapping, ColumnMappingSource } from './ai.types.js';
export declare class AiService {
    private readonly config;
    private readonly logger;
    private readonly columnMappingCache;
    constructor(config: ConfigService);
    mapColumns(headers: string[], sampleRows: Record<string, unknown>[]): Promise<{
        mapping: ColumnMapping;
        source: ColumnMappingSource;
    }>;
    private buildMapColumnsPrompt;
    private mapColumnsWithLlm;
    normalizeAddress(address: string): Promise<string>;
}
