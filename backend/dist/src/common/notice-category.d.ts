export declare const LH_NOTICE_TYPE_PATTERNS: readonly {
    needle: string;
    label: string;
}[];
export declare const NOTICE_CATEGORY_KEYWORDS: readonly string[];
export declare function inferNoticeCategoryFromTitle(title: string): string | null;
