import { ExcelService } from './excel.service.js';
export declare class ExcelController {
    private readonly excelService;
    constructor(excelService: ExcelService);
    parseHousing(file: Express.Multer.File | undefined): Promise<import("./excel.service.js").ParseHousingResult>;
}
