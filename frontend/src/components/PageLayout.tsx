import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { pageBg, shell } from '../lib/ui-styles'

/** 뷰포트 너비의 70% — 가운데 정렬, 좁은 화면에서는 부모를 넘지 않음 */
const shellInner =
  'mx-auto w-[70vw] max-w-full px-4 sm:px-5'

type PageLayoutProps = {
  sidebar?: ReactNode
  children: ReactNode
  /** 헤더 오른쪽 확장 슬롯 */
  headerExtra?: ReactNode
}

export function PageLayout({ sidebar, children, headerExtra }: PageLayoutProps) {
  return (
    <div className={`${shell} ${pageBg}`}>
      <header className="sticky top-0 z-30 border-b border-[#e5e7eb] bg-white">
        <div
          className={`${shellInner} flex h-16 items-center justify-between gap-2`}
        >
          <div className="flex min-w-0 items-baseline gap-3">
            <Link
              to="/"
              className="cursor-pointer text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
            >
              청약<span className="text-blue-600">콕</span>
            </Link>
            <span className="hidden text-sm text-slate-500 sm:inline">
              공고 · 세대 정보
            </span>
          </div>
          {headerExtra ? (
            <div className="shrink-0">{headerExtra}</div>
          ) : null}
        </div>
      </header>

      <div
        className={`${shellInner} flex flex-col gap-5 py-5 lg:flex-row lg:items-start lg:gap-5`}
      >
        {sidebar ? (
          <aside className="w-full shrink-0 lg:w-80 lg:pt-1">
            <div className="space-y-4 rounded-xl border border-[#e5e7eb] bg-white p-3 shadow-sm sm:p-4 lg:sticky lg:top-24">
              {sidebar}
            </div>
          </aside>
        ) : null}
        <main className="min-w-0 flex-1 pb-10">{children}</main>
      </div>
    </div>
  )
}
