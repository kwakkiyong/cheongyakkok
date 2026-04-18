import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { chromium, type Browser, type BrowserContext } from 'playwright';
import { normalizeAnnouncementStatus } from '../common/announcement-status.js';
import { delayBetweenCrawlRequests } from '../common/crawl-delay.js';
import {
  inferNoticeCategoryFromTitle,
  LH_NOTICE_TYPE_PATTERNS,
} from '../common/notice-category.js';
import { isResidentialHousingNoticeTitle } from './housing-notice-filter.js';
import {
  fetchRobotsDisallowPrefixes,
  isDisallowedByPrefixes,
} from './robots.js';
import type { CrawledNotice, CrawlSourceStats } from './crawler.types.js';
import { canonicalNoticeUrl } from './url-normalize.js';

const DEFAULT_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

/** LH 공고문 목록 — mi 없이 접근 시 오류 페이지이므로 메뉴 ID 필수 */
const LH_WRTANC_LIST =
  'https://apply.lh.or.kr/lhapply/apply/wt/wrtanc/selectWrtancList.do';

const DEFAULT_LH_RENT_LIST = `${LH_WRTANC_LIST}?mi=1026`;
const DEFAULT_LH_SALE_LIST = `${LH_WRTANC_LIST}?mi=1027`;

@Injectable()
export class CrawlerService {
  private readonly logger = new Logger(CrawlerService.name);

  constructor(private readonly config: ConfigService) {}

  private optionalEnvString(key: string): string | undefined {
    const v: unknown = this.config.get(key);
    if (typeof v === 'string' && v.trim().length > 0) {
      return v.trim();
    }
    return undefined;
  }

  private configUrl(key: string, fallback: string): string {
    return this.optionalEnvString(key) ?? fallback;
  }

  private configPositiveInt(key: string, fallback: number): number {
    const v: unknown = this.config.get(key);
    const n =
      typeof v === 'string' ? Number(v) : typeof v === 'number' ? v : NaN;
    if (Number.isFinite(n) && n > 0) {
      return Math.floor(n);
    }
    return fallback;
  }

  /**
   * LH 임대·분양 목록 각 1페이지 순차 수집.
   * 브라우저는 run 단위로 열고 닫음.
   */
  async runLh(): Promise<{
    items: CrawledNotice[];
    stats: CrawlSourceStats;
  }> {
    this.logger.log('크롤링 세션 시작 (LH 임대·분양)');
    const browser = await chromium.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    try {
      const lh = await this.crawlLh(browser);
      this.logger.log(
        `크롤링 세션 종료 — LH ${lh.items.length}건(에러 ${lh.stats.errors})`,
      );
      return lh;
    } finally {
      await browser.close();
      this.logger.log('브라우저 종료 완료');
    }
  }

  private async betweenMajorStepsDelay(): Promise<void> {
    const min = this.configPositiveInt('CRAWL_DELAY_MIN_MS', 1_500);
    const max = this.configPositiveInt('CRAWL_DELAY_MAX_MS', 3_000);
    await delayBetweenCrawlRequests(min, max);
  }

  private async crawlLh(browser: Browser): Promise<{
    items: CrawledNotice[];
    stats: CrawlSourceStats;
  }> {
    const stats: CrawlSourceStats = { collected: 0, errors: 0 };

    if (this.optionalEnvString('CRAWL_LH_ENABLED') === 'false') {
      this.logger.log('CRAWL_LH_ENABLED=false — LH 크롤 생략');
      return { items: [], stats };
    }

    const rentListUrl = this.configUrl(
      'CRAWL_LH_RENT_LIST_URL',
      DEFAULT_LH_RENT_LIST,
    );
    const saleListUrl = this.configUrl(
      'CRAWL_LH_SALE_LIST_URL',
      DEFAULT_LH_SALE_LIST,
    );

    const merged: CrawledNotice[] = [];

    for (const listUrl of [rentListUrl, saleListUrl]) {
      try {
        const part = await this.crawlOneLhList(browser, listUrl);
        merged.push(...part);
      } catch (e) {
        stats.errors += 1;
        const msg = e instanceof Error ? e.message : String(e);
        this.logger.error(`LH 목록 처리 실패 (${listUrl}): ${msg}`);
      }
      await this.betweenMajorStepsDelay();
    }

    const { items, rawCount, filteredOut } = this.filterAndDedupeLh(merged);
    stats.collected = items.length;
    this.logger.log(
      `LH 수집: 원본 ${rawCount}건 → 주택 공고만 ${items.length}건 (제외 ${filteredOut}건, URL 중복 제거 반영)`,
    );

    return { items, stats };
  }

