/** 청약콕 UI — Tailwind 클래스 조합 (.impeccable: 블루 포인트 + 슬레이트 뉴트럴, 뉴트럴은 브랜드 허향 살짝 틴트) */

/** 키보드 포커스 링 — 링크·보조 버튼·체크박스와 Primary/Secondary 톤 맞춤 */
export const focusVisibleOutline =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600'

export const shell =
  'min-h-screen text-slate-900 antialiased [font-feature-settings:"tnum"]'

/** 섹션 아이브로우 — 브랜드 블루 계열(과하지 않게) */
export const eyebrowClass =
  'text-xs font-semibold uppercase tracking-wide text-blue-950/45'

const cardSurface =
  'rounded-xl border border-slate-200/85 bg-white shadow-[0_1px_2px_rgba(30,64,175,0.055)] ring-1 ring-blue-950/4'

export const card = cardSurface

/** 필터·직장 등 폼 패널 */
export const panelBlock =
  `${cardSurface} p-4 shadow-sm sm:p-5`

/** 업로드 카드 등 큰 패널 */
export const surfaceHero =
  'rounded-2xl border border-slate-200/85 bg-white shadow-sm ring-1 ring-blue-950/5'

/** 파일 형식 등 작은 배지 */
export const formatBadgeClass =
  'rounded-md border border-blue-200/55 bg-blue-50/55 px-2 py-0.5 text-xs font-medium text-slate-700'

export const labelClass =
  'block text-sm font-medium leading-none text-slate-800'

export const inputClass =
  'mt-2 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15'

export const selectClass = `${inputClass} cursor-pointer`

export const btnPrimary =
  `inline-flex cursor-pointer items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 ${focusVisibleOutline} disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50`

export const btnSecondary =
  `inline-flex cursor-pointer items-center justify-center rounded-lg border border-slate-200/90 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:border-blue-200/80 hover:bg-blue-50/40 ${focusVisibleOutline} disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50`

/** 지도 툴바 등 소형 윤곽 버튼 (Secondary와 동일 포커스) */
export const btnToolbar =
  `inline-flex cursor-pointer items-center justify-center rounded-lg border border-slate-200/90 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:border-blue-200/80 hover:bg-blue-50/50 ${focusVisibleOutline} disabled:pointer-events-none disabled:opacity-50`

/** 폼 체크박스 — 링 offset으로 카드 배경과 분리 */
export const checkboxInput =
  'size-4 shrink-0 rounded border-slate-300 text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:opacity-50'

export const tableWrap = `overflow-hidden ${cardSurface}`

export const tableScroll = 'overflow-x-auto'

export const tableHead =
  'sticky top-0 z-10 border-b border-blue-100/90 bg-blue-50/65 text-left text-xs font-semibold text-slate-700 backdrop-blur-sm'

export const tableTh = 'px-3 py-3.5 align-middle first:pl-4 last:pr-4'

/** 숫자·좁은 열 — 소수점 기준선 맞춤 */
export const tableThNumeric = `${tableTh} text-right whitespace-nowrap`

export const tableTd =
  'px-3 py-3.5 align-middle text-sm text-slate-700 first:pl-4 last:pr-4'

export const tableTdNumeric = `${tableTd} text-right tabular-nums`

/** 외부 지도 길찾기 / 터치 타깃 최소 높이 */
export const mapLinkClass =
  `inline-flex min-h-11 items-center rounded-md px-1.5 -mx-1.5 py-1 text-xs font-medium text-blue-700 underline decoration-blue-700/35 underline-offset-2 transition-colors hover:text-blue-800 hover:decoration-blue-800/50 ${focusVisibleOutline}`

export const tableRow =
  'border-b border-slate-100 transition-colors last:border-0 hover:bg-blue-50/55'
