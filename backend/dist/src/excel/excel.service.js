var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var ExcelService_1;
import { BadRequestException, Injectable, Logger, NotFoundException, } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import ExcelJS from 'exceljs';
import { createHash } from 'node:crypto';
import { readFile as readFileFs } from 'node:fs/promises';
import { AiService } from '../ai/ai.service.js';
import { GeocodeService } from '../geocode/geocode.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
function stripCell(value) {
    if (value === null || value === undefined)
        return '';
    if (typeof value === 'string')
        return value.trim();
    if (typeof value === 'number' || typeof value === 'boolean') {
        return String(value);
    }
    if (typeof value === 'bigint')
        return value.toString();
    if (value instanceof Date)
        return value.toISOString();
    if (typeof value === 'object') {
        const o = value;
        if (typeof o.text === 'string')
            return o.text.trim();
        if (Array.isArray(o.richText)) {
            return o.richText
                .map((p) => p.text ?? '')
                .join('')
                .trim();
        }
    }
    return '';
}
function parseNumberLoose(raw) {
    const cleaned = raw.replace(/,/g, '').replace(/원/g, '').trim();
    const match = cleaned.match(/-?\d+(\.\d+)?/);
    if (!match)
        return 0;
    return Number(match[0]);
}
function parseIntLoose(raw) {
    return Math.round(parseNumberLoose(raw));
}
function mockLatLng(region, rowIndex) {
    let hash = 0;
    for (let i = 0; i < region.length; i++) {
        hash = (hash + region.charCodeAt(i) * (i + 1)) % 997;
    }
    const lat = 37.55 + (hash % 50) / 500 + rowIndex * 0.0005;
    const lng = 126.95 + ((hash * 7) % 40) / 500 + rowIndex * 0.0003;
    return { lat, lng };
}
function indexForHeader(headers, headerName) {
    if (!headerName)
        return undefined;
    const exact = headers.findIndex((h) => h === headerName);
    if (exact >= 0)
        return exact;
    const t = headerName.trim();
    const trimMatch = headers.findIndex((h) => h.trim() === t);
    if (trimMatch >= 0)
        return trimMatch;
    return undefined;
}
function rowToRecord(headers, row) {
    const o = {};
    headers.forEach((h, i) => {
        if (!stripCell(h))
            return;
        o[h] = stripCell(row.getCell(i + 1).value);
    });
    return o;
}
function bufferCacheKey(buffer) {
    return createHash('sha256').update(buffer).digest('hex');
}
let ExcelService = ExcelService_1 = class ExcelService {
    prisma;
    aiService;
    geocodeService;
    config;
    logger = new Logger(ExcelService_1.name);
    constructor(prisma, aiService, geocodeService, config) {
        this.prisma = prisma;
        this.aiService = aiService;
        this.geocodeService = geocodeService;
        this.config = config;
    }
    async parseHousingExcel(filePath) {
        const buffer = await readFileFs(filePath);
        return this.parseHousingFromBuffer(buffer, filePath);
    }
    async parseHousingFromBuffer(buffer, cacheId) {
        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.load(buffer);
        const sheet = workbook.worksheets[0];
        if (!sheet) {
            throw new BadRequestException('워크시트가 비어 있습니다.');
        }
        const headerRow = sheet.getRow(1);
        const colCount = sheet.actualColumnCount || sheet.columnCount || headerRow.cellCount;
        const headers = [];
        for (let c = 1; c <= colCount; c++) {
            headers[c - 1] = stripCell(headerRow.getCell(c).value);
        }
        const sampleRecords = [];
        const lastRow = sheet.rowCount ?? 0;
        if (lastRow >= 2) {
            sampleRecords.push(rowToRecord(headers, sheet.getRow(2)));
        }
        if (lastRow >= 3) {
            sampleRecords.push(rowToRecord(headers, sheet.getRow(3)));
        }
        const { mapping, source: mappingSource } = await this.aiService.mapColumns(headers, sampleRecords);
        this.logger.log(`Excel mapping applied: source=${mappingSource} cacheId=${cacheId ?? bufferCacheKey(buffer).slice(0, 12)}`);
        const iRegion = indexForHeader(headers, mapping.region);
        const iRooms = indexForHeader(headers, mapping.rooms);
        const iArea = indexForHeader(headers, mapping.area);
        const iPrice = indexForHeader(headers, mapping.price);
        if (iRegion === undefined ||
            iRooms === undefined ||
            iArea === undefined ||
            iPrice === undefined) {
            throw new BadRequestException(`필수 열을 찾지 못했습니다. LLM/키워드 매핑: ${JSON.stringify(mapping)} — 헤더: ${JSON.stringify(headers)}`);
        }
        const normalizeWithLlm = this.config.get('NORMALIZE_ADDRESS_WITH_LLM') === 'true';
        const rows = [];
        let outIndex = 0;
        const dataRowNumbers = [];
        sheet.eachRow((row, rowNumber) => {
            if (rowNumber === 1)
                return;
            dataRowNumbers.push(rowNumber);
        });
        for (const rowNumber of dataRowNumbers) {
            const row = sheet.getRow(rowNumber);
            const regionRaw = stripCell(row.getCell(iRegion + 1).value);
            const roomsRaw = stripCell(row.getCell(iRooms + 1).value);
            const areaRaw = stripCell(row.getCell(iArea + 1).value);
            const priceRaw = stripCell(row.getCell(iPrice + 1).value);
            if (!regionRaw && !roomsRaw && !areaRaw && !priceRaw)
                continue;
            if (!regionRaw) {
                throw new BadRequestException(`${rowNumber}행: 지역(주소) 값이 비어 있습니다.`);
            }
            const regionForGeo = normalizeWithLlm
                ? await this.aiService.normalizeAddress(regionRaw)
                : regionRaw;
            let lat;
            let lng;
            const geo = await this.geocodeService.geocode(regionForGeo);
            if (geo) {
                lat = geo.lat;
                lng = geo.lng;
            }
            else {
                const mock = mockLatLng(regionForGeo || regionRaw, outIndex);
                lat = mock.lat;
                lng = mock.lng;
            }
            rows.push({
                region: regionRaw,
                rooms: parseIntLoose(roomsRaw),
                area: parseNumberLoose(areaRaw),
                price: parseIntLoose(priceRaw),
                lat,
                lng,
            });
            outIndex += 1;
        }
        if (rows.length === 0) {
            throw new BadRequestException('데이터 행이 없습니다.');
        }
        return { rows, mapping, mappingSource };
    }
    async parseAndPersist(announcementId, buffer) {
        const announcement = await this.prisma.announcement.findFirst({
            where: { id: announcementId, source: 'LH' },
        });
        if (!announcement) {
            throw new NotFoundException(`Announcement not found: ${announcementId}`);
        }
        const { rows } = await this.parseHousingFromBuffer(buffer, bufferCacheKey(buffer));
        await this.prisma.$transaction(async (tx) => {
            await tx.house.deleteMany({ where: { announcementId } });
            await tx.house.createMany({
                data: rows.map((r) => ({
                    announcementId,
                    region: r.region,
                    rooms: r.rooms,
                    area: r.area,
                    price: r.price,
                    lat: r.lat,
                    lng: r.lng,
                })),
            });
        });
        return { count: rows.length };
    }
};
ExcelService = ExcelService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        AiService,
        GeocodeService,
        ConfigService])
], ExcelService);
export { ExcelService };
//# sourceMappingURL=excel.service.js.map