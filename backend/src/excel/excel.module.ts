import { Module } from '@nestjs/common';
import { AiModule } from '../ai/ai.module.js';
import { GeocodeModule } from '../geocode/geocode.module.js';
import { ExcelController } from './excel.controller.js';
import { ExcelService } from './excel.service.js';

@Module({
  imports: [AiModule, GeocodeModule],
  controllers: [ExcelController],
  providers: [ExcelService],
})
export class ExcelModule {}
