/**
 * 크롤 요청 간 간격 — 서버 부하·차단 완화용 (순차 처리와 함께 사용)
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * [minMs, maxMs] 구간의 무작위 대기 (사람이 읽는 패턴에 가깝게)
 */
export async function delayBetweenCrawlRequests(
  minMs: number,
  maxMs: number,
): Promise<void> {
  const lo = Math.min(minMs, maxMs);
  const hi = Math.max(minMs, maxMs);
  const ms = lo + Math.floor(Math.random() * (hi - lo + 1));
  await delay(ms);
}
