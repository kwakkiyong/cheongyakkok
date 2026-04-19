import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { ExcelModule } from './excel/excel.module.js';
import { GeocodeModule } from './geocode/geocode.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    GeocodeModule,
    ExcelModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
