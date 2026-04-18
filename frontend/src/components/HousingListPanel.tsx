import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
} from '@tanstack/react-table'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { geocodeAddress } from '../api/geocode'
import { uploadExcel } from '../api/announcements'
import {
  loadHousingFilters,
  saveHousingFilters,
} from '../lib/filterStorage'
import { calculateDistance } from '../utils/distance'
import { MapView } from './MapView'
import {
  btnPrimary,
  btnSecondary,
  card,
  inputClass,
  labelClass,
  tableHead,
  tableRow,
  tableScroll,
  tableTd,
  tableTh,
  tableWrap,
} from '../lib/ui-styles'
import type { House } from '../types/models'

type Row = House & { distanceKm: number | null }

export function HousingListPanel({
  announcementId,
  houses,
}: {
  announcementId: string
  houses: House[]
}) {
  const queryClient = useQueryClient()
  const [roomsMin, setRoomsMin] = useState('')
  const [areaMin, setAreaMin] = useState('')
  const [areaMax, setAreaMax] = useState('')
  const [priceMin, setPriceMin] = useState('')
  const [priceMax, setPriceMax] = useState('')
  const [workplaceInput, setWorkplaceInput] = useState('')
  const [workplace, setWorkplace] = useState<{ lat: number; lng: number } | null>(
    null,
  )
  const [sortByDistance, setSortByDistance] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [selectedHouseId, setSelectedHouseId] = useState<string | null>(null)
  const [geoError, setGeoError] = useState<string | null>(null)
  const [geoPending, setGeoPending] = useState(false)

  useEffect(() => {
    const s = loadHousingFilters(announcementId)
    setRoomsMin(s?.roomsMin ?? '')
    setAreaMin(s?.areaMin ?? '')
    setAreaMax(s?.areaMax ?? '')
    setPriceMin(s?.priceMin ?? '')
    setPriceMax(s?.priceMax ?? '')
    setWorkplaceInput(s?.workplaceAddress ?? '')
    setWorkplace(s?.workplace ?? null)
    setSortByDistance(s?.sortByDistance ?? false)
    setSelectedHouseId(null)
  }, [announcementId])

  useEffect(() => {
    saveHousingFilters(announcementId, {
      roomsMin,
      areaMin,
      areaMax,
      priceMin,
      priceMax,
      workplaceAddress: workplaceInput,
      workplace,
      sortByDistance,
    })
  }, [
    announcementId,
    roomsMin,
    areaMin,
    areaMax,
    priceMin,
    priceMax,
    workplaceInput,
    workplace,
    sortByDistance,
  ])

  const onSelectHouse = useCallback((id: string) => {
    setSelectedHouseId(id)
  }, [])

  const uploadMut = useMutation({
    mutationFn: () => {
      if (!file) throw new Error('파일을 선택하세요.')
      return uploadExcel(announcementId, file)
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['announcement', announcementId] })
      setFile(null)
    },
  })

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
    const pMin = priceMin === '' ? null : Number(priceMin)
    const pMax = priceMax === '' ? null : Number(priceMax)

    const list = houses.filter((h) => {
      if (rMin !== null && !Number.isNaN(rMin) && h.rooms < rMin) return false
      if (aMin !== null && !Number.isNaN(aMin) && h.area < aMin) return false
      if (aMax !== null && !Number.isNaN(aMax) && h.area > aMax) return false
      if (pMin !== null && !Number.isNaN(pMin) && h.price < pMin) return false
      if (pMax !== null && !Number.isNaN(pMax) && h.price > pMax) return false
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
    priceMin,
    priceMax,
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

  const columns = useMemo<ColumnDef<Row>[]>(
    () => [
      {
        accessorKey: 'region',
        header: '지역',
        cell: ({ getValue }) => (
          <span className="text-slate-800">{String(getValue())}</span>
        ),
      },
      {
        accessorKey: 'rooms',
        header: '방',
        cell: ({ getValue }) => (
          <span className="tabular-nums text-slate-700">{String(getValue())}</span>
        ),
      },
      {
        accessorKey: 'area',
        header: '면적(㎡)',
        cell: ({ getValue }) => (
          <span className="tabular-nums text-slate-700">
            {Number(getValue()).toFixed(1)}
          </span>
        ),
      },
      {
        accessorKey: 'price',
        header: '가격(원)',
        cell: ({ getValue }) => (
          <span className="tabular-nums text-slate-700">
            {Number(getValue()).toLocaleString('ko-KR', {
              maximumFractionDigits: 0,
            })}
          </span>
        ),
      },
      {
        id: 'distance',
        header: '거리(km)',
        cell: ({ row }) => {
          const d = row.original.distanceKm
          return (
            <span className="tabular-nums text-slate-600">
              {d == null ? '—' : d.toFixed(2)}
            </span>
          )
        },
      },
    ],
    [],
  )

  const table = useReactTable({
    data: rows,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <div className="space-y-6">
      <div className={`${card} p-3 sm:p-4`}>
        <h3 className="text-base font-semibold text-slate-900">세대 필터</h3>
        <p className="mt-1 text-sm text-slate-500">
          방·면적·가격 범위로 세대를 좁힙니다. 설정은 이 브라우저에 저장됩니다.
        </p>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
          <label className={labelClass}>
            가격 최소(원)
            <input
              type="number"
              min={0}
              value={priceMin}
              onChange={(e) => setPriceMin(e.target.value)}
              className={inputClass}
            />
          </label>
          <label className={labelClass}>
            가격 최대(원)
            <input
              type="number"
              min={0}
              value={priceMax}
              onChange={(e) => setPriceMax(e.target.value)}
              className={inputClass}
            />
          </label>
        </div>
      </div>

      <div className={`${card} p-3 sm:p-4`}>
        <h3 className="text-base font-semibold text-slate-900">회사·직장 기준 거리</h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-500">
          주소를 입력하면 서버에서 카카오 주소 검색 API로 좌표를 구하고, Haversine
          공식으로 거리를 계산합니다.
        </p>
        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end">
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
            {geoPending ? '좌표 변환 중…' : '좌표 적용'}
          </button>
        </div>
        {geoError ? (
          <p className="mt-3 text-sm text-red-700">{geoError}</p>
        ) : null}
        <label className="mt-4 flex cursor-pointer items-center gap-2.5 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={sortByDistance}
            onChange={(e) => setSortByDistance(e.target.checked)}
            disabled={!workplace}
            className="size-4 rounded border-[#e5e7eb] text-blue-600 focus:ring-blue-500/20"
          />
          가까운 순 정렬
        </label>
        {workplace ? (
          <p className="mt-3 text-xs tabular-nums text-slate-500">
            적용 좌표: {workplace.lat.toFixed(5)}, {workplace.lng.toFixed(5)}
          </p>
        ) : null}
      </div>

      <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
        <div className="min-w-0 space-y-3">
          <h3 className="text-sm font-semibold text-slate-800">세대 목록</h3>
          <div className={tableWrap}>
            <div className={tableScroll}>
              <table className="w-full min-w-[680px] text-left">
                <thead className={tableHead}>
                  {table.getHeaderGroups().map((hg) => (
                    <tr key={hg.id}>
                      {hg.headers.map((h) => (
                        <th key={h.id} className={tableTh}>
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
                        조건에 맞는 세대가 없습니다.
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
                              ? 'bg-blue-50 ring-1 ring-inset ring-blue-200 hover:bg-blue-50/90'
                              : 'hover:bg-slate-50/80'
                          }`}
                        >
                          {row.getVisibleCells().map((cell) => (
                            <td key={cell.id} className={tableTd}>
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
          </div>
        </div>

        <div className="min-w-0 lg:sticky lg:top-4">
          <h3 className="mb-3 text-sm font-semibold text-slate-800">위치</h3>
          <MapView
            houses={rows}
            selectedHouseId={selectedHouseId}
            onSelectHouse={onSelectHouse}
          />
        </div>
      </div>

      <div className="rounded-xl border border-dashed border-[#e5e7eb] bg-[#f8fafc] p-3 sm:p-4">
        <h3 className="text-base font-semibold text-slate-900">엑셀 업로드</h3>
        <p className="mt-1 text-sm text-slate-500">
          동일 공고의 세대 목록을 엑셀로 덮어씁니다. (지역·방·면적·금액 열 필요)
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="file"
            accept=".xlsx,.xls"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="cursor-pointer text-sm text-slate-600 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-white file:px-3 file:py-2 file:text-sm file:font-medium file:text-slate-700 file:shadow-sm file:ring-1 file:ring-[#e5e7eb]"
          />
          <button
            type="button"
            disabled={!file || uploadMut.isPending}
            onClick={() => uploadMut.mutate()}
            className={btnSecondary}
          >
            {uploadMut.isPending ? '업로드 중…' : '업로드'}
          </button>
        </div>
        {uploadMut.isError ? (
          <p className="mt-3 text-sm text-red-700">
            {(uploadMut.error as Error).message}
          </p>
        ) : null}
        {uploadMut.isSuccess ? (
          <p className="mt-3 text-sm font-medium text-blue-800">
            {uploadMut.data.count}건 반영되었습니다.
          </p>
        ) : null}
      </div>
    </div>
  )
}
