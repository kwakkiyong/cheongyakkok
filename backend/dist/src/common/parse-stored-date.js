export function parseStoredDate(s) {
    if (s == null || !String(s).trim())
        return null;
    const d = new Date(String(s).trim());
    return Number.isNaN(d.getTime()) ? null : d;
}
//# sourceMappingURL=parse-stored-date.js.map