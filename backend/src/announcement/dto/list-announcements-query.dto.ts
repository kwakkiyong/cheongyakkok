import { IsIn, IsInt, IsOptional, IsString, Matches, Max, Min } from 'class-validator';
import { ANNOUNCEMENT_STATUSES } from '../../common/announcement-status.js';

export class ListAnnouncementsQueryDto {
  @IsOptional()
  @IsString()
  region?: string;

  @IsOptional()
  @IsString()
  @IsIn([...ANNOUNCEMENT_STATUSES])
  status?: string;

  @IsOptional()
  @IsString()
  @IsIn(['RENT', 'SALE'])
  listingType?: string;

  /** 공고명 부분 일치 */
  @IsOptional()
  @IsString()
  title?: string;

  /** 유형(noticeCategory) 부분 일치 — 저장값·제목 추론값 모두 반영 후 필터 */
  @IsOptional()
  @IsString()
  noticeCategory?: string;

  /** 게시일 시작 (YYYY-MM-DD), postedAt 없으면 createdAt으로 비교 */
  @IsOptional()
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  postedFrom?: string;

  /** 게시일 끝 (YYYY-MM-DD) */
  @IsOptional()
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  postedTo?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  page?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number;
}
