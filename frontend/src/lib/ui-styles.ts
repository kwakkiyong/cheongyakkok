/** 청약콕 UI — Tailwind 클래스 조합 (라이브러리 없음) */

export const pageBg = 'bg-[#f8fafc]'

export const shell = 'min-h-screen text-slate-900 antialiased'

export const card = 'rounded-xl border border-[#e5e7eb] bg-white shadow-sm'

export const cardPadding = 'p-3 sm:p-4'

export const labelClass =
  'block text-sm font-medium leading-none text-slate-700'

export const inputClass =
  'mt-2 w-full rounded-xl border border-[#e5e7eb] bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15'

export const selectClass = `${inputClass} cursor-pointer`

export const btnPrimary =
  'inline-flex cursor-pointer items-center justify-center rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50'

export const btnSecondary =
  'inline-flex cursor-pointer items-center justify-center rounded-xl border border-[#e5e7eb] bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50'

export const tableWrap = `overflow-hidden ${card}`

export const tableScroll = 'overflow-x-auto'

export const tableHead =
  'sticky top-0 z-10 border-b border-[#e5e7eb] bg-[#f8fafc] text-left text-xs font-semibold uppercase tracking-wider text-slate-500'

export const tableTh = 'px-3 py-3.5 align-middle first:pl-4 last:pr-4'

export const tableTd =
  'px-3 py-3.5 align-middle text-sm text-slate-700 first:pl-4 last:pr-4'

export const tableRow =
  'border-b border-[#e5e7eb]/80 transition-colors last:border-0 hover:bg-slate-50/90'

export const linkAccent =
  'cursor-pointer font-medium text-blue-600 transition hover:text-blue-700'

/** 세그먼트 컨트롤 (임대·분양 등) */
export const segmentGroup =
  'inline-flex flex-wrap items-center gap-0.5 rounded-xl border border-[#e5e7eb] bg-[#f1f5f9]/90 p-1 shadow-sm'

export const segmentBtn =
  'cursor-pointer rounded-lg px-3 py-1.5 text-sm font-medium transition focus-visible:outline focus-visible:ring-2 focus-visible:ring-blue-500/25'

export const segmentBtnInactive =
  'text-slate-600 hover:bg-white/90 hover:text-slate-900'

export const segmentBtnActive =
  'bg-white text-blue-700 shadow-sm ring-1 ring-slate-200/90'
