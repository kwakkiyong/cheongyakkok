import { IsUUID } from 'class-validator';

export class UploadExcelDto {
  @IsUUID()
  announcementId!: string;
}
