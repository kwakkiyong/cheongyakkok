/** LLM / fallback column mapping: original Excel header names (or null). */
export type ColumnMapping = {
  region: string | null;
  rooms: string | null;
  area: string | null;
  price: string | null;
};

export type ColumnMappingSource =
  | 'cache'
  | 'llm'
  | 'fallback'
  | 'pdf-llm';

/** PDF·비정형 텍스트에서 LLM이 뽑은 세대 한 줄 */
export type HousingRowFromLlm = {
  region: string;
  rooms: number;
  area: number;
  price: number;
};

/** PDF 원문 → LLM 세대 추출 결과 */
export type ExtractHousingFromTextResult =
  | { ok: true; rows: HousingRowFromLlm[] }
  | {
      ok: false;
      reason:
        | 'no_api_key'
        | 'timeout'
        | 'bad_response'
        | 'empty'
        | 'network';
    };
