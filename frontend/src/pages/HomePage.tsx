import { useEffect, useMemo, useState } from 'react'
import { AnnouncementsTable } from '../components/AnnouncementsTable'
import { PageLayout } from '../components/PageLayout'
import { TableSkeleton } from '../components/Skeleton'
import { useAnnouncementsQuery } from '../hooks/useAnnouncementsQuery'
import {
  loadListFilters,
  saveListFilters,
} from '../lib/filterStorage'
import {
  btnPrimary,
  btnSecondary,
  inputClass,
  labelClass,
  segmentBtn,
  segmentBtnActive,
  segmentBtnInactive,
  segmentGroup,
  selectClass,
} from '../lib/ui-styles'

const PAGE_SIZE = 15

export function HomePage() {
  const saved = loadListFilters()
  const [region, setRegion] = useState(saved?.region ?? '')
  const [status, setStatus] = useState(saved?.status ?? '')
  const [listingType, setListingType] = useState(saved?.listingType ?? '')
  const [title, setTitle] = useState(saved?.title ?? '')
  const [noticeCategory, setNoticeCategory] = useState(
    saved?.noticeCategory ?? '',
  )
  const [postedFrom, setPostedFrom] = useState(saved?.postedFrom ?? '')
  const [postedTo, setPostedTo] = useState(saved?.postedTo ?? '')
  const [page, setPage] = useState(1)

  useEffect(() => {
    saveListFilters({
      region,
      status,
      listingType,
      title,
      noticeCategory,
      postedFrom,
      postedTo,
    })
  }, [
    region,
    status,
    listingType,
    title,
    noticeCategory,
    postedFrom,
    postedTo,
  ])

  const goFirstPage = () => setPage(1)

  const query = useMemo(
    () => ({
      region: region || undefined,
      status: status || undefined,
      listingType: listingType || undefined,
      title: title || undefined,
      noticeCategory: noticeCategory || undefined,
      postedFrom: postedFrom || undefined,
      postedTo: postedTo || undefined,
      page,
      limit: PAGE_SIZE,
    }),
    [
      region,
      status,
      listingType,
      title,
      noticeCategory,
      postedFrom,
      postedTo,
      page,
    ],
  )

  const { data, isPending, isError, error, refetch } =
    useAnnouncementsQuery(query)

  const listingKindControl = (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <span className="relative shrink-0 border-l-[3px] border-blue-600 bg-linear-to-r from-blue-50/80 to-transparent py-1.5 pl-3 pr-2 text-base font-semibold tracking-tight text-slate-800 sm:text-lg">
        공고 유형
      </span>
      <div className={segmentGroup} role="group" aria-label="임대·분양">
        <button
          type="button"
          className={`${segmentBtn} ${!listingType ? segmentBtnActive : segmentBtnInactive}`}
          onClick={() => {
            setListingType('')
            goFirstPage()
          }}
        >
          전체
        </button>
        <button
          type="button"
          className={`${segmentBtn} ${listingType === 'RENT' ? segmentBtnActive : segmentBtnInactive}`}
          onClick={() => {
            setListingType('RENT')
            goFirstPage()
          }}
        >
          임대주택
        </button>
        <button
          type="button"
          className={`${segmentBtn} ${listingType === 'SALE' ? segmentBtnActive : segmentBtnInactive}`}
          onClick={() => {
            setListingType('SALE')
            goFirstPage()
          }}
        >
          분양주택
        </button>
      </div>
    </div>
  )

  const sidebar = (
    <>
      <div className="border-b border-[#e5e7eb] pb-4">
        <h2 className="text-base font-semibold text-slate-900">필터</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
          공고명·유형·지역·상태·게시일로 좁혀 검색합니다.
        </p>
      </div>
      <div className="space-y-4">
        <label className={labelClass}>
          공고명
          <input
            value={title}
            onChange={(e) => {
              setTitle(e.target.value)
              goFirstPage()
            }}
            className={inputClass}
            placeholder="제목 일부로 검색"
          />
        </label>
        <label className={labelClass}>
          유형
          <input
            value={noticeCategory}
            onChange={(e) => {
              setNoticeCategory(e.target.value)
              goFirstPage()
            }}
            className={inputClass}
            placeholder="예: 행복주택, 매입임대"
          />
        </label>
        <label className={labelClass}>
          지역
          <input
            value={region}
            onChange={(e) => {
              setRegion(e.target.value)
              goFirstPage()
            }}
            className={inputClass}
            placeholder="예: 강남, 성남"
          />
        </label>
        <label className={labelClass}>
          상태
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value)
              goFirstPage()
            }}
            className={selectClass}
          >
            <option value="">전체</option>
            <option value="공고중">공고중</option>
            <option value="접수중">접수중</option>
            <option value="접수마감">접수마감</option>
            <option value="정정공고중">정정공고중</option>
          </select>
        </label>
        <div className="w-full min-w-0">
          <span className={labelClass}>게시일 (시작일 ~ 마감일)</span>
          <div className="mt-2 flex w-full min-w-0 flex-col gap-2 sm:flex-row sm:items-stretch sm:gap-2">
            <input
              type="date"
              value={postedFrom}
              onChange={(e) => {
                setPostedFrom(e.target.value)
                goFirstPage()
              }}
              className={`${inputClass} mt-0 min-w-0 flex-1`}
            />
            <span className="hidden shrink-0 self-center text-center text-sm text-slate-400 sm:inline">
              ~
            </span>
            <input
              type="date"
              value={postedTo}
              onChange={(e) => {
                setPostedTo(e.target.value)
                goFirstPage()
              }}
              className={`${inputClass} mt-0 min-w-0 flex-1`}
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2 border-t border-[#e5e7eb] pt-4 sm:flex-row">
        <button
          type="button"
          onClick={() => refetch()}
          className={`${btnPrimary} w-full sm:flex-1`}
        >
          목록 새로고침
        </button>
      </div>
    </>
  )

  return (
    <PageLayout sidebar={sidebar}>
      <div className="space-y-6">
        <header className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            공고 목록
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-slate-600">
            청약 공고를 한곳에서 확인하고, 조건에 맞는 단지를 빠르게 찾을 수
            있습니다.
          </p>
        </header>

        <div className="rounded-xl border border-[#e5e7eb] bg-white px-2 py-3 shadow-sm sm:px-3">
          {listingKindControl}
        </div>

        {isPending ? <TableSkeleton rows={PAGE_SIZE} /> : null}

        {isError ? (
          <div className="rounded-xl border border-red-200 bg-red-50/80 p-3 text-sm text-red-900 shadow-sm sm:p-4">
            <p className="font-semibold">데이터를 불러오지 못했습니다.</p>
            <p className="mt-2 leading-relaxed opacity-90">
              {(error as Error).message}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-red-800/90">
              <code className="rounded-md bg-red-100/80 px-1.5 py-0.5 font-mono text-[0.8rem]">
                VITE_API_URL
              </code>
              과 백엔드 실행 여부를 확인해 주세요.
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-4 inline-flex cursor-pointer items-center justify-center rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-medium text-red-900 shadow-sm transition hover:bg-red-50 focus-visible:outline focus-visible:ring-2 focus-visible:ring-red-500/20"
            >
              다시 시도
            </button>
          </div>
        ) : null}

        {data && !isPending ? (
          <>
            <AnnouncementsTable data={data.items} />
            {data.total > 0 ? (
              <div className="flex flex-col items-stretch justify-between gap-3 rounded-xl border border-[#e5e7eb] bg-white px-3 py-3 shadow-sm sm:flex-row sm:items-center sm:px-4">
                <p className="text-center text-sm text-slate-600 sm:text-left">
                  총{' '}
                  <span className="font-semibold tabular-nums text-slate-900">
                    {data.total}
                  </span>
                  건 ·{' '}
                  <span className="tabular-nums">
                    {data.page} / {Math.max(1, Math.ceil(data.total / data.pageSize))}
                  </span>
                  페이지
                </p>
                <div className="flex items-center justify-center gap-2">
                  <button
                    type="button"
                    disabled={data.page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className={btnSecondary}
                  >
                    이전
                  </button>
                  <button
                    type="button"
                    disabled={
                      data.page >=
                      Math.max(1, Math.ceil(data.total / data.pageSize))
                    }
                    onClick={() => setPage((p) => p + 1)}
                    className={btnSecondary}
                  >
                    다음
                  </button>
                </div>
              </div>
            ) : null}
          </>
        ) : null}
      </div>
    </PageLayout>
  )
}
