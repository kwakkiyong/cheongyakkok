import { API_BASE } from '../config'
import type { ParsedHousingRow } from '../types/models'

export type ParseHousingResponse = {
  rows: ParsedHousingRow[]
  mapping: {
    region: string | null
    rooms: string | null
    area: string | null
    price: string | null
  }
  mappingSource: string
}

export async function parseHousingFile(
  file: File,
): Promise<ParseHousingResponse> {
  const body = new FormData()
  body.append('file', file)
  let res: Response
  try {
    res = await fetch(`${API_BASE}/parse-housing`, {
      method: 'POST',
      body,
    })
  } catch (e) {
    const isNetwork =
      e instanceof TypeError &&
      (String(e.message).includes('fetch') ||
        String(e.message).includes('Failed to fetch') ||
        String(e.message).includes('NetworkError'))
    if (isNetwork) {
      throw new Error(
        'API에 연결하지 못했습니다. 백엔드가 포트 3000에서 떠 있는지 확인하세요. ' +
          '(예: 루트에서 `npm run start:dev -w backend` 또는 `docker compose up api`) ' +
          '개발 시 프론트는 자동으로 `/api` 프록시를 쓰므로 별도 CORS 설정은 필요 없습니다.',
      )
    }
    throw e
  }
  const text = await res.text()
  if (!res.ok) {
    throw new Error(text || `요청 실패 (${res.status})`)
  }
  return JSON.parse(text) as ParseHousingResponse
}
