/** 크롤러가 수집하는 메타만 (원문 링크 유지, 파일 미러링 없음) */
export type CrawledNotice = {
  source: 'LH';
  title: string;
  url: string;
  region: string;
  status: string;
  listingType: string;
  /** 행복주택·매입임대 등 (표 셀 또는 제목에서 추출) */
  noticeCategory?: string | null;
  /** YYYY-MM-DD 또는 ISO */
  postedAt?: string | null;
  applyEndAt?: string | null;
};

export type CrawlSourceStats = {
  collected: number;
  errors: number;
};
