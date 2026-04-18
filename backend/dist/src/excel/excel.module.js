var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { AiModule } from '../ai/ai.module.js';
import { GeocodeModule } from '../geocode/geocode.module.js';
import { ExcelController } from './excel.controller.js';
import { ExcelService } from './excel.service.js';
let ExcelModule = class ExcelModule {
};
ExcelModule = __decorate([
    Module({
        imports: [AiModule, GeocodeModule],
        controllers: [ExcelController],
        providers: [ExcelService],
    })
], ExcelModule);
export { ExcelModule };
//# sourceMappingURL=excel.module.js.map