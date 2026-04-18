import { GeocodeBodyDto } from './dto/geocode-body.dto.js';
import { GeocodeService } from './geocode.service.js';
export declare class GeocodeController {
    private readonly geocodeService;
    constructor(geocodeService: GeocodeService);
    geocode(body: GeocodeBodyDto): Promise<{
        lat: number;
        lng: number;
    }>;
}
