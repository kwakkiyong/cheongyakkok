import { ExcelService } from './excel.service.js';
import { UploadExcelDto } from './dto/upload-excel.dto.js';
export declare class ExcelController {
    private readonly excelService;
    constructor(excelService: ExcelService);
    parseHousingExcel(file: Express.Multer.File | undefined): Promise<import("./excel.service.js").ParseHousingExcelResult>;
    uploadExcel(file: Express.Multer.File | undefined, body: UploadExcelDto): Promise<{
        count: number;
    }>;
}
