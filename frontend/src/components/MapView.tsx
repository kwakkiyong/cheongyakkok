import {
  startTransition,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import type { House } from '../types/models'

export type MapHousePoint = Pick<House, 'id' | 'lat' | 'lng'>

const MAP_SCRIPT_BASE = 'https://dapi.kakao.com/v2/maps/sdk.js'

type KakaoLatLng = { getLat: () => number; getLng: () => number }
type KakaoMap = {
  setCenter: (p: KakaoLatLng) => void
  setLevel: (n: number) => void
  relayout: () => void
}
type KakaoMarker = {
  setMap: (m: KakaoMap | null) => void
  setPosition: (p: KakaoLatLng) => void
}

type KakaoMapsNs = {
  maps: {
    load: (cb: () => void) => void
    Map: new (
      el: HTMLElement,
      opts: { center: KakaoLatLng; level: number },
    ) => KakaoMap
    LatLng: new (lat: number, lng: number) => KakaoLatLng
    Marker: new (opts: { position: KakaoLatLng; map: KakaoMap }) => KakaoMarker
    event: {
      addListener: (
        target: KakaoMarker,
        evt: string,
        fn: () => void,
      ) => void
    }
  }
}

declare global {
  interface Window {
    kakao?: KakaoMapsNs
  }
}

let sdkLoadPromise: Promise<void> | null = null

function loadKakaoMapSdk(appKey: string): Promise<void> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('no window'))
  }
  if (window.kakao?.maps) {
    return Promise.resolve()
  }
  if (sdkLoadPromise) return sdkLoadPromise

  sdkLoadPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector(
      `script[src^="${MAP_SCRIPT_BASE}"]`,
    ) as HTMLScriptElement | null
    if (existing) {
      const onLoad = () => {
        if (!window.kakao?.maps) {
          reject(new Error('Kakao SDK 초기화 실패'))
          return
        }
        window.kakao.maps.load(() => resolve())
      }
      if (window.kakao?.maps) {
        window.kakao.maps.load(() => resolve())
        return
      }
      existing.addEventListener('load', onLoad)
      existing.addEventListener('error', () =>
        reject(new Error('Kakao Map SDK 로드 실패')),
      )
      return
    }

    const script = document.createElement('script')
    script.async = true
    script.src = `${MAP_SCRIPT_BASE}?autoload=false&appkey=${encodeURIComponent(appKey)}`
    script.onload = () => {
      if (!window.kakao?.maps) {
        reject(new Error('Kakao SDK 초기화 실패'))
        return
      }
      window.kakao.maps.load(() => resolve())
    }
    script.onerror = () => reject(new Error('Kakao Map SDK 로드 실패'))
    document.head.appendChild(script)
  })

  return sdkLoadPromise
}

function isValidCoord(lat: number, lng: number): boolean {
  return (
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    Math.abs(lat) <= 90 &&
    Math.abs(lng) <= 180 &&
    !(lat === 0 && lng === 0)
  )
}

export type MapViewProps = {
  houses: MapHousePoint[]
  selectedHouseId: string | null
  onSelectHouse: (id: string) => void
}

