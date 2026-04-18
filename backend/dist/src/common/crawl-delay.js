export function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
export async function delayBetweenCrawlRequests(minMs, maxMs) {
    const lo = Math.min(minMs, maxMs);
    const hi = Math.max(minMs, maxMs);
    const ms = lo + Math.floor(Math.random() * (hi - lo + 1));
    await delay(ms);
}
//# sourceMappingURL=crawl-delay.js.map