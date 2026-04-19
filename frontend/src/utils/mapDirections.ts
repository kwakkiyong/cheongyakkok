/**
 * 외부 지도 서비스 길찾기 링크 (WGS84 위·경도).
 * 카카오맵 공식 모바일웹 스킴 — map.kakao.com/link/route 는 동작하지 않는 경우가 많음.
 * @see https://apis.map.kakao.com/ios_v2/docs/getting-started/urlscheme/ (길찾기 · MobileWeb scheme)
 */

export function kakaoMapRouteUrl(
  _originLabel: string,
  origin: { lat: number; lng: number },
  _destLabel: string,
  dest: { lat: number; lng: number },
): string {
  const sp = `${origin.lat},${origin.lng}`
  const ep = `${dest.lat},${dest.lng}`
  return `https://m.map.kakao.com/scheme/route?sp=${sp}&ep=${ep}&by=publictransit`
}
