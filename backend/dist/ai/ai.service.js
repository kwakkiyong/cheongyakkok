var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var AiService_1;
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { createHash } from 'node:crypto';
const REGION_KEYS = [
    'region',
    '지역',
    '소재지',
    '시군구',
    '입지',
    'address',
    '위치',
];
const ROOM_KEYS = ['rooms', '방', '방수', '형', 'room', '구조'];
const AREA_KEYS = ['area', '면적', '전용', '전용면적', '㎡', 'm2', '전용㎡'];
const PRICE_KEYS = [
    'price',
    '금액',
    '임대료',
    '월세',
    '보증금',
    '분양가',
    '청약가',
];
function normalizeHeader(raw) {
    return raw
        .replace(/\u00a0/g, ' ')
        .replace(/\s+/g, '')
        .toLowerCase();
}
function matchesKey(normalizedHeader, keys) {
    return keys.some((k) => {
        const nk = normalizeHeader(k);
        return (normalizedHeader === nk ||
            normalizedHeader.includes(nk) ||
            nk.includes(normalizedHeader));
    });
}
function pickColumnIndices(headers) {
    const map = {};
    headers.forEach((h, idx) => {
        const n = normalizeHeader(h);
        if (!n)
            return;
        if (map.region === undefined && matchesKey(n, REGION_KEYS))
            map.region = idx;
        if (map.rooms === undefined && matchesKey(n, ROOM_KEYS))
            map.rooms = idx;
        if (map.area === undefined && matchesKey(n, AREA_KEYS))
            map.area = idx;
        if (map.price === undefined && matchesKey(n, PRICE_KEYS))
            map.price = idx;
    });
    return map;
}
function fallbackMapColumns(headers) {
    const idx = pickColumnIndices(headers);
    return {
        region: idx.region !== undefined ? headers[idx.region] : null,
        rooms: idx.rooms !== undefined ? headers[idx.rooms] : null,
        area: idx.area !== undefined ? headers[idx.area] : null,
        price: idx.price !== undefined ? headers[idx.price] : null,
    };
}
function isColumnMapping(v) {
    if (!v || typeof v !== 'object')
        return false;
    const o = v;
    const ok = (x) => x === null || typeof x === 'string';
    return ok(o.region) && ok(o.rooms) && ok(o.area) && ok(o.price);
}
function extractJsonObject(raw) {
    const trimmed = raw.trim();
    const fence = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
    const body = (fence?.[1] ?? trimmed).trim();
    return JSON.parse(body);
}
function mappingCacheKey(headers, sampleRows) {
    return createHash('sha256')
        .update(JSON.stringify({ headers, sampleRows }))
        .digest('hex');
}
let AiService = AiService_1 = class AiService {
    config;
    logger = new Logger(AiService_1.name);
    columnMappingCache = new Map();
    constructor(config) {
        this.config = config;
    }
    async mapColumns(headers, sampleRows) {
        const cacheKey = mappingCacheKey(headers, sampleRows);
        const hit = this.columnMappingCache.get(cacheKey);
        if (hit) {
            this.logger.log(`Column mapping (cache): ${JSON.stringify(hit.mapping)}`);
            return { mapping: hit.mapping, source: 'cache' };
        }
        const llmMapping = await this.mapColumnsWithLlm(headers, sampleRows);
        if (llmMapping) {
            this.columnMappingCache.set(cacheKey, {
                mapping: llmMapping,
                source: 'llm',
            });
            this.logger.log(`Column mapping (llm): ${JSON.stringify(llmMapping)}`);
            return { mapping: llmMapping, source: 'llm' };
        }
        const mapping = fallbackMapColumns(headers);
        this.columnMappingCache.set(cacheKey, { mapping, source: 'fallback' });
        this.logger.warn(`Column mapping (fallback): ${JSON.stringify(mapping)}`);
        return { mapping, source: 'fallback' };
    }
    buildMapColumnsPrompt(headers, sampleRows) {
        return `You are a data normalization assistant.

Your job is to map Excel column headers to standardized fields.

# Standard Fields
- region (address or location)
- rooms (number of rooms)
- area (size in m2)
- price (rent or deposit)

# Input
Headers:
${JSON.stringify(headers)}

Sample Rows:
${JSON.stringify(sampleRows)}

# Rules
- Return JSON only
- Match the most appropriate column
- If uncertain, return null
- Use original header names exactly

# Output format
{
  "region": "...",
  "rooms": "...",
  "area": "...",
  "price": "..."
}
`;
    }
    async mapColumnsWithLlm(headers, sampleRows) {
        const apiKey = this.config.get('OPENAI_API_KEY');
        if (!apiKey?.trim()) {
            this.logger.debug('OPENAI_API_KEY not set; skipping LLM column mapping');
            return null;
        }
        const baseUrl = (this.config.get('OPENAI_BASE_URL') ?? 'https://api.openai.com/v1').replace(/\/$/, '');
        const model = this.config.get('OPENAI_MODEL') ?? 'gpt-4o-mini';
        const userContent = this.buildMapColumnsPrompt(headers, sampleRows);
        try {
            const { data } = await axios.post(`${baseUrl}/chat/completions`, {
                model,
                messages: [
                    {
                        role: 'system',
                        content: 'You are a data normalization assistant. Reply with JSON only, no markdown.',
                    },
                    { role: 'user', content: userContent },
                ],
                temperature: 0,
            }, {
                headers: {
                    Authorization: `Bearer ${apiKey}`,
                    'Content-Type': 'application/json',
                },
                timeout: 90_000,
            });
            const raw = data.choices?.[0]?.message?.content;
            if (!raw?.trim())
                return null;
            const parsed = extractJsonObject(raw);
            if (!isColumnMapping(parsed))
                return null;
            return parsed;
        }
        catch (err) {
            const msg = err instanceof Error ? err.message : String(err);
            this.logger.warn(`LLM column mapping failed: ${msg}`);
            return null;
        }
    }
    async extractHousingRowsFromDocumentText(documentText) {
        const apiKey = this.config.get('OPENAI_API_KEY');
        if (!apiKey?.trim()) {
            this.logger.debug('OPENAI_API_KEY not set; cannot extract housing rows from PDF text');
            return { ok: false, reason: 'no_api_key' };
        }
        const baseUrl = (this.config.get('OPENAI_BASE_URL') ?? 'https://api.openai.com/v1').replace(/\/$/, '');
        const pdfModelEnv = this.config.get('OPENAI_PDF_MODEL')?.trim();
        const model = (pdfModelEnv && pdfModelEnv.length > 0
            ? pdfModelEnv
            : this.config.get('OPENAI_MODEL')) ?? 'gpt-4o-mini';
        const timeoutRaw = this.config.get('OPENAI_PDF_EXTRACT_TIMEOUT_MS');
        const timeoutMs = Math.min(900_000, Math.max(30_000, Number(timeoutRaw) || 300_000));
        const chunkLinesRaw = this.config.get('OPENAI_PDF_CHUNK_LINES');
        const maxLinesPerChunk = Math.min(120, Math.max(8, Number(chunkLinesRaw) || 64));
        const concRaw = this.config.get('OPENAI_PDF_CHUNK_CONCURRENCY');
        const concurrency = Math.min(8, Math.max(1, Number(concRaw) || 5));
        const chunks = this.splitDocumentTextForPdfExtraction(documentText, maxLinesPerChunk);
        this.logger.log(`PDF LLM extraction: ${chunks.length} chunk(s), ~${maxLinesPerChunk} data lines/chunk, concurrency=${concurrency}`);
        const merged = [];
        const seen = new Set();
        let sawTimeout = false;
        let sawNetwork = false;
        let sawBad = false;
        const multiChunk = chunks.length > 1;
        for (let batchStart = 0; batchStart < chunks.length; batchStart += concurrency) {
            const batchEnd = Math.min(batchStart + concurrency, chunks.length);
            const batchIndexes = Array.from({ length: batchEnd - batchStart }, (_, k) => batchStart + k);
            const batchResults = await Promise.all(batchIndexes.map(async (i) => {
                const t0 = Date.now();
                const userContent = this.buildPdfHousingUserMessage(chunks[i], multiChunk);
                const res = await this.requestLlmHousingRows(userContent, apiKey, baseUrl, model, timeoutMs);
                const ms = Date.now() - t0;
                if (res.ok) {
                    this.logger.log(`PDF LLM chunk ${i + 1}/${chunks.length} ok in ${ms}ms (${res.rows.length} rows)`);
                }
                return { i, res, ms };
            }));
            for (const { i, res } of batchResults) {
                if (res.ok) {
                    for (const r of res.rows) {
                        const key = `${r.region}\0${r.area}\0${r.rooms}`;
                        if (seen.has(key))
                            continue;
                        seen.add(key);
                        merged.push(r);
                    }
                }
                else {
                    if (res.reason === 'timeout')
                        sawTimeout = true;
                    else if (res.reason === 'network')
                        sawNetwork = true;
                    else
                        sawBad = true;
                    this.logger.warn(`PDF LLM chunk ${i + 1}/${chunks.length} failed: ${res.reason}`);
                }
            }
        }
        if (merged.length > 0)
            return { ok: true, rows: merged };
        if (sawTimeout)
            return { ok: false, reason: 'timeout' };
        if (sawNetwork)
            return { ok: false, reason: 'network' };
        return { ok: false, reason: sawBad ? 'bad_response' : 'empty' };
    }
    splitDocumentTextForPdfExtraction(documentText, maxLinesPerChunk) {
        const capped = documentText.length > 200_000
            ? `${documentText.slice(0, 200_000)}\n\n[…원문 상한 생략]`
            : documentText;
        const lines = capped
            .split(/\n/)
            .map((l) => l.trim())
            .filter(Boolean);
        if (lines.length === 0)
            return [];
        if (capped.length < 12_000 &&
            lines.length <= maxLinesPerChunk) {
            return [capped];
        }
        const firstDataIdx = lines.findIndex((l) => /^\d+[\s.);、]/u.test(l));
        let preamble = '';
        let bodyLines;
        if (firstDataIdx > 0) {
            preamble = lines.slice(0, firstDataIdx).join('\n');
            bodyLines = lines.slice(firstDataIdx);
        }
        else {
            bodyLines = lines;
        }
        const chunks = [];
        for (let i = 0; i < bodyLines.length; i += maxLinesPerChunk) {
            const slice = bodyLines.slice(i, i + maxLinesPerChunk);
            const chunkRaw = [preamble, ...slice].filter((s) => s.length > 0).join('\n');
            const piece = chunkRaw.length > 90_000
                ? `${chunkRaw.slice(0, 90_000)}\n\n[…청크 길이 생략]`
                : chunkRaw;
            chunks.push(piece);
        }
        return chunks.length > 0 ? chunks : [capped];
    }
    buildPdfHousingUserMessage(body, isPartialDocument) {
        const partialNote = isPartialDocument
            ? `\n(이 텍스트는 긴 목록의 일부 구간일 수 있습니다. 상단에 붙은 표 헤더·안내가 있으면 참고하고, 이 구간에 나타난 세대 행만 추출하세요.)\n`
            : '';
        return `다음은 한국 청약·임대·공급 주택 목록에서 추출한 원문입니다. 표가 깨져 있거나 열 제목·순서가 파일마다 달라도, 헤더와 각 행을 읽고 세대마다 하나의 객체로만 JSON 배열을 출력하세요.${partialNote}

규칙:
- 열 이름은 문서마다 다릅니다. 주소·소재지·입지·지번 등 위치에 해당하는 칸 → region (한 문자열)
- 전용면적·공급면적 등 ㎡에 해당하는 숫자 → area (숫자)
- 방 개수·유형(원룸형 등)에서 추론 → rooms (정수, 원룸·원룸형이면 1, 없으면 0)
- 임대료·월세·보증금·분양가·청약가 등이 있으면 price (원 단위 정수, 콤마 제거). 해당 정보가 없으면 0
- 확실한 세대 행만 포함. JSON 배열만, 설명·마크다운 금지

원문:
---
${body}
---

출력 예: [{"region":"…","rooms":2,"area":59.5,"price":0}]`;
    }
    async requestLlmHousingRows(userContent, apiKey, baseUrl, model, timeoutMs) {
        try {
            const { data } = await axios.post(`${baseUrl}/chat/completions`, {
                model,
                messages: [
                    {
                        role: 'system',
                        content: 'You extract housing supply rows as JSON array only. No markdown.',
                    },
                    { role: 'user', content: userContent },
                ],
                temperature: 0,
            }, {
                headers: {
                    Authorization: `Bearer ${apiKey}`,
                    'Content-Type': 'application/json',
                },
                timeout: timeoutMs,
            });
            const raw = data.choices?.[0]?.message?.content;
            if (!raw?.trim())
                return { ok: false, reason: 'bad_response' };
            const parsed = extractJsonObject(raw);
            if (!Array.isArray(parsed))
                return { ok: false, reason: 'bad_response' };
            const out = [];
            for (const item of parsed) {
                if (!item || typeof item !== 'object')
                    continue;
                const o = item;
                const region = String(o.region ?? '').trim();
                if (!region)
                    continue;
                const rooms = Math.round(Number(o.rooms));
                const area = Number(o.area);
                const priceRaw = Number(o.price);
                const price = Number.isFinite(priceRaw)
                    ? Math.max(0, Math.round(priceRaw))
                    : 0;
                if (!Number.isFinite(area))
                    continue;
                out.push({
                    region,
                    rooms: Number.isFinite(rooms) ? Math.max(0, rooms) : 0,
                    area,
                    price,
                });
            }
            return out.length ? { ok: true, rows: out } : { ok: false, reason: 'empty' };
        }
        catch (err) {
            const msg = err instanceof Error ? err.message : String(err);
            this.logger.warn(`LLM housing row extraction failed: ${msg}`);
            if (axios.isAxiosError(err)) {
                if (err.code === 'ECONNABORTED' ||
                    msg.toLowerCase().includes('timeout')) {
                    return { ok: false, reason: 'timeout' };
                }
                return { ok: false, reason: 'network' };
            }
            return { ok: false, reason: 'bad_response' };
        }
    }
    async normalizeAddress(address) {
        const trimmed = address?.trim();
        if (!trimmed)
            return '';
        const apiKey = this.config.get('OPENAI_API_KEY');
        if (!apiKey?.trim())
            return trimmed;
        const baseUrl = (this.config.get('OPENAI_BASE_URL') ?? 'https://api.openai.com/v1').replace(/\/$/, '');
        const model = this.config.get('OPENAI_MODEL') ?? 'gpt-4o-mini';
        const userContent = `Normalize this into a full Korean address:

Input: "${trimmed}"

Return only the corrected address.`;
        try {
            const { data } = await axios.post(`${baseUrl}/chat/completions`, {
                model,
                messages: [
                    {
                        role: 'system',
                        content: 'You normalize Korean addresses. Reply with a single address line only, no quotes or explanation.',
                    },
                    { role: 'user', content: userContent },
                ],
                temperature: 0,
            }, {
                headers: {
                    Authorization: `Bearer ${apiKey}`,
                    'Content-Type': 'application/json',
                },
                timeout: 60_000,
            });
            const out = data.choices?.[0]?.message?.content?.trim();
            return out && out.length > 0 ? out : trimmed;
        }
        catch (err) {
            const msg = err instanceof Error ? err.message : String(err);
            this.logger.warn(`LLM address normalization failed: ${msg}`);
            return trimmed;
        }
    }
};
AiService = AiService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ConfigService])
], AiService);
export { AiService };
//# sourceMappingURL=ai.service.js.map