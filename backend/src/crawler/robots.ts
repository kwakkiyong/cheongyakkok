import { Logger } from '@nestjs/common';

const logger = new Logger('Robots');

/** User-agent: * 블록의 Disallow 접두사 목록 (단순 파서) */
export function parseDisallowPrefixes(robotsText: string): string[] {
  const blocks: { agent: string; rules: string[] }[] = [];
  let current: { agent: string; rules: string[] } | null = null;

  for (const line of robotsText.split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const colon = t.indexOf(':');
    if (colon < 0) continue;
    const key = t.slice(0, colon).trim().toLowerCase();
    const val = t.slice(colon + 1).trim();
    if (key === 'user-agent') {
      current = { agent: val.toLowerCase(), rules: [] };
      blocks.push(current);
    } else if (current && key === 'disallow') {
      if (val) current.rules.push(val);
    }
  }

  const star = blocks.find((b) => b.agent === '*');
  return star?.rules ?? [];
}

export function isDisallowedByPrefixes(
  pathname: string,
  prefixes: string[],
): boolean {
  for (const prefix of prefixes) {
    if (prefix === '/') return true;
    if (pathname.startsWith(prefix)) return true;
  }
  return false;
}

export async function fetchRobotsDisallowPrefixes(
  origin: string,
  userAgent: string,
): Promise<{
  prefixes: string[];
  fetched: boolean;
}> {
  const url = `${origin.replace(/\/$/, '')}/robots.txt`;
  try {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(15_000),
      headers: {
        Accept: 'text/plain,*/*',
        'User-Agent': userAgent,
      },
    });
    if (!res.ok) {
      logger.warn(
        `robots.txt HTTP ${res.status} — ${url} (제한 규칙 없이 진행)`,
      );
      return { prefixes: [], fetched: false };
    }
    const text = await res.text();
    return { prefixes: parseDisallowPrefixes(text), fetched: true };
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    logger.warn(
      `robots.txt 가져오기 실패 — ${url}: ${msg} (제한 규칙 없이 진행)`,
    );
    return { prefixes: [], fetched: false };
  }
}
