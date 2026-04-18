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
import { BadRequestException, Body, Controller, Post, UploadedFile, UseInterceptors, } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ExcelService } from './excel.service.js';
import { UploadExcelDto } from './dto/upload-excel.dto.js';
let ExcelController = class ExcelController {
    excelService;
    constructor(excelService) {
        this.excelService = excelService;
    }
    async parseHousingExcel(file) {
        if (!file?.buffer?.length) {
            throw new BadRequestException('Excel 파일(file)이 필요합니다.');
        }
        return this.excelService.parseHousingFromBuffer(file.buffer, file.originalname);
    }
    async uploadExcel(file, body) {
        if (!file?.buffer?.length) {
            throw new BadRequestException('Excel 파일(file)이 필요합니다.');
        }
        return this.excelService.parseAndPersist(body.announcementId, file.buffer);
    }
};
__decorate([
    Post('parse-housing-excel'),
    UseInterceptors(FileInterceptor('file')),
    __param(0, UploadedFile()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ExcelController.prototype, "parseHousingExcel", null);
__decorate([
    Post('upload-excel'),
    UseInterceptors(FileInterceptor('file')),
    __param(0, UploadedFile()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, UploadExcelDto]),
    __metadata("design:returntype", Promise)
], ExcelController.prototype, "uploadExcel", null);
ExcelController = __decorate([
    Controller(),
    __metadata("design:paramtypes", [ExcelService])
], ExcelController);
export { ExcelController };
//# sourceMappingURL=excel.controller.js.map