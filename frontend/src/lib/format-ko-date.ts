/** ISO 날짜 문자열 → 로컬 표시, 없거나 파싱 실패 시 대체 문구 */
export function formatKoDate(
  iso: string | null | undefined,
  empty = '—',
): string {
  if (iso == null || !String(iso).trim()) return empty
  try {
    const d = new Date(String(iso))
    if (Number.isNaN(d.getTime())) return empty
    return d.toLocaleDateString('ko-KR')
  } catch {
    return empty
  }
}
