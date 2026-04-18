import {
  BadRequestException,
  Body,
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ExcelService } from './excel.service.js';
import { UploadExcelDto } from './dto/upload-excel.dto.js';

@Controller()
export class ExcelController {
  constructor(private readonly excelService: ExcelService) {}

  /**
   * DB 저장 없이 LLM 컬럼 매핑 + 카카오 지오코딩(또는 폴백) 결과만 반환합니다.
   * 예: curl -F "file=@sample.xlsx" http://localhost:3000/parse-housing-excel
   */
  @Post('parse-housing-excel')
  @UseInterceptors(FileInterceptor('file'))
  async parseHousingExcel(
    @UploadedFile() file: Express.Multer.File | undefined,
  ) {
    if (!file?.buffer?.length) {
      throw new BadRequestException('Excel 파일(file)이 필요합니다.');
    }
    return this.excelService.parseHousingFromBuffer(
      file.buffer,
      file.originalname,
    );
  }

  @Post('upload-excel')
  @UseInterceptors(FileInterceptor('file'))
  async uploadExcel(
    @UploadedFile() file: Express.Multer.File | undefined,
    @Body() body: UploadExcelDto,
  ) {
    if (!file?.buffer?.length) {
      throw new BadRequestException('Excel 파일(file)이 필요합니다.');
    }
    return this.excelService.parseAndPersist(body.announcementId, file.buffer);
  }
}
