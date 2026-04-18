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
import { Controller, HttpCode, Post, UnauthorizedException, Headers, } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NoticeIngestService } from './notice-ingest.service.js';
let IngestController = class IngestController {
    ingest;
    config;
    constructor(ingest, config) {
        this.ingest = ingest;
        this.config = config;
    }
    async syncNotices(secretHeader) {
        const expected = this.config.get('INGEST_SECRET')?.trim();
        if (expected && secretHeader !== expected) {
            throw new UnauthorizedException('유효하지 않은 수집 시크릿입니다.');
        }
        return this.ingest.syncAll();
    }
};
__decorate([
    Post('notices/sync'),
    HttpCode(200),
    __param(0, Headers('x-ingest-secret')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], IngestController.prototype, "syncNotices", null);
IngestController = __decorate([
    Controller('ingest'),
    __metadata("design:paramtypes", [NoticeIngestService,
        ConfigService])
], IngestController);
export { IngestController };
//# sourceMappingURL=ingest.controller.js.map