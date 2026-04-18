import { useQuery } from '@tanstack/react-query'
import { fetchAnnouncementDetail } from '../api/announcements'

export function useAnnouncementDetailQuery(id: string | undefined) {
  return useQuery({
    queryKey: ['announcement', id],
    queryFn: () => fetchAnnouncementDetail(id!),
    enabled: Boolean(id),
  })
}
