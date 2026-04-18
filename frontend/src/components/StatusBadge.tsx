/** 상태·유형 — 블루 톤 위주의 절제된 팔레트 */

const statusStyles: Record<string, string> = {
  공고중: 'bg-blue-50 text-blue-800 ring-blue-200/80',
  접수중: 'bg-slate-100 text-slate-800 ring-slate-200',
  접수마감: 'bg-slate-50 text-slate-500 ring-slate-200',
  정정공고중: 'bg-amber-50 text-amber-900 ring-amber-200/80',
  OPEN: 'bg-blue-50 text-blue-800 ring-blue-200/80',
  APPLYING: 'bg-slate-100 text-slate-800 ring-slate-200',
  CLOSED: 'bg-slate-50 text-slate-500 ring-slate-200',
}

const typeStyles: Record<string, string> = {
  RENT: 'bg-slate-100 text-slate-800 ring-slate-200',
  SALE: 'bg-blue-50/80 text-blue-900 ring-blue-200/70',
}

export function StatusBadge({ value }: { value: string }) {
  const cls =
    statusStyles[value] ?? 'bg-slate-100 text-slate-700 ring-slate-200'
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${cls}`}
    >
      {value}
    </span>
  )
}

export function ListingTypeBadge({ value }: { value: string }) {
  const cls =
    typeStyles[value] ?? 'bg-slate-100 text-slate-700 ring-slate-200'
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${cls}`}
    >
      {value}
    </span>
  )
}
