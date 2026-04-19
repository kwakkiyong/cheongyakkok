import { useMutation } from '@tanstack/react-query'
import { useRef, useState } from 'react'
import { parseHousingFile } from '../api/parse-housing'
import { HousingListPanel } from '../components/HousingListPanel'
import { PageLayout } from '../components/PageLayout'
import {
  btnPrimary,
  eyebrowClass,
  formatBadgeClass,
  surfaceHero,
} from '../lib/ui-styles'
import type { House } from '../types/models'

const FILE_ACCEPT =
  '.xlsx,.xls,.csv,.pdf,application/pdf,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'

function FormatBadges() {
  return (
    <p className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
      <span className="text-slate-600">지원 형식</span>
      {['.xlsx', '.xls', '.csv', '.pdf'].map((ext) => (
        <span key={ext} className={formatBadgeClass}>
          {ext}
        </span>
      ))}
    </p>
  )
}

type UploadHousingCardProps = {
  isPending: boolean
  onPickFile: (file: File) => void
  error: Error | null
  lastMeta: string | null
  rowCount: number
  hasList: boolean
}

function UploadHousingCard({
  isPending,
  onPickFile,
  error,
  lastMeta,
  rowCount,
  hasList,
}: UploadHousingCardProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragOver, setDragOver] = useState(false)
  const [panelOpen, setPanelOpen] = useState(false)

  const busy = isPending

  const handleFileList = (list: FileList | null) => {
    const f = list?.[0]
    if (f) onPickFile(f)
  }

  const uploadIntro = hasList ? (
    <>
      <p className={eyebrowClass}>다른 파일</p>
      <h2 className="mt-2 text-balance text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
        목록을 바꾸려면 파일을 다시 올려 주세요
      </h2>
      <p className="mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-slate-600">
        새 파일을 분석하면 아래 표·지도가 모두 교체됩니다.
      </p>
    </>
  ) : (
    <>
      <p className={eyebrowClass}>파일 업로드</p>
      <h2 className="mt-2 text-balance text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
        주택 목록 파일을 올려 주세요
      </h2>
      <p className="mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-slate-600">
        PDF는 LLM으로 표를 읽어 오므로 Excel·CSV보다 시간이 더 걸릴 수 있습니다.
      </p>
    </>
  )

  const dropZone = (
    <div
      className={`mt-6 rounded-xl border-2 border-dashed px-4 py-8 text-center transition-[background-color,border-color] duration-200 sm:px-8 sm:py-10 ${
        busy
          ? 'border-blue-200/90 bg-linear-to-b from-blue-50/80 to-slate-50/40'
          : dragOver
            ? 'border-blue-400 bg-blue-50/60'
            : 'border-blue-100/90 bg-blue-50/25'
      } ${busy ? 'pointer-events-none' : ''}`}
      onDragEnter={(e) => {
        e.preventDefault()
        e.stopPropagation()
        if (!busy) setDragOver(true)
      }}
      onDragLeave={(e) => {
        e.preventDefault()
        e.stopPropagation()
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setDragOver(false)
        }
      }}
      onDragOver={(e) => {
        e.preventDefault()
        e.stopPropagation()
      }}
      onDrop={(e) => {
        e.preventDefault()
        e.stopPropagation()
        setDragOver(false)
        if (!busy) handleFileList(e.dataTransfer.files)
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept={FILE_ACCEPT}
        disabled={busy}
        className="sr-only"
        onChange={(e) => {
          handleFileList(e.target.files)
          e.target.value = ''
        }}
      />
      {busy ? (
        <div
          className="upload-pending-fade mx-auto flex max-w-md flex-col items-center px-2"
          role="status"
          aria-live="polite"
          aria-busy="true"
        >
          <div
            className="upload-pending-dots mb-6 flex items-center gap-2"
            aria-hidden
          >
            <span />
            <span />
            <span />
          </div>
          <p className="text-base font-semibold text-slate-900">
            목록을 읽고 정리하는 중이에요
          </p>
          <p className="mt-2 text-pretty text-sm leading-relaxed text-slate-600">
            표와 주소를 확인하고 있어요. PDF는 Excel·CSV보다 조금 더 걸릴 수 있어요.
          </p>
          <div className="upload-pending-bar mt-8 w-full max-w-56" />
          <p className="mt-4 text-xs text-slate-500">
            창을 닫지 않아도 괜찮아요
          </p>
        </div>
      ) : (
        <>
          <div
            className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl border border-blue-100 bg-blue-50/40 text-blue-700 shadow-sm"
            aria-hidden
          >
            <svg
              className="h-7 w-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.75}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 16V4m0 0l4 4m-4-4L8 8M4 15v2a2 2 0 002 2h12a2 2 0 002-2v-2"
              />
            </svg>
          </div>
          <p className="text-sm font-semibold text-slate-800">
            파일을 끌어다 놓거나 아래에서 선택
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-500">
            한 번에 하나의 파일만 처리합니다
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              disabled={busy}
              onClick={() => inputRef.current?.click()}
              className={btnPrimary}
            >
              파일 선택
            </button>
          </div>
        </>
      )}
    </div>
  )

  const body = (
    <>
      {uploadIntro}
      <div className="mt-6">
        <FormatBadges />
      </div>
      {dropZone}
    </>
  )

  const errorBlock =
    error != null ? (
      <p className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm leading-relaxed text-red-800">
        {error.message}
      </p>
    ) : null

  if (!hasList) {
    return (
      <section className={`${surfaceHero} p-6 sm:p-8`}>
        {body}
        {errorBlock}
      </section>
    )
  }

  return (
    <section className={surfaceHero}>
      <details
        className="group overflow-hidden rounded-2xl"
        open={panelOpen}
        onToggle={(e) => setPanelOpen(e.currentTarget.open)}
      >
        <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 text-left marker:hidden sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden">
          <div className="min-w-0">
            <p className={eyebrowClass}>불러온 목록</p>
            {lastMeta != null && rowCount > 0 ? (
              <p className="mt-1 text-sm text-slate-800">
                {lastMeta} ·{' '}
                <strong className="font-semibold text-slate-900">{rowCount}</strong>
                세대
              </p>
            ) : (
              <p className="mt-1 text-sm text-slate-600">목록이 준비되었습니다.</p>
            )}
          </div>
          <span className="shrink-0 rounded-lg border border-blue-200/70 bg-blue-50/50 px-3 py-1.5 text-xs font-medium text-blue-800 shadow-sm">
            {panelOpen ? '접기' : '펼치기'}
          </span>
        </summary>
        <div className="border-t border-blue-100/70 px-6 pb-8 pt-4 sm:px-8">{body}</div>
      </details>
      <div className="px-5 pb-5 sm:px-6">{errorBlock}</div>
    </section>
  )
}

