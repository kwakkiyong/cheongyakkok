/** 파싱된 세대 한 줄 (서버 응답, id 없음) */
export type ParsedHousingRow = {
  region: string
  rooms: number
  area: number
  price: number
  lat: number
  lng: number
}

/** 화면·지도용 — 클라이언트에서 id 부여 */
export type House = ParsedHousingRow & {
  id: string
}