  private filterAndDedupeLh(rows: CrawledNotice[]): {
    items: CrawledNotice[];
    rawCount: number;
    filteredOut: number;
  } {
    const rawCount = rows.length;
    const seen = new Set<string>();
    const items: CrawledNotice[] = [];
    let filteredOut = 0;

    for (const row of rows) {
      if (!isResidentialHousingNoticeTitle(row.title)) {
        filteredOut += 1;
        continue;
      }
      const c = canonicalNoticeUrl(row.url);
      if (seen.has(c)) continue;
      seen.add(c);
      items.push({ ...row, url: c });
    }

    return { items, rawCount, filteredOut };
  }

  private async crawlOneLhList(
    browser: Browser,
    listUrl: string,
  ): Promise<CrawledNotice[]> {
    this.logger.log(`LH 목록 수집: ${listUrl}`);

    const origin = new URL(listUrl).origin;
    const ua = this.optionalEnvString('CRAWL_USER_AGENT') ?? DEFAULT_UA;
    const { prefixes } = await fetchRobotsDisallowPrefixes(origin, ua);
    const path = new URL(listUrl).pathname;
    if (isDisallowedByPrefixes(path, prefixes)) {
      this.logger.warn(`robots.txt 상 LH 경로 Disallow 추정 — 건너뜀: ${path}`);
      return [];
    }

    const context = await this.newContext(browser);
    try {
      const page = await context.newPage();
      page.setDefaultNavigationTimeout(60_000);
      await page.goto(listUrl, { waitUntil: 'domcontentloaded' });
      await this.waitForListAnchors(page, [
        'a.wrtancInfoBtn[data-id1]',
        'table a[href*="selectWrtancDetail"]',
        'a[href*="panId="]',
      ]);
      await this.betweenMajorStepsDelay();

      const raw = await this.extractLhListItems(page, listUrl);
      const maxItems = this.configPositiveInt('CRAWL_MAX_ITEMS_PER_SOURCE', 80);
      return raw.slice(0, maxItems).map((row) => ({
        source: 'LH' as const,
        title: row.title.slice(0, 500),
        url: row.url,
        region: row.region?.trim() || this.inferRegion(row.title),
        status: normalizeAnnouncementStatus(row.status),
        listingType: this.classifyListingType(row.title),
        noticeCategory:
          row.noticeCategory ??
          inferNoticeCategoryFromTitle(row.title) ??
          null,
        postedAt: row.postedAt ?? null,
        applyEndAt: row.applyEndAt ?? null,
      }));
    } finally {
      await context.close();
    }
  }

