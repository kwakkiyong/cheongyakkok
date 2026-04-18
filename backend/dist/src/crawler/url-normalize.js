import { createHash } from 'node:crypto';
export function canonicalNoticeUrl(raw) {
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
    }
    catch {
        return raw.trim();
    }
}
export function urlToExternalRef(canonicalUrl) {
    return createHash('sha256').update(canonicalUrl).digest('hex').slice(0, 32);
}
//# sourceMappingURL=url-normalize.js.map