const stepBadgeClass =
  'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-200/70 bg-blue-50/70 text-base font-semibold tabular-nums text-blue-800 shadow-sm'

function UploadEmptyState() {
  return (
    <div className="space-y-8">
      <div className={`${surfaceHero} p-6 sm:p-8`}>
        <p className={eyebrowClass}>처음 오셨다면</p>
        <h2 className="mt-2 text-balance text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          공고 주택 목록만 있으면 됩니다
        </h2>
        <p className="mt-3 max-w-3xl text-pretty text-sm leading-relaxed text-slate-600 sm:text-base">
          표·지도·필터·직장 거리까지 한 화면에서 조정할 수 있습니다.
        </p>

        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          <li className="flex gap-3 rounded-xl border border-blue-100/60 bg-blue-50/35 p-4 sm:p-5">
            <span className={stepBadgeClass}>1</span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900">목록 넣기</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                위 칸에 .xlsx·.csv·PDF를 올립니다.
              </p>
            </div>
          </li>
          <li className="flex gap-3 rounded-xl border border-blue-100/60 bg-blue-50/35 p-4 sm:p-5">
            <span className={stepBadgeClass}>2</span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900">조건 맞추기</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                지역·방·면적으로 후보를 줄입니다.
              </p>
            </div>
          </li>
          <li className="flex gap-3 rounded-xl border border-blue-100/60 bg-blue-50/35 p-4 sm:p-5">
            <span className={stepBadgeClass}>3</span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900">출퇴근 거리</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                회사와 가까운 순으로 볼 수 있습니다.
              </p>
            </div>
          </li>
        </ul>
      </div>

      <div className="rounded-2xl border border-dashed border-blue-300/80 bg-blue-50 px-6 py-11 text-center shadow-[0_1px_2px_rgba(30,64,175,0.06)] ring-1 ring-blue-950/[0.05] sm:px-8">
        <p className="text-pretty text-sm font-semibold text-slate-700">
          업로드 후 아래에 세대 표와 지도가 붙습니다.
        </p>
        <p className="mx-auto mt-3 max-w-lg text-pretty text-xs leading-relaxed text-slate-600">
          표에서 행을 누르면 지도가 그 위치로 맞춰집니다.
        </p>
      </div>
    </div>
  )
}

export function HomePage() {
  const [houses, setHouses] = useState<House[]>([])
  const [panelKey, setPanelKey] = useState(0)
  const [lastMeta, setLastMeta] = useState<string | null>(null)

  const parseMut = useMutation({
    mutationFn: (file: File) => parseHousingFile(file),
    onSuccess: (data) => {
      setHouses(
        data.rows.map((r) => ({
          id: crypto.randomUUID(),
          ...r,
        })),
      )
      setPanelKey((k) => k + 1)
      setLastMeta(
        data.mappingSource === 'pdf-llm'
          ? 'PDF → LLM 추출'
          : `엑셀 열 매핑: ${data.mappingSource}`,
      )
    },
  })

  return (
    <PageLayout>
      <div className="space-y-10 sm:space-y-12">
        <header className="flex items-start gap-4 sm:gap-5">
          <span
            className="mt-1.5 h-10 w-1.5 shrink-0 rounded-full bg-blue-600 sm:mt-2 sm:h-11"
            aria-hidden
          />
          <div className="min-w-0 space-y-3">
            <p className={eyebrowClass}>분석</p>
            <h1 className="text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              주택 목록 분석
            </h1>
            <p className="max-w-3xl text-pretty text-sm leading-relaxed text-slate-600 sm:text-base">
              주택 명단을 표·지도로 보여 주며, 회사 주소가 있으면 가까운 단지부터 볼 수 있습니다.
            </p>
          </div>
        </header>

        <UploadHousingCard
          key={houses.length > 0 ? `upload-${panelKey}` : 'upload-empty'}
          isPending={parseMut.isPending}
          onPickFile={(file) => parseMut.mutate(file)}
          error={parseMut.isError ? (parseMut.error as Error) : null}
          lastMeta={lastMeta}
          rowCount={houses.length}
          hasList={houses.length > 0}
        />

        {houses.length > 0 ? (
          <HousingListPanel key={panelKey} houses={houses} storageKey="upload" />
        ) : (
          <UploadEmptyState />
        )}
      </div>
    </PageLayout>
  )
}