  private async extractLhListItems(
    page: import('playwright').Page,
    listUrl: string,
  ): Promise<
    {
      title: string;
      url: string;
      status: string;
      noticeCategory: string | null;
      postedAt: string | null;
      applyEndAt: string | null;
      region: string | null;
    }[]
  > {
    const base = listUrl;
    const typePatterns = [...LH_NOTICE_TYPE_PATTERNS];
    return page.evaluate(
      ({ baseHref, typePatterns: patterns }) => {
      const typePatterns = patterns;
      const GENERIC_TITLE =
        /^(주택분양|임대주택|분양주택|주택\s*임대|주택\s*분양|공고문|상세|상세보기|바로가기|더보기|new|첨부)$/i;

      const norm = (el: Element | null): string =>
        (el?.textContent ?? '').replace(/\s+/g, ' ').trim();

      const LH_STATUSES = ['공고중', '접수중', '접수마감', '정정공고중'];
      const statusFromLhRow = (tr: HTMLTableRowElement | null): string => {
        if (!tr) return '공고중';
        for (const td of tr.querySelectorAll('td')) {
          const t = norm(td);
          if (LH_STATUSES.indexOf(t) !== -1) return t;
        }
        return '공고중';
      };

      const matchTypeInText = (text: string): string | null => {
        const t = (text ?? '').trim();
        if (!t) return null;
        for (let i = 0; i < typePatterns.length; i++) {
          const p = typePatterns[i];
          if (t.indexOf(p.needle) !== -1) return p.label;
        }
        return null;
      };

      const lhColMap = (
        table: Element | null,
      ): Record<string, number> | null => {
        if (!table) return null;
        const thead = table.querySelector('thead');
        if (!thead) return null;
        const tr = thead.querySelector('tr');
        if (!tr) return null;
        const ths = tr.querySelectorAll('th');
        if (ths.length < 2) return null;
        const map: Record<string, number> = {};
        for (let i = 0; i < ths.length; i++) {
          const k = norm(ths[i]).replace(/\s+/g, '');
          if (k) map[k] = i;
        }
        return Object.keys(map).length ? map : null;
      };

      const tdTextByCol = (tr: HTMLTableRowElement, colIdx: number): string => {
        const tds = tr.querySelectorAll('td');
        const el = tds[colIdx];
        return el ? norm(el) : '';
      };

      const normalizeDatePartLoose = (s: string): string | null => {
        const m = String(s).match(/(\d{4})[.\-/](\d{2})[.\-/](\d{2})/);
        if (!m) return null;
        return `${m[1]}-${m[2]}-${m[3]}`;
      };

      const datesFromLhRow = (
        tr: HTMLTableRowElement | null,
        table: Element | null,
      ): { postedAt: string | null; applyEndAt: string | null } => {
        const map = lhColMap(table);
        let postedAt: string | null = null;
        let applyEndAt: string | null = null;
        if (map && tr) {
          for (const key of Object.keys(map)) {
            const colIdx = map[key];
            const text = tdTextByCol(tr, colIdx);
            if (!text) continue;
            if (
              /접수.*기간|신청기간|접수마감|접수종료/.test(key) &&
              !/공고/.test(key)
            ) {
              const range = text.match(
                /(\d{4}[.\-/]\d{2}[.\-/]\d{2})(?:\s*\d{1,2}:\d{2})?\s*[~～∼-]\s*(\d{4}[.\-/]\d{2}[.\-/]\d{2})/,
              );
              if (range) {
                const e = normalizeDatePartLoose(range[2]);
                if (e) applyEndAt = e;
                const p = normalizeDatePartLoose(range[1]);
                if (p && !postedAt) postedAt = p;
              } else {
                const all = text.match(/\d{4}[.\-/]\d{2}[.\-/]\d{2}/g);
                if (all && all.length >= 2) {
                  const sorted = [
                    ...new Set(
                      all
                        .map((x) => normalizeDatePartLoose(x))
                        .filter((x): x is string => Boolean(x)),
                    ),
                  ].sort();
                  if (sorted.length >= 2)
                    applyEndAt = sorted[sorted.length - 1];
                  if (sorted.length >= 1 && !postedAt) postedAt = sorted[0];
                } else if (all && all.length === 1) {
                  const d = normalizeDatePartLoose(all[0]);
                  if (d) applyEndAt = d;
                }
              }
            }
            if (/공고일|게시일/.test(key) && !/접수/.test(key)) {
              const d = normalizeDatePartLoose(text);
              if (d) postedAt = d;
            }
          }
          if (postedAt || applyEndAt) return { postedAt, applyEndAt };
        }
        if (!tr) return { postedAt: null, applyEndAt: null };
        const raw: string[] = [];
        tr.querySelectorAll('td').forEach((td) => {
          const t = norm(td);
          if (LH_STATUSES.indexOf(t) !== -1) return;
          const range = t.match(
            /(\d{4}[.\-/]\d{2}[.\-/]\d{2})(?:\s*\d{1,2}:\d{2})?\s*[~～∼-]\s*(\d{4}[.\-/]\d{2}[.\-/]\d{2})/,
          );
          if (range) {
            const a = normalizeDatePartLoose(range[1]);
            const b = normalizeDatePartLoose(range[2]);
            if (a) raw.push(a);
            if (b) raw.push(b);
            return;
          }
          const singles = t.match(/\d{4}[.\-/]\d{2}[.\-/]\d{2}/g);
          if (singles) {
            for (const s of singles) {
              const d = normalizeDatePartLoose(s);
              if (d) raw.push(d);
            }
          }
        });
        const iso = [...new Set(raw)].sort();
        if (iso.length === 0) return { postedAt: null, applyEndAt: null };
        if (iso.length === 1) return { postedAt: iso[0], applyEndAt: null };
        return { postedAt: iso[0], applyEndAt: iso[iso.length - 1] };
      };

      const regionFromLhRow = (
        tr: HTMLTableRowElement | null,
        table: Element | null,
      ): string | null => {
        const map = lhColMap(table);
        if (map && tr) {
          for (const key of Object.keys(map)) {
            if (!/(지역|소재지)/.test(key) || /입주자격/.test(key)) continue;
            const text = tdTextByCol(tr, map[key]);
            if (text && text.length <= 80) return text.slice(0, 200);
          }
        }
        if (!tr) return null;
        for (const td of tr.querySelectorAll('td')) {
          const t = norm(td);
          if (t.length < 2 || t.length > 40) continue;
          if (LH_STATUSES.indexOf(t) !== -1) continue;
          if (/^\d{4}[.\-/]/.test(t)) continue;
          if (/^\d{1,6}$/.test(t)) continue;
          if (matchTypeInText(t)) continue;
          if (
            /(?:시|군|구|도|특별시|리)$/u.test(t) &&
            /서울|부산|대구|인천|광주|대전|울산|세종|경기|강원|충북|충남|전북|전남|경북|경남|제주/.test(
              t,
            )
          )
            return t.slice(0, 200);
        }
        return null;
      };

      const noticeMetaFromLhRow = (
        tr: HTMLTableRowElement | null,
        title: string,
        table: Element | null,
      ): string | null => {
        const map = lhColMap(table);
        if (map && tr) {
          for (const key of Object.keys(map)) {
            if (
              !/(주택유형|공급유형|유형|임대유형)/.test(key) ||
              /입주자격/.test(key)
            )
              continue;
            const text = tdTextByCol(tr, map[key]);
            const m = matchTypeInText(text);
            if (m) return m;
          }
        }
        if (tr) {
          for (const td of tr.querySelectorAll('td')) {
            const t = norm(td);
            if (t.length < 2 || t.length > 40) continue;
            const m = matchTypeInText(t);
            if (m) return m;
          }
        }
        return matchTypeInText(title);
      };

      const cellLooksLikeMeta = (c: string): boolean =>
        /^\d{1,6}$/.test(c) ||
        /^\d{4}[./-]\d{2}[./-]\d{2}/.test(c) ||
        /^첨부파일|^첨부$|^파일$/i.test(c) ||
        c.length < 12;

      /**
       * LH청약플러스: 공고 제목은 `a.wrtancInfoBtn` 안에 있고,
       * href는 `javascript:` + data-id* 로만 상세(selectWrtancInfo.do)로 넘김.
       */
      const detailUrlFromWrtancBtn = (a: HTMLAnchorElement): string | null => {
        const panId = a.getAttribute('data-id1')?.trim();
        if (!panId) return null;
        const d2 = a.getAttribute('data-id2') ?? '';
        const d3 = a.getAttribute('data-id3') ?? '';
        const d4 = a.getAttribute('data-id4') ?? '';
        try {
          const u = new URL(
            '/lhapply/apply/wt/wrtanc/selectWrtancInfo.do',
            baseHref,
          );
          u.searchParams.set('panId', panId);
          u.searchParams.set('ccrCnntSysDsCd', d2);
          u.searchParams.set('uppAisTpCd', d3);
          u.searchParams.set('aisTpCd', d4);
          return u.toString();
        } catch {
          return null;
        }
      };

      const titleFromWrtancBtn = (a: HTMLAnchorElement): string => {
        const clone = a.cloneNode(true) as HTMLAnchorElement;
        clone.querySelectorAll('em.day, em.hid').forEach((e) => e.remove());
        let t = norm(clone);
        const ta = (a.attributes.getNamedItem('title')?.value ?? '').trim();
        if (ta.length > t.length) t = ta;

        const tr = a.closest('tr');
        if (tr && (t.length < 12 || GENERIC_TITLE.test(t))) {
          let best = '';
          tr.querySelectorAll('td, th').forEach((cell) => {
            const c = norm(cell);
            if (cellLooksLikeMeta(c) || GENERIC_TITLE.test(c)) return;
            if (c.length > best.length) best = c;
          });
          if (best.length >= 12) t = best;
        }
        return t;
      };

      const isLhDetailHref = (absUrl: string): boolean =>
        absUrl.includes('selectWrtancInfo.do') ||
        absUrl.includes('selectWrtancDetail') ||
        /[?&]panId=/i.test(absUrl);

      const resolveHref = (a: HTMLAnchorElement): string | null => {
        try {
          return new URL(a.getAttribute('href') ?? a.href, baseHref).toString();
        } catch {
          return null;
        }
      };

      const out: {
        title: string;
        url: string;
        status: string;
        noticeCategory: string | null;
        postedAt: string | null;
        applyEndAt: string | null;
        region: string | null;
      }[] = [];
      const seen = new Set<string>();

      document.querySelectorAll('a.wrtancInfoBtn[data-id1]').forEach((node) => {
        const a = node as HTMLAnchorElement;
        const href = detailUrlFromWrtancBtn(a);
        if (!href || seen.has(href)) return;
        const title = titleFromWrtancBtn(a);
        if (title.length < 10 || GENERIC_TITLE.test(title)) return;
        seen.add(href);
        const tr = a.closest('tr');
        const table = tr ? tr.closest('table') : null;
        const dates = datesFromLhRow(
          tr as HTMLTableRowElement | null,
          table,
        );
        out.push({
          title,
          url: href,
          status: statusFromLhRow(tr as HTMLTableRowElement | null),
          noticeCategory: noticeMetaFromLhRow(
            tr as HTMLTableRowElement | null,
            title,
            table,
          ),
          postedAt: dates.postedAt,
          applyEndAt: dates.applyEndAt,
          region: regionFromLhRow(
            tr as HTMLTableRowElement | null,
            table,
          ),
        });
      });

      if (out.length > 0) return out;

      /** 구 HTML(직접 링크) 폴백 */
      let bestTable: Element | null = null;
      let bestCount = 0;
      document.querySelectorAll('table').forEach((tbl) => {
        let n = 0;
        tbl.querySelectorAll('tr').forEach((tr) => {
          for (const node of tr.querySelectorAll('a[href]')) {
            const h = resolveHref(node as HTMLAnchorElement);
            if (h && isLhDetailHref(h)) {
              n += 1;
              break;
            }
          }
        });
        if (n > bestCount) {
          bestCount = n;
          bestTable = tbl;
        }
      });

      const table = bestTable ?? document;
      table.querySelectorAll('tr').forEach((tr) => {
        let detailA: HTMLAnchorElement | null = null;
        let detailHref = '';
        tr.querySelectorAll('a[href]').forEach((node) => {
          if (detailA) return;
          const el = node as HTMLAnchorElement;
          const h = resolveHref(el);
          if (h && isLhDetailHref(h)) {
            detailA = el;
            detailHref = h;
          }
        });
        if (!detailA || !detailHref || seen.has(detailHref)) return;
        const title = norm(detailA);
        if (title.length < 10 || GENERIC_TITLE.test(title)) return;
        seen.add(detailHref);
        const trEl = tr as HTMLTableRowElement;
        const tableEl = trEl.closest('table');
        const dates = datesFromLhRow(trEl, tableEl);
        out.push({
          title,
          url: detailHref,
          status: statusFromLhRow(trEl),
          noticeCategory: noticeMetaFromLhRow(trEl, title, tableEl),
          postedAt: dates.postedAt,
          applyEndAt: dates.applyEndAt,
          region: regionFromLhRow(trEl, tableEl),
        });
      });

      return out;
    },
      { baseHref: base, typePatterns },
    );
  }

