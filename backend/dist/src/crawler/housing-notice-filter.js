export function isResidentialHousingNoticeTitle(title) {
    const t = title.replace(/\s+/g, ' ').trim();
    if (t.length < 4)
        return false;
    if (/기숙사|공공기숙사/i.test(t))
        return false;
    if (/상가|임대상가|분양상가|근린생활|업무시설|판매시설|공장용지|공장부지|창고|주유소|묘지/i.test(t)) {
        return false;
    }
    if (/토지임대부/i.test(t)) {
    }
    else if (/(?:^|[\s([『「])토지(?:$|[\s)\]』」])|토지매각|토지분양|토지\s*공급|토지이용계획|토지\s*입찰/i.test(t)) {
        return false;
    }
    if (!/주택|임대|분양|행복주택|국민임대|영구임대|공공임대|공공분양|전세|매입임대|장기전세|이익공유|신혼희망|청년|안심주택|공유주택|역세권|미리내집|희망하우징|전세형|분양주택|임대주택/i.test(t)) {
        return false;
    }
    return true;
}
//# sourceMappingURL=housing-notice-filter.js.map