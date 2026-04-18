import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
} from '@tanstack/react-table'
import { Link } from 'react-router-dom'
import type { Announcement } from '../types/models'
import { formatKoDate } from '../lib/format-ko-date'
import {
  linkAccent,
  tableHead,
  tableRow,
  tableScroll,
  tableTd,
  tableTh,
  tableWrap,
} from '../lib/ui-styles'
import { StatusBadge } from './StatusBadge'

const columns: ColumnDef<Announcement>[] = [
  {
    accessorKey: 'title',
    header: '공고명',
    cell: ({ row }) => (
      <Link
        to={`/announcement/${row.original.id}`}
        className={linkAccent}
      >
        {row.original.title}
      </Link>
    ),
  },
  {
    accessorKey: 'region',
    header: '지역',
    cell: ({ getValue }) => (
      <span className="text-slate-800">{String(getValue())}</span>
    ),
  },
  {
    accessorKey: 'status',
    header: '상태',
    cell: ({ getValue }) => <StatusBadge value={String(getValue())} />,
  },
  {
    accessorKey: 'noticeCategory',
    header: '유형',
    cell: ({ row }) => {
      const v = row.original.noticeCategory?.trim()
      return (
        <span className="text-slate-800">
          {v && v.length > 0 ? v : '—'}
        </span>
      )
    },
  },
  {
    id: 'postedAt',
    header: '게시일',
    cell: ({ row }) => (
      <span className="tabular-nums text-slate-600">
        {formatKoDate(row.original.postedAt ?? row.original.createdAt)}
      </span>
    ),
  },
  {
    id: 'applyEndAt',
    header: '마감일',
    cell: ({ row }) => (
      <span className="tabular-nums text-slate-600">
        {formatKoDate(row.original.applyEndAt)}
      </span>
    ),
  },
]

export function AnnouncementsTable({ data }: { data: Announcement[] }) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <div className={tableWrap}>
      <div className={tableScroll}>
        <table className="w-full min-w-[820px] text-left">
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
                  className={`${tableTd} py-12 text-center text-sm text-slate-500`}
                >
                  조건에 맞는 공고가 없습니다. 필터를 조정해 보세요.
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr key={row.id} className={tableRow}>
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className={tableTd}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
