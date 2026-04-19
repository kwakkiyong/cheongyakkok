import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
  type ColumnDef,
  type PaginationState,
} from '@tanstack/react-table'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { geocodeAddress } from '../api/geocode'
import {
  loadHousingFilters,
  saveHousingFilters,
} from '../lib/filterStorage'
import { calculateDistance } from '../utils/distance'
import { kakaoMapRouteUrl } from '../utils/mapDirections'
import { MapView } from './MapView'
import {
  btnPrimary,
  btnSecondary,
  checkboxInput,
  inputClass,
  labelClass,
  mapLinkClass,
  panelBlock,
  tableHead,
  tableRow,
  tableScroll,
  tableTd,
  tableTdNumeric,
  tableTh,
  tableThNumeric,
  tableWrap,
} from '../lib/ui-styles'
import type { House } from '../types/models'

type Row = House & { distanceKm: number | null }

const STORAGE_KEY = 'upload'
const PAGE_SIZE = 10

function workplaceLabel(input: string): string {
  const t = input.trim()
  if (!t) return '직장'
  return t.length > 28 ? `${t.slice(0, 28)}…` : t
}

export function HousingListPanel({
  houses,
  storageKey = STORAGE_KEY,
}: {
  houses: House[]
  storageKey?: string
}) {
  const [roomsMin, setRoomsMin] = useState('')
  const [areaMin, setAreaMin] = useState('')
  const [areaMax, setAreaMax] = useState('')
  const [workplaceInput, setWorkplaceInput] = useState('')
  const [workplace, setWorkplace] = useState<{ lat: number; lng: number } | null>(
    null,
  )
  const [sortByDistance, setSortByDistance] = useState(false)
  const [selectedHouseId, setSelectedHouseId] = useState<string | null>(null)
  const [geoError, setGeoError] = useState<string | null>(null)
  const [geoPending, setGeoPending] = useState(false)
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: PAGE_SIZE,
  })

  useEffect(() => {
    const s = loadHousingFilters(storageKey)
    setRoomsMin(s?.roomsMin ?? '')
    setAreaMin(s?.areaMin ?? '')
    setAreaMax(s?.areaMax ?? '')
    setWorkplaceInput(s?.workplaceAddress ?? '')
    setWorkplace(s?.workplace ?? null)
    setSortByDistance(s?.sortByDistance ?? false)
    setSelectedHouseId(null)
    setPagination((p) => ({ ...p, pageIndex: 0 }))
  }, [storageKey])

  useEffect(() => {
    saveHousingFilters(storageKey, {
      roomsMin,
      areaMin,
      areaMax,
      workplaceAddress: workplaceInput,
      workplace,
      sortByDistance,
    })
  }, [
    storageKey,
    roomsMin,
    areaMin,
    areaMax,
    workplaceInput,
    workplace,
    sortByDistance,
  ])

  const onSelectHouse = useCallback((id: string) => {
    setSelectedHouseId(id)
  }, [])

  const applyWorkplace = async () => {
    const q = workplaceInput.trim()
    if (!q) {
      setGeoError('주소를 입력하세요.')
      return
    }
    setGeoError(null)
    setGeoPending(true)
    try {
      const r = await geocodeAddress(q)
      setWorkplace(r)
    } catch (e) {
      setWorkplace(null)
      setGeoError(e instanceof Error ? e.message : '지오코딩에 실패했습니다.')
    } finally {
      setGeoPending(false)
    }
  }

  const rows = useMemo(() => {
    const rMin = roomsMin === '' ? null : Number(roomsMin)
    const aMin = areaMin === '' ? null : Number(areaMin)
    const aMax = areaMax === '' ? null : Number(areaMax)

    const list = houses.filter((h) => {
      if (rMin !== null && !Number.isNaN(rMin) && h.rooms < rMin) return false
      if (aMin !== null && !Number.isNaN(aMin) && h.area < aMin) return false
      if (aMax !== null && !Number.isNaN(aMax) && h.area > aMax) return false
      return true
    })

    const withDist: Row[] = list.map((h) => ({
      ...h,
      distanceKm: workplace
        ? calculateDistance(workplace.lat, workplace.lng, h.lat, h.lng)
        : null,
    }))

    if (sortByDistance && workplace) {
      return [...withDist].sort(
        (a, b) => (a.distanceKm ?? 0) - (b.distanceKm ?? 0),
      )
    }
    return withDist
  }, [
    houses,
    roomsMin,
    areaMin,
    areaMax,
    workplace,
    sortByDistance,
  ])

  useEffect(() => {
    if (
      selectedHouseId &&
      !rows.some((r) => r.id === selectedHouseId)
    ) {
      setSelectedHouseId(null)
    }
  }, [rows, selectedHouseId])

  useEffect(() => {
    setPagination((p) => ({ ...p, pageIndex: 0 }))
  }, [
    houses,
    roomsMin,
    areaMin,
    areaMax,
    workplace?.lat,
    workplace?.lng,
    sortByDistance,
  ])

  const columns = useMemo<ColumnDef<Row>[]>(
    () => [
      {
        id: 'seq',
        header: '순번',
        cell: ({ row }) => (
          <span className="tabular-nums text-slate-600">
            {pagination.pageIndex * PAGE_SIZE + row.index + 1}
          </span>
        ),
      },
      {
        accessorKey: 'region',
        header: '지역',
        cell: ({ getValue }) => {
          const text = String(getValue())
          return (
            <span className="block min-w-0 truncate text-slate-800" title={text}>
              {text}
            </span>
          )
        },
      },
      {
        accessorKey: 'rooms',
        header: '방',
        cell: ({ getValue }) => (
          <span className="text-slate-700">{String(getValue())}</span>
        ),
      },
      {
        accessorKey: 'area',
        header: '면적(㎡)',
        cell: ({ getValue }) => (
          <span className="text-slate-700">{Number(getValue()).toFixed(1)}</span>
        ),
      },
      {
        id: 'distance',
        header: () => (
          <span
            title="회사 주소를 「주소 적용」한 뒤 직선 거리(km)로 표시됩니다."
          >
            거리(km)
          </span>
        ),
        cell: ({ row }) => {
          const d = row.original.distanceKm
          if (!workplace) {
            return (
              <span
                className="text-xs text-slate-400"
                title="회사 주소 입력 → 「주소 적용」 후 숫자가 나옵니다."
              >
                적용 필요
              </span>
            )
          }
          return (
            <span className="text-slate-600">{d == null ? '—' : d.toFixed(2)}</span>
          )
        },
      },
      {
        id: 'directions',
        header: () => (
          <span title="회사에서 해당 세대까지 외부 지도 길찾기로 연결됩니다.">
            길찾기
          </span>
        ),
        cell: ({ row }) => {
          if (!workplace) {
            return (
              <span
                className="text-xs text-slate-400"
                title="회사 주소를 적용한 뒤 이용할 수 있어요."
              >
                —
              </span>
            )
          }
          const h = row.original
          const destName =
            h.region.trim().length > 0 ? h.region.trim() : '목적지'
          const fromName = workplaceLabel(workplaceInput)
          const kakaoHref = kakaoMapRouteUrl(
            fromName,
            workplace,
            destName,
            { lat: h.lat, lng: h.lng },
          )
          return (
            <div
              className="flex flex-wrap items-center justify-end"
              onClick={(e) => e.stopPropagation()}
            >
              <a
                href={kakaoHref}
                target="_blank"
                rel="noopener noreferrer"
                className={mapLinkClass}
              >
                카카오맵
              </a>
            </div>
          )
        },
      },
    ],
    [workplace, workplaceInput, pagination.pageIndex],
  )

  const table = useReactTable({
    data: rows,
    columns,
    state: { pagination },
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  })

  const thClassForColumn = (columnId: string) => {
    if (
      columnId === 'seq' ||
      columnId === 'rooms' ||
      columnId === 'area' ||
      columnId === 'distance'
    ) {
      return tableThNumeric
    }
    if (columnId === 'directions') {
      return `${tableTh} text-right`
    }
    return tableTh
  }

  const tdClassForColumn = (columnId: string) => {
    if (
      columnId === 'seq' ||
      columnId === 'rooms' ||
      columnId === 'area' ||
      columnId === 'distance'
    ) {
      return tableTdNumeric
    }
    if (columnId === 'directions') {
      return `${tableTd} text-right`
    }
    return `${tableTd} max-w-[min(100%,14rem)]`
  }

  if (houses.length === 0) {
    return null
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-stretch">
        <div className={`${panelBlock} flex min-h-0 flex-col`}>
        <h3 className="border-b border-blue-100/75 pb-2.5 text-base font-semibold text-slate-900">
          세대 필터
        </h3>
        <p className="mt-4 text-pretty text-sm leading-relaxed text-slate-600">
          방 개수·면적(㎡)으로 후보를 줄입니다.
        </p>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className={labelClass}>
            최소 방 개수
            <input
              type="number"
              min={0}
              value={roomsMin}
              onChange={(e) => setRoomsMin(e.target.value)}
              className={inputClass}
              placeholder="예: 2"
            />
          </label>
          <label className={labelClass}>
            면적 최소(㎡)
            <input
              type="number"
              min={0}
              step="0.1"
              value={areaMin}
              onChange={(e) => setAreaMin(e.target.value)}
              className={inputClass}
            />
          </label>
          <label className={labelClass}>
            면적 최대(㎡)
            <input
              type="number"
              min={0}
              step="0.1"
              value={areaMax}
              onChange={(e) => setAreaMax(e.target.value)}
              className={inputClass}
            />
          </label>
        </div>
        </div>

        <div className={`${panelBlock} flex min-h-0 flex-col`}>
        <h3 className="border-b border-blue-100/75 pb-2.5 text-base font-semibold text-slate-900">
          회사(직장)까지 거리
        </h3>
        <p className="mt-4 text-pretty text-sm leading-relaxed text-slate-600">
          회사 주소를 넣은 뒤{' '}
          <strong className="font-semibold text-slate-800">「주소 적용」</strong>을
          누르면 표의 <strong className="font-semibold text-slate-800">거리</strong>와{' '}
          <strong className="font-semibold text-slate-800">길찾기</strong>가
          켜져요. 거리는 직선 거리(km)이고, 길찾기는 카카오맵에서 도로 기준 안내로
          이어집니다.
        </p>
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end">
          <label className={`${labelClass} min-w-0 flex-1`}>
            회사 주소
            <input
              type="text"
              value={workplaceInput}
              onChange={(e) => setWorkplaceInput(e.target.value)}
              className={inputClass}
              placeholder="예: 서울 강남구 테헤란로 152"
              onKeyDown={(e) => {
                if (e.key === 'Enter') void applyWorkplace()
              }}
            />
          </label>
          <button
            type="button"
            onClick={() => void applyWorkplace()}
            disabled={geoPending}
            className={`${btnPrimary} shrink-0`}
          >
            {geoPending ? '주소 확인 중…' : '주소 적용'}
          </button>
        </div>
        {geoError ? (
          <p
            className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm leading-relaxed text-red-800"
            role="alert"
          >
            {geoError}
          </p>
        ) : null}
        <div className="mt-5">
          <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={sortByDistance}
              onChange={(e) => setSortByDistance(e.target.checked)}
              disabled={!workplace}
              className={`mt-0.5 ${checkboxInput}`}
            />
            <span>
              <span className="font-medium">가까운 순 정렬</span>
              {!workplace ? (
                <span className="mt-1 block text-xs font-normal leading-relaxed text-slate-500">
                  회사 주소를 적용하면 이 옵션을 켤 수 있어요.
                </span>
              ) : null}
            </span>
          </label>
        </div>
        </div>
      </div>

      <div className="grid min-h-0 gap-8 lg:grid-cols-2 lg:items-stretch lg:min-h-[min(70vh,36rem)]">
        <div className="flex h-full min-h-0 min-w-0 flex-col gap-4">
          <div className="flex min-h-17 shrink-0 flex-wrap items-end justify-between gap-x-4 gap-y-2 border-b border-blue-100/75 pb-3">
            <div className="min-w-0 space-y-1">
              <h3 className="text-sm font-semibold tracking-tight text-slate-800">
                세대 표
              </h3>
              <p className="max-w-md text-xs leading-relaxed text-slate-500">
                행을 누르면 오른쪽 지도가 그 위치로 맞춰져요. 길찾기 링크는 행
                선택과 따로 동작해요.
              </p>
            </div>
            <span className="shrink-0 text-right text-xs tabular-nums leading-none text-slate-500">
              전체 {rows.length.toLocaleString('ko-KR')}세대
              <span className="text-slate-400"> · </span>
              페이지당 {PAGE_SIZE}개
            </span>
          </div>
          <div
            className={`${tableWrap} flex min-h-0 flex-1 flex-col overflow-hidden`}
          >
            <div
              className={`${tableScroll} min-h-0 flex-1 overflow-x-auto overflow-y-auto`}
            >
              <table className="w-full min-w-176 text-left">
                <thead className={tableHead}>
                  {table.getHeaderGroups().map((hg) => (
                    <tr key={hg.id}>
                      {hg.headers.map((h) => (
                        <th
                          key={h.id}
                          className={thClassForColumn(h.column.id)}
                        >
                          {flexRender(h.column.columnDef.header, h.getContext())}
                        </th>
                      ))}
                    </tr>
                  ))}
                </thead>
                <tbody className="bg-white">
                  {table.getRowModel().rows.length === 0 ? (
                    <tr className={tableRow}>
                      <td
                        colSpan={columns.length}
                        className={`${tableTd} py-10 text-center text-slate-500`}
                      >
                        조건에 맞는 세대가 없습니다. 필터 숫자를 조금 넓혀 보세요.
                      </td>
                    </tr>
                  ) : (
                    table.getRowModel().rows.map((row) => {
                      const id = row.original.id
                      const active = selectedHouseId === id
                      return (
                        <tr
                          key={row.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => setSelectedHouseId(id)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault()
                              setSelectedHouseId(id)
                            }
                          }}
                          className={`${tableRow} cursor-pointer transition-colors ${
                            active
                              ? 'bg-blue-50 ring-1 ring-inset ring-blue-300/90 hover:bg-blue-50/90'
                              : ''
                          }`}
                        >
                          {row.getVisibleCells().map((cell) => (
                            <td
                              key={cell.id}
                              className={tdClassForColumn(cell.column.id)}
                            >
                              {flexRender(
                                cell.column.columnDef.cell,
                                cell.getContext(),
                              )}
                            </td>
                          ))}
                        </tr>
                      )
                    })
                  )}
                </tbody>
              </table>
            </div>
            {rows.length > 0 ? (
              <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-blue-100/85 bg-blue-50/40 px-4 py-3">
                <p className="text-xs tabular-nums text-slate-600">
                  {table.getPageCount() > 0 ? (
                    <>
                      {pagination.pageIndex + 1} / {table.getPageCount()} 페이지
                    </>
                  ) : null}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className={`${btnSecondary} min-h-10 min-w-18 px-3 py-2 text-xs`}
                    disabled={!table.getCanPreviousPage()}
                    onClick={() => table.previousPage()}
                  >
                    이전
                  </button>
                  <button
                    type="button"
                    className={`${btnSecondary} min-h-10 min-w-18 px-3 py-2 text-xs`}
                    disabled={!table.getCanNextPage()}
                    onClick={() => table.nextPage()}
                  >
                    다음
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex h-full min-h-0 min-w-0 flex-col gap-4">
          <div className="flex min-h-17 shrink-0 items-end border-b border-blue-100/75 pb-3">
            <h3 className="text-sm font-semibold tracking-tight text-slate-800">
              지도
            </h3>
          </div>
          <div className="min-h-0 flex-1">
            <MapView
              className="h-full min-h-0"
              houses={rows}
              selectedHouseId={selectedHouseId}
              onSelectHouse={onSelectHouse}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
