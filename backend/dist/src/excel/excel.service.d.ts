import { ConfigService } from '@nestjs/config';
import { AiService } from '../ai/ai.service.js';
import type { ColumnMapping, ColumnMappingSource } from '../ai/ai.types.js';
import { GeocodeService } from '../geocode/geocode.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
export type HousingParsedRow = {
    region: string;
    rooms: number;
    area: number;
    price: number;
    lat: number;
    lng: number;
};
export type ParseHousingExcelResult = {
    rows: HousingParsedRow[];
    mapping: ColumnMapping;
    mappingSource: ColumnMappingSource;
};
export declare class ExcelService {
    private readonly prisma;
    private readonly aiService;
    private readonly geocodeService;
    private readonly config;
    private readonly logger;
    constructor(prisma: PrismaService, aiService: AiService, geocodeService: GeocodeService, config: ConfigService);
    parseHousingExcel(filePath: string): Promise<ParseHousingExcelResult>;
    parseHousingFromBuffer(buffer: Buffer, cacheId?: string): Promise<ParseHousingExcelResult>;
    parseAndPersist(announcementId: string, buffer: Buffer): Promise<{
        count: number;
    }>;
}
