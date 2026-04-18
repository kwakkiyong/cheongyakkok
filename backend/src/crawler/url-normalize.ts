import { createHash } from 'node:crypto';

/** 중복 판별·저장용 캐논 URL (해시·쿼리 정렬) */
export function canonicalNoticeUrl(raw: string): string {
  try {
    const u = new URL(raw);
    u.hash = '';
    const sorted = new URL(u.origin + u.pathname);
    const keys = [...u.searchParams.keys()].sort();
    for (const k of keys) {
      for (const v of u.searchParams.getAll(k)) {
        sorted.searchParams.append(k, v);
      }
    }
    return sorted.toString();
  } catch {
    return raw.trim();
  }
}

/** DB externalRef — 크롤 기원 공고는 URL 해시로 안정적 식별 */
export function urlToExternalRef(canonicalUrl: string): string {
  return createHash('sha256').update(canonicalUrl).digest('hex').slice(0, 32);
}
