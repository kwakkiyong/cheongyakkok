import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { AnnouncementModule } from './announcement/announcement.module.js';
import { ExcelModule } from './excel/excel.module.js';
import { GeocodeModule } from './geocode/geocode.module.js';
import { HouseModule } from './house/house.module.js';
import { IngestModule } from './ingest/ingest.module.js';
import { PrismaModule } from './prisma/prisma.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    GeocodeModule,
    AnnouncementModule,
    ExcelModule,
    HouseModule,
    IngestModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
