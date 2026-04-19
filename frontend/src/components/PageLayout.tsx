import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { focusVisibleOutline, shell } from '../lib/ui-styles'

const shellInner =
  'mx-auto w-full max-w-[70%] px-3 sm:px-4 lg:px-5'

type PageLayoutProps = {
  sidebar?: ReactNode
  children: ReactNode
  headerExtra?: ReactNode
}

export function PageLayout({ sidebar, children, headerExtra }: PageLayoutProps) {
  return (
    <div className={`${shell} flex min-h-screen flex-col`}>
      <header className="shrink-0 border-b border-blue-100/70 bg-white/92 shadow-[0_1px_0_oklch(0.55_0.06_252/0.06)] backdrop-blur-sm">
        <div
          className={`${shellInner} flex h-14 items-center justify-between gap-3 sm:h-16`}
        >
          <div className="flex min-w-0 items-baseline gap-3 sm:gap-4">
            <Link
              to="/"
              className={`cursor-pointer rounded-sm text-lg font-bold tracking-tight text-slate-900 sm:text-xl ${focusVisibleOutline}`}
            >
              청약<span className="text-blue-600">콕</span>
            </Link>
            <span className="hidden text-sm leading-snug text-slate-600 sm:inline">
              주택 목록 · 지도 · 직장까지 거리
            </span>
          </div>
          {headerExtra ? (
            <div className="shrink-0">{headerExtra}</div>
          ) : null}
        </div>
      </header>

      <div className="flex flex-1 flex-col">
        <div
          className={`${shellInner} flex flex-1 flex-col gap-8 py-8 sm:py-10 lg:flex-row lg:items-start lg:gap-10`}
        >
          {sidebar ? (
            <aside className="w-full shrink-0 lg:w-96 lg:pt-0.5">
              <div className="space-y-4 rounded-xl border border-slate-200/85 bg-white p-4 shadow-sm ring-1 ring-blue-950/4 sm:p-5 lg:sticky lg:top-20">
                {sidebar}
              </div>
            </aside>
          ) : null}
          <main className="min-w-0 flex-1 pb-8">{children}</main>
        </div>

        <footer className="mt-auto shrink-0 border-t border-blue-100/70 bg-linear-to-b from-blue-50/35 to-white py-5 text-slate-600">
          <div
            className={`${shellInner} flex flex-col items-center gap-2 text-center text-xs leading-relaxed sm:flex-row sm:justify-center sm:gap-6`}
          >
            <span className="text-pretty whitespace-nowrap">
              © {new Date().getFullYear()} 청약콕
            </span>
            <span className="max-w-md text-pretty sm:max-w-none">
              지도·주소 검색은 카카오 API를 사용합니다.
            </span>
          </div>
        </footer>
      </div>
    </div>
  )
}
