/** API 베이스 URL (끝 슬래시 없음) */
function resolveApiBase(): string {
  // 프로덕션 빌드: Docker 등에서 주입하는 VITE_API_URL
  if (import.meta.env.PROD) {
    const fromEnv = (import.meta.env.VITE_API_URL as string | undefined)?.trim()
    if (fromEnv) return fromEnv.replace(/\/$/, '')
    return 'http://localhost:3000'
  }

  // 개발 서버: 항상 Vite 프록시(/api → localhost:3000). CORS·.env 실수 방지.
  // 원격 API만 쓸 때: VITE_DEV_API_URL=https://...
  const devOverride = (
    import.meta.env.VITE_DEV_API_URL as string | undefined
  )?.trim()
  if (devOverride) return devOverride.replace(/\/$/, '')
  return '/api'
}

export const API_BASE = resolveApiBase()
