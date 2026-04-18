var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, NotFoundException, Post } from '@nestjs/common';
import { GeocodeBodyDto } from './dto/geocode-body.dto.js';
import { GeocodeService } from './geocode.service.js';
let GeocodeController = class GeocodeController {
    geocodeService;
    constructor(geocodeService) {
        this.geocodeService = geocodeService;
    }
    async geocode(body) {
        const result = await this.geocodeService.geocode(body.address);
        if (!result) {
            throw new NotFoundException('해당 주소의 좌표를 찾지 못했습니다. 주소를 확인하거나 KAKAO_API_KEY 설정을 확인하세요.');
        }
        return { lat: result.lat, lng: result.lng };
    }
};
__decorate([
    Post('geocode'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GeocodeBodyDto]),
    __metadata("design:returntype", Promise)
], GeocodeController.prototype, "geocode", null);
GeocodeController = __decorate([
    Controller(),
    __metadata("design:paramtypes", [GeocodeService])
], GeocodeController);
export { GeocodeController };
//# sourceMappingURL=geocode.controller.js.map