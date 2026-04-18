/** 주소 문자열을 모의 lat/lng로 변환 (실서비스에서는 지오코딩 API로 대체) */
export function mockGeocode(address: string): { lat: number; lng: number } {
  const t = address.trim()
  if (!t) {
    return { lat: 37.5665, lng: 126.978 }
  }
  let h = 0
  for (let i = 0; i < t.length; i++) {
    h = (h * 31 + t.charCodeAt(i)) >>> 0
  }
  const lat = 37.45 + (h % 2000) / 10000
  const lng = 126.85 + ((h >>> 8) % 2500) / 10000
  return { lat, lng }
}