  private async waitForListAnchors(
    page: import('playwright').Page,
    selectors: string[],
  ): Promise<void> {
    const timeout = this.configPositiveInt('CRAWL_LIST_WAIT_MS', 15_000);
    for (const sel of selectors) {
      try {
        await page.waitForSelector(sel, { state: 'attached', timeout });
        return;
      } catch {
        continue;
      }
    }
    this.logger.warn(
      '목록 링크 선택자 대기 실패 — 현재 DOM 기준으로 파싱을 시도합니다.',
    );
  }

  private async newContext(browser: Browser): Promise<BrowserContext> {
    const ua = this.optionalEnvString('CRAWL_USER_AGENT') ?? DEFAULT_UA;
    return browser.newContext({
      userAgent: ua,
      locale: 'ko-KR',
      viewport: { width: 1280, height: 720 },
    });
  }

  private classifyListingType(title: string): string {
    if (/분양|이익공유|공공분양/i.test(title)) return 'SALE';
    return 'RENT';
  }

  private inferRegion(title: string): string {
    const m = title.match(
      /(서울|부산|대구|인천|광주|대전|울산|세종|경기|강원|충북|충남|전북|전남|경북|경남|제주)[^\s\d]{0,8}/,
    );
    if (m) return m[0].slice(0, 200);
    return '미상';
  }
}
