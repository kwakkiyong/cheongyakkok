export type CrawledNotice = {
    source: 'LH';
    title: string;
    url: string;
    region: string;
    status: string;
    listingType: string;
    noticeCategory?: string | null;
    postedAt?: string | null;
    applyEndAt?: string | null;
};
export type CrawlSourceStats = {
    collected: number;
    errors: number;
};
