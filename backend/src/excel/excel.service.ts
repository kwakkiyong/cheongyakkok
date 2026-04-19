import {
  BadRequestException,
  Injectable,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import ExcelJS from 'exceljs';
import { createHash } from 'node:crypto';
import { readFile as readFileFs } from 'node:fs/promises';
import { PDFParse } from 'pdf-parse';
import { AiService } from '../ai/ai.service.js';
import type {
  ColumnMapping,
  ColumnMappingSource,
  HousingRowFromLlm,
} from '../ai/ai.types.js';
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

function stripCell(value: unknown): string {
  if (value === null || value === undefined) return '';
  if (typeof value === 'string') return value.trim();
  if (typeof value === 'number' || typeof value === 'boolean') {
    return String(value);
  }
  if (typeof value === 'bigint') return value.toString();
  if (value instanceof Date) return value.toISOString();
  if (typeof value === 'object') {
    const o = value as {
      text?: unknown;
      richText?: Array<{ text?: string }>;
    };
    if (typeof o.text === 'string') return o.text.trim();
    if (Array.isArray(o.richText)) {
      return o.richText
        .map((p) => p.text ?? '')
        .join('')
        .trim();
    }
  }
  return '';
}

function parseNumberLoose(raw: string): number {
  const cleaned = raw.replace(/,/g, '').replace(/원/g, '').trim();
  const match = cleaned.match(/-?\d+(\.\d+)?/);
  if (!match) return 0;
  return Number(match[0]);
}

function parseIntLoose(raw: string): number {
  return Math.round(parseNumberLoose(raw));
}

function mockLatLng(
  region: string,
  rowIndex: number,
): { lat: number; lng: number } {
  let hash = 0;
  for (let i = 0; i < region.length; i++) {
    hash = (hash + region.charCodeAt(i) * (i + 1)) % 997;
  }
  const lat = 37.55 + (hash % 50) / 500 + rowIndex * 0.0005;
  const lng = 126.95 + ((hash * 7) % 40) / 500 + rowIndex * 0.0003;
  return { lat, lng };
}

function indexForHeader(
  headers: string[],
  headerName: string | null,
): number | undefined {
  if (!headerName) return undefined;
  const exact = headers.findIndex((h) => h === headerName);
  if (exact >= 0) return exact;
  const t = headerName.trim();
  const trimMatch = headers.findIndex((h) => h.trim() === t);
  if (trimMatch >= 0) return trimMatch;
  return undefined;
}

function rowToRecord(
  headers: string[],
  row: ExcelJS.Row,
): Record<string, unknown> {
  const o: Record<string, unknown> = {};
  headers.forEach((h, i) => {
    if (!stripCell(h)) return;
    o[h] = stripCell(row.getCell(i + 1).value);
  });
  return o;
}

function bufferCacheKey(buffer: Buffer): string {
  return createHash('sha256').update(buffer).digest('hex');
}

/** 동시 실행 수를 제한한 병렬 처리(순서 유지). 지오코딩 등 대량 HTTP에 사용 */
async function runWithConcurrency<T, R>(
  items: readonly T[],
  concurrency: number,
  worker: (item: T, index: number) => Promise<R>,
): Promise<R[]> {
  if (items.length === 0) return [];
  const results: R[] = [];
  results.length = items.length;
  let next = 0;
  const limit = Math.max(1, Math.min(concurrency, items.length));

  const run = async () => {
    for (;;) {
      const i = next++;
      if (i >= items.length) return;
      results[i] = await worker(items[i]!, i);
    }
  };

  await Promise.all(Array.from({ length: limit }, () => run()));
  return results;
}

async function pdfBufferToText(buffer: Buffer): Promise<string> {
  const parser = new PDFParse({ data: new Uint8Array(buffer) });
  try {
    const tr = await parser.getText();
    return (tr.text ?? '').trim();
  } finally {
    await parser.destroy();
  }
}

@Injectable()
export class ExcelService {
  private readonly logger = new Logger(ExcelService.name);

  constructor(
    private readonly aiService: AiService,
    private readonly geocodeService: GeocodeService,
    private readonly config: ConfigService,
  ) {}

  async parseHousingExcel(filePath: string): Promise<ParseHousingResult> {
    const buf = await readFileFs(filePath);
    return this.parseHousingFile(buf, filePath);
  }

  /**
   * .xlsx / .xls(바이너리는 xlsx 로드 시도) / .pdf
   */
  async parseHousingFile(
    buffer: Buffer,
    originalname: string,
  ): Promise<ParseHousingResult> {
    const lower = (originalname ?? 'file').toLowerCase();
    if (lower.endsWith('.pdf')) {
      return this.parseHousingFromPdfBuffer(buffer, originalname);
    }
    if (
      lower.endsWith('.xlsx') ||
      lower.endsWith('.xls') ||
      lower.endsWith('.csv')
    ) {
      return this.parseHousingFromBuffer(buffer, originalname);
    }
    throw new BadRequestException(
      '지원 형식: .pdf, .xlsx, .xls (엑셀은 Office 2007+ .xlsx 권장)',
    );
  }

  private async parseHousingFromPdfBuffer(
    buffer: Buffer,
    cacheId: string,
  ): Promise<ParseHousingResult> {
    let text: string;
    try {
      text = await pdfBufferToText(buffer);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      this.logger.warn(`PDF 텍스트 추출 실패: ${msg}`);
      throw new BadRequestException(
        'PDF를 읽지 못했습니다. 텍스트 포함 PDF인지 확인해 주세요.',
      );
    }
    if (text.length < 15) {
      throw new BadRequestException(
        'PDF에서 텍스트를 거의 읽지 못했습니다. 텍스트가 포함된 PDF인지 확인해 주세요.',
      );
    }

    const extracted = await this.aiService.extractHousingRowsFromDocumentText(
      text,
    );
    if (!extracted.ok) {
      const hints =
        '가능하면 공고에서 받은 .xlsx를 사용하거나, PDF 용량·페이지를 줄여 다시 시도해 주세요.';
      const msg = (() => {
        switch (extracted.reason) {
          case 'no_api_key':
            return `PDF 세대 추출에는 LLM이 필요합니다. 서버에 OPENAI_API_KEY를 설정해 주세요. ${hints}`;
          case 'timeout':
            return (
              'LLM 응답이 제한 시간 안에 오지 않았습니다. ' +
              'OPENAI_PDF_EXTRACT_TIMEOUT_MS를 늘리거나, OPENAI_PDF_CHUNK_CONCURRENCY(동시 청크 수)를 조정하거나, OPENAI_PDF_CHUNK_LINES를 줄이면 청크당 부담이 줄어듭니다. ' +
              `OPENAI_PDF_MODEL에 더 빠른 모델을 쓰는 것도 도움이 됩니다. ${hints}`
            );
          case 'network':
            return (
              'LLM API에 연결하지 못했습니다. OPENAI_BASE_URL·네트워크·방화벽을 확인해 주세요. ' +
              hints
            );
          case 'bad_response':
          case 'empty':
          default:
            return (
              'PDF에서 세대 목록을 해석하지 못했습니다. 원문 표 형식이 복잡하거나 스캔 PDF일 수 있습니다. ' +
              hints
            );
        }
      })();
      throw new BadRequestException(msg);
    }
    return this.finishPdfRows(extracted.rows, cacheId, 'pdf-llm');
  }

  /** PDF에서 나온 세대 배열 → (선택) 주소 정규화·지오코딩 */
  private async finishPdfRows(
    rawRows: HousingRowFromLlm[],
    cacheId: string,
    mappingSource: ColumnMappingSource,
  ): Promise<ParseHousingResult> {
    const normalizeWithLlm =
      this.config.get<string>('NORMALIZE_ADDRESS_WITH_LLM') === 'true';

    const geoConcurrency = Math.min(
      24,
      Math.max(1, Number(this.config.get<string>('GEOCODE_CONCURRENCY')) || 8),
    );

    const pending = rawRows.filter((r) => r.region?.trim());
    if (pending.length === 0) {
      throw new BadRequestException('유효한 세대 행이 없습니다.');
    }

    const rows = await runWithConcurrency(
      pending,
      geoConcurrency,
      async (r, outIndex) => {
        const regionRaw = r.region!.trim();

        const regionForGeo = normalizeWithLlm
          ? await this.aiService.normalizeAddress(regionRaw)
          : regionRaw;

        let lat: number;
        let lng: number;
        const geo = await this.geocodeService.geocode(regionForGeo);
        if (geo) {
          lat = geo.lat;
          lng = geo.lng;
        } else {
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
      },
    );

    this.logger.log(
      `PDF housing parse: ${rows.length} rows source=${mappingSource} cacheId=${cacheId.slice(0, 40)}`,
    );

    return {
      rows,
      mapping: { region: null, rooms: null, area: null, price: null },
      mappingSource,
    };
  }

  /**
   * 첫 워크시트: 헤더 + 샘플 → 매핑 → 좌표 보강.
   */
  async parseHousingFromBuffer(
    buffer: Buffer,
    cacheId?: string,
  ): Promise<ParseHousingResult> {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.load(buffer as unknown as ExcelJS.Buffer);
    const sheet = workbook.worksheets[0];
    if (!sheet) {
      throw new BadRequestException('워크시트가 비어 있습니다.');
    }

    const headerRow = sheet.getRow(1);
    const colCount =
      sheet.actualColumnCount || sheet.columnCount || headerRow.cellCount;
    const headers: string[] = [];
    for (let c = 1; c <= colCount; c++) {
      headers[c - 1] = stripCell(headerRow.getCell(c).value);
    }

    const sampleRecords: Record<string, unknown>[] = [];
    const lastRow = sheet.rowCount ?? 0;
    if (lastRow >= 2) {
      sampleRecords.push(rowToRecord(headers, sheet.getRow(2)));
    }
    if (lastRow >= 3) {
      sampleRecords.push(rowToRecord(headers, sheet.getRow(3)));
    }

    const { mapping, source: mappingSource } = await this.aiService.mapColumns(
      headers,
      sampleRecords,
    );

    this.logger.log(
      `Excel mapping: source=${mappingSource} cacheId=${cacheId ?? bufferCacheKey(buffer).slice(0, 12)}`,
    );

    const iRegion = indexForHeader(headers, mapping.region);
    const iRooms = indexForHeader(headers, mapping.rooms);
    const iArea = indexForHeader(headers, mapping.area);
    const iPrice = indexForHeader(headers, mapping.price);

    if (
      iRegion === undefined ||
      iRooms === undefined ||
      iArea === undefined ||
      iPrice === undefined
    ) {
      throw new BadRequestException(
        `필수 열을 찾지 못했습니다. 매핑: ${JSON.stringify(mapping)} — 헤더: ${JSON.stringify(headers)}`,
      );
    }

    const normalizeWithLlm =
      this.config.get<string>('NORMALIZE_ADDRESS_WITH_LLM') === 'true';

    const geoConcurrency = Math.min(
      24,
      Math.max(1, Number(this.config.get<string>('GEOCODE_CONCURRENCY')) || 8),
    );

    const dataRowNumbers: number[] = [];
    sheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) return;
      dataRowNumbers.push(rowNumber);
    });

    type SheetRow = {
      regionRaw: string;
      rooms: number;
      area: number;
      price: number;
    };
    const pending: SheetRow[] = [];

    for (const rowNumber of dataRowNumbers) {
      const row = sheet.getRow(rowNumber);
      const regionRaw = stripCell(row.getCell(iRegion + 1).value);
      const roomsRaw = stripCell(row.getCell(iRooms + 1).value);
      const areaRaw = stripCell(row.getCell(iArea + 1).value);
      const priceRaw = stripCell(row.getCell(iPrice + 1).value);

      if (!regionRaw && !roomsRaw && !areaRaw && !priceRaw) continue;

      if (!regionRaw) {
        throw new BadRequestException(
          `${rowNumber}행: 지역(주소) 값이 비어 있습니다.`,
        );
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

    const rows = await runWithConcurrency(
      pending,
      geoConcurrency,
      async (p, outIndex) => {
        const regionForGeo = normalizeWithLlm
          ? await this.aiService.normalizeAddress(p.regionRaw)
          : p.regionRaw;

        let lat: number;
        let lng: number;
        const geo = await this.geocodeService.geocode(regionForGeo);
        if (geo) {
          lat = geo.lat;
          lng = geo.lng;
        } else {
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
      },
    );

    return { rows, mapping, mappingSource };
  }
}
