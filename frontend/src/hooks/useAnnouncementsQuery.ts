import { useQuery } from '@tanstack/react-query'
import { fetchAnnouncements } from '../api/announcements'
import type { AnnouncementListQuery } from '../api/announcements'

export function useAnnouncementsQuery(query: AnnouncementListQuery) {
  return useQuery({
    queryKey: ['announcements', query],
    queryFn: () => fetchAnnouncements(query),
  })
}
