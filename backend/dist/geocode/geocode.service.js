var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var GeocodeService_1;
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
let GeocodeService = GeocodeService_1 = class GeocodeService {
    config;
    logger = new Logger(GeocodeService_1.name);
    cache = new Map();
    constructor(config) {
        this.config = config;
    }
    async geocode(address) {
        const q = address?.trim();
        if (!q)
            return null;
        const cacheKey = q;
        if (this.cache.has(cacheKey)) {
            return this.cache.get(cacheKey) ?? null;
        }
        const apiKey = this.config.get('KAKAO_API_KEY');
        if (!apiKey?.trim()) {
            this.logger.debug('KAKAO_API_KEY not set; geocode returns null');
            this.cache.set(cacheKey, null);
            return null;
        }
        try {
            const { data } = await axios.get('https://dapi.kakao.com/v2/local/search/address.json', {
                params: { query: q, size: 1 },
                headers: { Authorization: `KakaoAK ${apiKey}` },
                timeout: 15_000,
            });
            const doc = data.documents?.[0];
            if (!doc?.x || !doc?.y) {
                this.cache.set(cacheKey, null);
                return null;
            }
            const lng = Number.parseFloat(doc.x);
            const lat = Number.parseFloat(doc.y);
            if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
                this.cache.set(cacheKey, null);
                return null;
            }
            const result = { lat, lng };
            this.cache.set(cacheKey, result);
            return result;
        }
        catch (err) {
            const msg = err instanceof Error ? err.message : String(err);
            this.logger.warn(`Kakao geocode failed for "${q.slice(0, 40)}…": ${msg}`);
            this.cache.set(cacheKey, null);
            return null;
        }
    }
};
GeocodeService = GeocodeService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ConfigService])
], GeocodeService);
export { GeocodeService };
//# sourceMappingURL=geocode.service.js.map