/** 크롤/클라이언트에서 넘어온 날짜 문자열 → DB용 Date (실패 시 null) */
export function parseStoredDate(s: string | null | undefined): Date | null {
  if (s == null || !String(s).trim()) return null;
  const d = new Date(String(s).trim());
  return Number.isNaN(d.getTime()) ? null : d;
}
