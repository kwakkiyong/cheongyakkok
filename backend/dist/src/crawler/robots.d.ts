export declare function parseDisallowPrefixes(robotsText: string): string[];
export declare function isDisallowedByPrefixes(pathname: string, prefixes: string[]): boolean;
export declare function fetchRobotsDisallowPrefixes(origin: string, userAgent: string): Promise<{
    prefixes: string[];
    fetched: boolean;
}>;
