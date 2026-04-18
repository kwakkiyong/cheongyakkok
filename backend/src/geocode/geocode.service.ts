import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

export type GeocodeResult = { lat: number; lng: number } | null;

type KakaoAddressResponse = {
  documents?: Array<{ x?: string; y?: string }>;
};

@Injectable()
export class GeocodeService {
  private readonly logger = new Logger(GeocodeService.name);
  private readonly cache = new Map<string, GeocodeResult>();

  constructor(private readonly config: ConfigService) {}

  /**
   * Kakao Local API — address → lat/lng. Returns null if not found or API unavailable.
   */
  async geocode(address: string): Promise<GeocodeResult> {
    const q = address?.trim();
    if (!q) return null;

    const cacheKey = q;
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey) ?? null;
    }

    const apiKey = this.config.get<string>('KAKAO_API_KEY');
    if (!apiKey?.trim()) {
      this.logger.debug('KAKAO_API_KEY not set; geocode returns null');
      this.cache.set(cacheKey, null);
      return null;
    }

    try {
      const { data } = await axios.get<KakaoAddressResponse>(
        'https://dapi.kakao.com/v2/local/search/address.json',
        {
          params: { query: q, size: 1 },
          headers: { Authorization: `KakaoAK ${apiKey}` },
          timeout: 15_000,
        },
      );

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

      const result: GeocodeResult = { lat, lng };
      this.cache.set(cacheKey, result);
      return result;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      this.logger.warn(`Kakao geocode failed for "${q.slice(0, 40)}…": ${msg}`);
      this.cache.set(cacheKey, null);
      return null;
    }
  }
}
