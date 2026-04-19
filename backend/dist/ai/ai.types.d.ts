export type ColumnMapping = {
    region: string | null;
    rooms: string | null;
    area: string | null;
    price: string | null;
};
export type ColumnMappingSource = 'cache' | 'llm' | 'fallback' | 'pdf-llm';
export type HousingRowFromLlm = {
    region: string;
    rooms: number;
    area: number;
    price: number;
};
export type ExtractHousingFromTextResult = {
    ok: true;
    rows: HousingRowFromLlm[];
} | {
    ok: false;
    reason: 'no_api_key' | 'timeout' | 'bad_response' | 'empty' | 'network';
};
