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
import { BadRequestException, Injectable, Logger, } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import ExcelJS from 'exceljs';
import { createHash } from 'node:crypto';
import { readFile as readFileFs } from 'node:fs/promises';
import { PDFParse } from 'pdf-parse';
import { AiService } from '../ai/ai.service.js';
import { GeocodeService } from '../geocode/geocode.service.js';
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
async function runWithConcurrency(items, concurrency, worker) {
    if (items.length === 0)
        return [];
    const results = [];
    results.length = items.length;
    let next = 0;
    const limit = Math.max(1, Math.min(concurrency, items.length));
    const run = async () => {
        for (;;) {
            const i = next++;
            if (i >= items.length)
                return;
            results[i] = await worker(items[i], i);
        }
    };
    await Promise.all(Array.from({ length: limit }, () => run()));
    return results;
}
async function pdfBufferToText(buffer) {
    const parser = new PDFParse({ data: new Uint8Array(buffer) });
    try {
        const tr = await parser.getText();
        return (tr.text ?? '').trim();
    }
    finally {
        await parser.destroy();
    }
}
let ExcelService = ExcelService_1 = class ExcelService {
    aiService;
    geocodeService;
    config;
    logger = new Logger(ExcelService_1.name);
    constructor(aiService, geocodeService, config) {
        this.aiService = aiService;
        this.geocodeService = geocodeService;
        this.config = config;
    }
    async parseHousingExcel(filePath) {
        const buf = await readFileFs(filePath);
        return this.parseHousingFile(buf, filePath);
    }
    async parseHousingFile(buffer, originalname) {
        const lower = (originalname ?? 'file').toLowerCase();
        if (lower.endsWith('.pdf')) {
            return this.parseHousingFromPdfBuffer(buffer, originalname);
        }
        if (lower.endsWith('.xlsx') ||
            lower.endsWith('.xls') ||
            lower.endsWith('.csv')) {
            return this.parseHousingFromBuffer(buffer, originalname);
        }
        throw new BadRequestException('지원 형식: .pdf, .xlsx, .xls (엑셀은 Office 2007+ .xlsx 권장)');
    }
    async parseHousingFromPdfBuffer(buffer, cacheId) {
        let text;
        try {
            text = await pdfBufferToText(buffer);
        }
        catch (e) {
            const msg = e instanceof Error ? e.message : String(e);
            this.logger.warn(`PDF 텍스트 추출 실패: ${msg}`);
            throw new BadRequestException('PDF를 읽지 못했습니다. 텍스트 포함 PDF인지 확인해 주세요.');
        }
        if (text.length < 15) {
            throw new BadRequestException('PDF에서 텍스트를 거의 읽지 못했습니다. 텍스트가 포함된 PDF인지 확인해 주세요.');
        }
        const extracted = await this.aiService.extractHousingRowsFromDocumentText(text);
        if (!extracted.ok) {
            const hints = '가능하면 공고에서 받은 .xlsx를 사용하거나, PDF 용량·페이지를 줄여 다시 시도해 주세요.';
            const msg = (() => {
                switch (extracted.reason) {
                    case 'no_api_key':
                        return `PDF 세대 추출에는 LLM이 필요합니다. 서버에 OPENAI_API_KEY를 설정해 주세요. ${hints}`;
                    case 'timeout':
                        return ('LLM 응답이 제한 시간 안에 오지 않았습니다. ' +
                            'OPENAI_PDF_EXTRACT_TIMEOUT_MS를 늘리거나, OPENAI_PDF_CHUNK_CONCURRENCY(동시 청크 수)를 조정하거나, OPENAI_PDF_CHUNK_LINES를 줄이면 청크당 부담이 줄어듭니다. ' +
                            `OPENAI_PDF_MODEL에 더 빠른 모델을 쓰는 것도 도움이 됩니다. ${hints}`);
                    case 'network':
                        return ('LLM API에 연결하지 못했습니다. OPENAI_BASE_URL·네트워크·방화벽을 확인해 주세요. ' +
                            hints);
                    case 'bad_response':
                    case 'empty':
                    default:
                        return ('PDF에서 세대 목록을 해석하지 못했습니다. 원문 표 형식이 복잡하거나 스캔 PDF일 수 있습니다. ' +
                            hints);
                }
            })();
            throw new BadRequestException(msg);
        }
        return this.finishPdfRows(extracted.rows, cacheId, 'pdf-llm');
    }
    async finishPdfRows(rawRows, cacheId, mappingSource) {
        const normalizeWithLlm = this.config.get('NORMALIZE_ADDRESS_WITH_LLM') === 'true';
        const geoConcurrency = Math.min(24, Math.max(1, Number(this.config.get('GEOCODE_CONCURRENCY')) || 8));
        const pending = rawRows.filter((r) => r.region?.trim());
        if (pending.length === 0) {
            throw new BadRequestException('유효한 세대 행이 없습니다.');
        }
        const rows = await runWithConcurrency(pending, geoConcurrency, async (r, outIndex) => {
            const regionRaw = r.region.trim();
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
            return {
                region: regionRaw,
                rooms: Math.max(0, r.rooms),
                area: r.area,
                price: r.price,
                lat,
                lng,
            };
        });
        this.logger.log(`PDF housing parse: ${rows.length} rows source=${mappingSource} cacheId=${cacheId.slice(0, 40)}`);
        return {
            rows,
            mapping: { region: null, rooms: null, area: null, price: null },
            mappingSource,
        };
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
        this.logger.log(`Excel mapping: source=${mappingSource} cacheId=${cacheId ?? bufferCacheKey(buffer).slice(0, 12)}`);
        const iRegion = indexForHeader(headers, mapping.region);
        const iRooms = indexForHeader(headers, mapping.rooms);
        const iArea = indexForHeader(headers, mapping.area);
        const iPrice = indexForHeader(headers, mapping.price);
        if (iRegion === undefined ||
            iRooms === undefined ||
            iArea === undefined ||
            iPrice === undefined) {
            throw new BadRequestException(`필수 열을 찾지 못했습니다. 매핑: ${JSON.stringify(mapping)} — 헤더: ${JSON.stringify(headers)}`);
        }
        const normalizeWithLlm = this.config.get('NORMALIZE_ADDRESS_WITH_LLM') === 'true';
        const geoConcurrency = Math.min(24, Math.max(1, Number(this.config.get('GEOCODE_CONCURRENCY')) || 8));
        const dataRowNumbers = [];
        sheet.eachRow((row, rowNumber) => {
            if (rowNumber === 1)
                return;
            dataRowNumbers.push(rowNumber);
        });
        const pending = [];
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
            pending.push({
                regionRaw,
                rooms: parseIntLoose(roomsRaw),
                area: parseNumberLoose(areaRaw),
                price: parseIntLoose(priceRaw),
            });
        }
        if (pending.length === 0) {
            throw new BadRequestException('데이터 행이 없습니다.');
        }
        const rows = await runWithConcurrency(pending, geoConcurrency, async (p, outIndex) => {
            const regionForGeo = normalizeWithLlm
                ? await this.aiService.normalizeAddress(p.regionRaw)
                : p.regionRaw;
            let lat;
            let lng;
            const geo = await this.geocodeService.geocode(regionForGeo);
            if (geo) {
                lat = geo.lat;
                lng = geo.lng;
            }
            else {
                const mock = mockLatLng(regionForGeo || p.regionRaw, outIndex);
                lat = mock.lat;
                lng = mock.lng;
            }
            return {
                region: p.regionRaw,
                rooms: p.rooms,
                area: p.area,
                price: p.price,
                lat,
                lng,
            };
        });
        return { rows, mapping, mappingSource };
    }
};
ExcelService = ExcelService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [AiService,
        GeocodeService,
        ConfigService])
], ExcelService);
export { ExcelService };
//# sourceMappingURL=excel.service.js.map