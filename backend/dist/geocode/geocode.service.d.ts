import { ConfigService } from '@nestjs/config';
export type GeocodeResult = {
    lat: number;
    lng: number;
} | null;
export declare class GeocodeService {
    private readonly config;
    private readonly logger;
    private readonly cache;
    constructor(config: ConfigService);
    geocode(address: string): Promise<GeocodeResult>;
}
