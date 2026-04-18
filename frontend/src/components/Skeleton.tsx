import { card } from '../lib/ui-styles'

export function TableSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div
      className={`${card} animate-pulse space-y-3 p-3 sm:p-4`}
    >
      <div className="h-11 rounded-xl bg-slate-100" />
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-14 rounded-xl bg-slate-50" />
      ))}
    </div>
  )
}

export function CardSkeleton() {
  return (
    <div className={`${card} animate-pulse space-y-4 p-3 sm:p-4`}>
      <div className="h-8 w-2/3 max-w-md rounded-xl bg-slate-100" />
      <div className="h-4 w-full rounded-lg bg-slate-50" />
      <div className="h-4 w-4/5 rounded-lg bg-slate-50" />
    </div>
  )
}