export function MapView({
  houses,
  selectedHouseId,
  onSelectHouse,
}: MapViewProps) {
  const appKey = import.meta.env.VITE_KAKAO_MAP_KEY as string | undefined
  const [mapEl, setMapEl] = useState<HTMLDivElement | null>(null)
  const mapRef = useRef<KakaoMap | null>(null)
  const markersRef = useRef<
    { id: string; marker: KakaoMarker; position: KakaoLatLng }[]
  >([])

  const [phase, setPhase] = useState<
    'idle' | 'loading' | 'ready' | 'error' | 'no-key'
  >(() => (appKey?.trim() ? 'idle' : 'no-key'))
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const plotHouses = useCallback(
    (map: KakaoMap, list: MapHousePoint[], kakao: KakaoMapsNs) => {
      for (const m of markersRef.current) {
        m.marker.setMap(null)
      }
      markersRef.current = []

      const plotList = list.filter((h) => isValidCoord(h.lat, h.lng))
      if (plotList.length === 0) return

      for (const h of plotList) {
        const pos = new kakao.maps.LatLng(h.lat, h.lng)
        const marker = new kakao.maps.Marker({ position: pos, map })
        kakao.maps.event.addListener(marker, 'click', () => {
          onSelectHouse(h.id)
        })
        markersRef.current.push({ id: h.id, marker, position: pos })
      }

      if (plotList.length === 1) {
        const h = plotList[0]!
        map.setCenter(new kakao.maps.LatLng(h.lat, h.lng))
        map.setLevel(4)
        return
      }

      const lats = plotList.map((h) => h.lat)
      const lngs = plotList.map((h) => h.lng)
      const midLat = (Math.min(...lats) + Math.max(...lats)) / 2
      const midLng = (Math.min(...lngs) + Math.max(...lngs)) / 2
      map.setCenter(new kakao.maps.LatLng(midLat, midLng))
      map.setLevel(6)
    },
    [onSelectHouse],
  )

  useEffect(() => {
    if (!appKey?.trim() || !mapEl) return

    let cancelled = false
    startTransition(() => {
      setPhase('loading')
      setErrorMsg(null)
    })

    void loadKakaoMapSdk(appKey.trim())
      .then(() => {
        if (cancelled || !mapEl || !window.kakao?.maps) return
        const kakao = window.kakao
        const center = new kakao.maps.LatLng(37.5665, 126.978)
        const map = new kakao.maps.Map(mapEl, { center, level: 8 })
        mapRef.current = map
        setPhase('ready')
      })
      .catch((e: unknown) => {
        if (cancelled) return
        setPhase('error')
        setErrorMsg(e instanceof Error ? e.message : '지도 로드 실패')
      })

    return () => {
      cancelled = true
      for (const m of markersRef.current) {
        m.marker.setMap(null)
      }
      markersRef.current = []
      mapRef.current = null
    }
  }, [appKey, mapEl])

  useEffect(() => {
    if (phase !== 'ready' || !mapRef.current || !window.kakao?.maps) return
    plotHouses(mapRef.current, houses, window.kakao)
    mapRef.current.relayout()
  }, [houses, phase, plotHouses])

  useEffect(() => {
    if (phase !== 'ready' || !mapRef.current || !selectedHouseId) return
    const found = markersRef.current.find((m) => m.id === selectedHouseId)
    if (!found || !window.kakao?.maps) return
    mapRef.current.setCenter(found.position)
    mapRef.current.setLevel(4)
  }, [selectedHouseId, phase])

  const goMyLocation = useCallback(() => {
    if (!mapRef.current || !window.kakao?.maps) return
    if (!navigator.geolocation) {
      setErrorMsg('이 브라우저는 위치 정보를 지원하지 않습니다.')
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const kakao = window.kakao!
        const lat = pos.coords.latitude
        const lng = pos.coords.longitude
        const ll = new kakao.maps.LatLng(lat, lng)
        mapRef.current?.setCenter(ll)
        mapRef.current?.setLevel(3)
        setErrorMsg(null)
      },
      () => setErrorMsg('위치 권한을 허용해 주세요.'),
      { enableHighAccuracy: true, timeout: 10_000 },
    )
  }, [])

  if (phase === 'no-key') {
    return (
      <div className="flex min-h-[320px] flex-col items-center justify-center rounded-xl border border-dashed border-[#e5e7eb] bg-[#f8fafc] p-6 text-center text-sm text-slate-600">
        <p className="font-medium text-slate-800">카카오 지도</p>
        <p className="mt-2 max-w-sm leading-relaxed">
          브라우저 지도를 쓰려면{' '}
          <code className="rounded bg-slate-200/80 px-1.5 py-0.5 text-xs">
            VITE_KAKAO_MAP_KEY
          </code>
          (JavaScript 키)를 설정하고 프론트를 다시 빌드하세요.
        </p>
      </div>
    )
  }

  return (
    <div className="relative flex min-h-[320px] flex-col overflow-hidden rounded-xl border border-[#e5e7eb] bg-[#eef2f7] shadow-sm">
      {phase === 'loading' ? (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/70 text-sm text-slate-600 backdrop-blur-[2px]">
          지도 불러오는 중…
        </div>
      ) : null}
      {errorMsg ? (
        <div className="border-b border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          {errorMsg}
        </div>
      ) : null}
      <div className="flex items-center justify-end gap-2 border-b border-[#e5e7eb] bg-white px-2 py-2">
        <button
          type="button"
          onClick={goMyLocation}
          disabled={phase !== 'ready'}
          className="cursor-pointer rounded-lg border border-[#e5e7eb] bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          내 위치
        </button>
      </div>
      <div ref={setMapEl} className="min-h-[280px] w-full flex-1" />
    </div>
  )
}
