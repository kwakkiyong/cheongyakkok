export const ANNOUNCEMENT_STATUSES = [
    '공고중',
    '접수중',
    '접수마감',
    '정정공고중',
];
const ALLOWED = new Set(ANNOUNCEMENT_STATUSES);
const LEGACY_EN = {
    OPEN: '공고중',
    APPLYING: '접수중',
    CLOSED: '접수마감',
};
export function normalizeAnnouncementStatus(s) {
    const t = (s ?? '').trim();
    if (ALLOWED.has(t))
        return t;
    const mapped = LEGACY_EN[t];
    if (mapped)
        return mapped;
    return '공고중';
}
//# sourceMappingURL=announcement-status.js.map