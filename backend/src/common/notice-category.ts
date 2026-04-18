/**
 * LH 공고명/표 셀에서 부분 일치로 매핑하는 공급 유형 (needle 길이 긴 것이 위에 와야 함).
 * 크롤러 evaluate에 JSON으로 전달합니다.
 */
export const LH_NOTICE_TYPE_PATTERNS: readonly {
  needle: string;
  label: string;
}[] = [
  { needle: '신축다세대매입임대', label: '매입임대' },
  { needle: '통합공공임대(신혼희망)', label: '통합공공임대' },
  { needle: '행복주택(신혼희망)', label: '행복주택' },
  { needle: '공공분양(신혼희망)', label: '분양주택' },
  { needle: '신혼희망타운', label: '신혼희망타운' },
  { needle: '공공지원민간임대', label: '공공지원민간임대' },
  { needle: '통합공공임대', label: '통합공공임대' },
  { needle: '장기전세', label: '장기전세' },
  { needle: '전세임대', label: '전세임대' },
  { needle: '영구임대', label: '영구임대' },
  { needle: '국민임대', label: '국민임대' },
  { needle: '행복주택', label: '행복주택' },
  { needle: '매입임대', label: '매입임대' },
  { needle: '6년 공공임대', label: '공공임대' },
  { needle: '집주인임대', label: '집주인임대' },
  { needle: '공공임대', label: '공공임대' },
  { needle: '이익공유', label: '분양주택' },
  { needle: '분양주택', label: '분양주택' },
] as const;

/** 목록·필터 등 단순 키워드 순서 (긴 것 우선) */
export const NOTICE_CATEGORY_KEYWORDS: readonly string[] =
  LH_NOTICE_TYPE_PATTERNS.map((p) => p.label).filter(
    (v, i, a) => a.indexOf(v) === i,
  );

export function inferNoticeCategoryFromTitle(title: string): string | null {
  const t = title?.trim();
  if (!t) return null;
  for (const { needle, label } of LH_NOTICE_TYPE_PATTERNS) {
    if (t.includes(needle)) return label;
  }
  return null;
}
