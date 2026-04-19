import {
  BadRequestException,
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ExcelService } from './excel.service.js';

@Controller()
export class ExcelController {
  constructor(private readonly excelService: ExcelService) {}

  /**
   * 공고 주택 목록 파일(.pdf, .xlsx) 업로드 → 파싱·지오코딩 후 세대 배열 반환 (DB 저장 없음)
   */
  @Post('parse-housing')
  @UseInterceptors(FileInterceptor('file'))
  async parseHousing(
    @UploadedFile() file: Express.Multer.File | undefined,
  ) {
    if (!file?.buffer?.length) {
      throw new BadRequestException('파일(file)이 필요합니다.');
    }
    return this.excelService.parseHousingFile(
      file.buffer,
      file.originalname ?? 'upload',
    );
  }
}
