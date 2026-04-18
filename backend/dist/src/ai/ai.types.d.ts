export type ColumnMapping = {
    region: string | null;
    rooms: string | null;
    area: string | null;
    price: string | null;
};
export type ColumnMappingSource = 'cache' | 'llm' | 'fallback';
