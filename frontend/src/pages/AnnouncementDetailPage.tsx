import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { HousingListPanel } from '../components/HousingListPanel'
import { PageLayout } from '../components/PageLayout'
import { CardSkeleton, TableSkeleton } from '../components/Skeleton'
import { ListingTypeBadge, StatusBadge } from '../components/StatusBadge'
import { useAnnouncementDetailQuery } from '../hooks/useAnnouncementDetailQuery'
import { mockAiSummary } from '../lib/mockSummary'
import {
  card,
  linkAccent,
  tableHead,
  tableRow,
  tableTd,
  tableTh,
} from '../lib/ui-styles'

type Tab = 'houses' | 'conditions' | 'schedule'

export function AnnouncementDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [tab, setTab] = useState<Tab>('houses')

  const { data, isPending, isError, error } = useAnnouncementDetailQuery(id)

  if (!id) {
    return (
      <PageLayout>
        <p className="text-sm text-slate-600">잘못된 경로입니다.</p>
      </PageLayout>
    )
  }

  const pdfSrc = data?.pdfUrl ?? data?.url

  return (
    <PageLayout>
      <div className="space-y-6">
        <Link
          to="/"
          className={`${linkAccent} inline-flex text-sm font-medium`}
        >
          ← 목록으로
        </Link>

        {isPending ? (
          <div className="space-y-6">
            <CardSkeleton />
            <TableSkeleton rows={4} />
          </div>
        ) : null}

        {isError ? (
          <div className="rounded-xl border border-red-200 bg-red-50/80 p-5 text-sm text-red-900 shadow-sm">
            {(error as Error).message}
          </div>
        ) : null}

        {data ? (
          <>
            <section className={`${card} p-3 sm:p-4`}>
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge value={data.status} />
                <ListingTypeBadge value={data.listingType} />
              </div>
              <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
                {data.title}
              </h1>
              <p className="mt-2 text-base text-slate-600">{data.region}</p>
              <div className="mt-6 rounded-xl border border-[#e5e7eb] bg-[#f8fafc] p-3 text-sm leading-relaxed text-slate-800 sm:p-4">
                {mockAiSummary(data)}
              </div>
            </section>

            <section className={`${card} overflow-hidden`}>
              <div className="border-b border-[#e5e7eb] px-2 py-3 sm:px-3">
                <h2 className="text-base font-semibold text-slate-900">
                  공고 문서
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  PDF가 없으면 안내 페이지 URL을 표시합니다.
                </p>
              </div>
              <iframe
                title="공고 PDF"
                src={pdfSrc ?? undefined}
                className="h-[min(28rem,70vh)] w-full bg-slate-100"
              />
            </section>

            <section className={`${card} overflow-hidden`}>
              <div className="border-b border-[#e5e7eb] px-2 py-2 sm:px-3">
                <div className="flex flex-wrap gap-1 p-1">
                  {(
                    [
                      ['houses', '세대 목록'],
                      ['conditions', '자격·요건'],
                      ['schedule', '일정'],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setTab(key)}
                      className={`cursor-pointer rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                        tab === key
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="p-3 sm:p-4">
                {tab === 'houses' ? (
                  <HousingListPanel
                    announcementId={data.id}
                    houses={data.houses}
                  />
                ) : null}
                {tab === 'conditions' ? <ConditionsPanel /> : null}
                {tab === 'schedule' ? <SchedulePanel /> : null}
              </div>
            </section>
          </>
        ) : null}
      </div>
    </PageLayout>
  )
}

function ConditionsPanel() {
  return (
    <div className="space-y-4 text-sm leading-relaxed text-slate-700">
      <p className="text-sm text-slate-500">아래는 이해를 돕기 위한 모의 데이터입니다.</p>
      <ul className="list-disc space-y-3 pl-5 marker:text-slate-300">
        <li>해당 지역 거주 또는 근무 요건 (예시)</li>
        <li>무주택 세대주 및 소득 기준 충족 (예시)</li>
        <li>청약통장 가입 기간·납입 횟수 (예시)</li>
        <li>세대주 및 배우자 합산 자산 한도 (예시)</li>
      </ul>
    </div>
  )
}

function SchedulePanel() {
  const rows = [
    { step: '모집공고', date: '2026-04-01 ~ 2026-04-07' },
    { step: '접수', date: '2026-04-08 ~ 2026-04-12' },
    { step: '당첨자 발표', date: '2026-04-20 (예정)' },
  ]
  return (
    <div className="overflow-hidden rounded-xl border border-[#e5e7eb] bg-white shadow-sm">
      <table className="w-full text-left">
        <thead className={tableHead}>
          <tr>
            <th className={tableTh}>단계</th>
            <th className={tableTh}>일정</th>
          </tr>
        </thead>
        <tbody className="bg-white">
          {rows.map((r) => (
            <tr key={r.step} className={tableRow}>
              <td className={`${tableTd} font-medium text-slate-900`}>
                {r.step}
              </td>
              <td className={`${tableTd} text-slate-600`}>{r.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t border-[#e5e7eb] px-2 py-3 text-xs text-slate-500 sm:px-3">
        실제 일정은 공고 원문을 반드시 확인하세요.
      </p>
    </div>
  )
}
