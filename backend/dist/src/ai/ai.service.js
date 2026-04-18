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