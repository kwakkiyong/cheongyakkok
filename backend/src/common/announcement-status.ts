/** LH 목록·API에서 쓰는 공고 진행 상태(한글 고정값) */
export const ANNOUNCEMENT_STATUSES = [
  '공고중',
  '접수중',
  '접수마감',
  '정정공고중',
] as const;

export type AnnouncementStatusKo = (typeof ANNOUNCEMENT_STATUSES)[number];

const ALLOWED = new Set<string>(ANNOUNCEMENT_STATUSES);

const LEGACY_EN: Record<string, AnnouncementStatusKo> = {
  OPEN: '공고중',
  APPLYING: '접수중',
  CLOSED: '접수마감',
};

export function normalizeAnnouncementStatus(
  s: string | undefined | null,
): AnnouncementStatusKo {
  const t = (s ?? '').trim();
  if (ALLOWED.has(t)) return t as AnnouncementStatusKo;
  const mapped = LEGACY_EN[t];
  if (mapped) return mapped;
  return '공고중';
}
