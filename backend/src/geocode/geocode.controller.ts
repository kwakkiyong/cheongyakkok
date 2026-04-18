import { Body, Controller, NotFoundException, Post } from '@nestjs/common';
import { GeocodeBodyDto } from './dto/geocode-body.dto.js';
import { GeocodeService } from './geocode.service.js';

@Controller()
export class GeocodeController {
  constructor(private readonly geocodeService: GeocodeService) {}

  @Post('geocode')
  async geocode(@Body() body: GeocodeBodyDto) {
    const result = await this.geocodeService.geocode(body.address);
    if (!result) {
      throw new NotFoundException(
        '해당 주소의 좌표를 찾지 못했습니다. 주소를 확인하거나 KAKAO_API_KEY 설정을 확인하세요.',
      );
    }
    return { lat: result.lat, lng: result.lng };
  }
}
