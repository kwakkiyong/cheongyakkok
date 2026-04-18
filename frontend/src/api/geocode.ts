import { API_BASE } from '../config'

export async function geocodeAddress(
  address: string,
): Promise<{ lat: number; lng: number }> {
  const res = await fetch(`${API_BASE}/geocode`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ address }),
  })
  if (!res.ok) {
    const text = await res.text()
    let msg = text
    try {
      const j = JSON.parse(text) as { message?: string | string[] }
      if (Array.isArray(j.message)) msg = j.message.join(', ')
      else if (typeof j.message === 'string') msg = j.message
    } catch {
      /* use text */
    }
    throw new Error(msg || `지오코딩 실패 (${res.status})`)
  }
  return res.json() as Promise<{ lat: number; lng: number }>
}
