import { API_BASE } from '../config'
import type { Announcement, AnnouncementDetail } from '../types/models'

export type AnnouncementListQuery = {
  region?: string
  status?: string
  listingType?: string
  title?: string
  noticeCategory?: string
  postedFrom?: string
  postedTo?: string
  page?: number
  limit?: number
}

export type AnnouncementsListResponse = {
  items: Announcement[]
  total: number
  page: number
  pageSize: number
}

function buildQuery(q: AnnouncementListQuery): string {
  const p = new URLSearchParams()
  if (q.region?.trim()) p.set('region', q.region.trim())
  if (q.status) p.set('status', q.status)
  if (q.listingType) p.set('listingType', q.listingType)
  if (q.title?.trim()) p.set('title', q.title.trim())
  if (q.noticeCategory?.trim()) p.set('noticeCategory', q.noticeCategory.trim())
  if (q.postedFrom) p.set('postedFrom', q.postedFrom)
  if (q.postedTo) p.set('postedTo', q.postedTo)
  if (q.page != null && q.page > 0) p.set('page', String(q.page))
  if (q.limit != null && q.limit > 0) p.set('limit', String(q.limit))
  const s = p.toString()
  return s ? `?${s}` : ''
}

async function parseJson<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || `요청 실패 (${res.status})`)
  }
  return res.json() as Promise<T>
}

export async function fetchAnnouncements(
  query: AnnouncementListQuery,
): Promise<AnnouncementsListResponse> {
  const res = await fetch(
    `${API_BASE}/announcements${buildQuery(query)}`,
  )
  return parseJson<AnnouncementsListResponse>(res)
}

export async function fetchAnnouncementDetail(
  id: string,
): Promise<AnnouncementDetail> {
  const res = await fetch(`${API_BASE}/announcements/${id}`)
  return parseJson<AnnouncementDetail>(res)
}

export async function uploadExcel(
  announcementId: string,
  file: File,
): Promise<{ count: number }> {
  const body = new FormData()
  body.append('announcementId', announcementId)
  body.append('file', file)
  const res = await fetch(`${API_BASE}/upload-excel`, {
    method: 'POST',
    body,
  })
  return parseJson<{ count: number }>(res)
}
