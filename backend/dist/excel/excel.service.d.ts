import { ConfigService } from '@nestjs/config';
import { AiService } from '../ai/ai.service.js';
import type { ColumnMapping, ColumnMappingSource } from '../ai/ai.types.js';
import { GeocodeService } from '../geocode/geocode.service.js';
export type HousingParsedRow = {
    region: string;
    rooms: number;
    area: number;
    price: number;
    lat: number;
    lng: number;
};
export type ParseHousingResult = {
    rows: HousingParsedRow[];
    mapping: ColumnMapping;
    mappingSource: ColumnMappingSource;
};
export declare class ExcelService {
    private readonly aiService;
    private readonly geocodeService;
    private readonly config;
    private readonly logger;
    constructor(aiService: AiService, geocodeService: GeocodeService, config: ConfigService);
    parseHousingExcel(filePath: string): Promise<ParseHousingResult>;
    parseHousingFile(buffer: Buffer, originalname: string): Promise<ParseHousingResult>;
    private parseHousingFromPdfBuffer;
    private finishPdfRows;
    parseHousingFromBuffer(buffer: Buffer, cacheId?: string): Promise<ParseHousingResult>;
}
