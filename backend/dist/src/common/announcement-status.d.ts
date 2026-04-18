export declare const ANNOUNCEMENT_STATUSES: readonly ["공고중", "접수중", "접수마감", "정정공고중"];
export type AnnouncementStatusKo = (typeof ANNOUNCEMENT_STATUSES)[number];
export declare function normalizeAnnouncementStatus(s: string | undefined | null): AnnouncementStatusKo;
