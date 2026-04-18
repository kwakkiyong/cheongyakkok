export const LH_NOTICE_TYPE_PATTERNS = [
    { needle: '신축다세대매입임대', label: '매입임대' },
    { needle: '통합공공임대(신혼희망)', label: '통합공공임대' },
    { needle: '행복주택(신혼희망)', label: '행복주택' },
    { needle: '공공분양(신혼희망)', label: '분양주택' },
    { needle: '신혼희망타운', label: '신혼희망타운' },
    { needle: '공공지원민간임대', label: '공공지원민간임대' },
    { needle: '통합공공임대', label: '통합공공임대' },
    { needle: '장기전세', label: '장기전세' },
    { needle: '전세임대', label: '전세임대' },
    { needle: '영구임대', label: '영구임대' },
    { needle: '국민임대', label: '국민임대' },
    { needle: '행복주택', label: '행복주택' },
    { needle: '매입임대', label: '매입임대' },
    { needle: '6년 공공임대', label: '공공임대' },
    { needle: '집주인임대', label: '집주인임대' },
    { needle: '공공임대', label: '공공임대' },
    { needle: '이익공유', label: '분양주택' },
    { needle: '분양주택', label: '분양주택' },
];
export const NOTICE_CATEGORY_KEYWORDS = LH_NOTICE_TYPE_PATTERNS.map((p) => p.label).filter((v, i, a) => a.indexOf(v) === i);
export function inferNoticeCategoryFromTitle(title) {
    const t = title?.trim();
    if (!t)
        return null;
    for (const { needle, label } of LH_NOTICE_TYPE_PATTERNS) {
        if (t.includes(needle))
            return label;
    }
    return null;
}
//# sourceMappingURL=notice-category.js.map