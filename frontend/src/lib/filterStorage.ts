const PREFIX = 'cheongyakkok:'

/** 예전 영문 status 필터 → 한글로 치환 */
const LEGACY_LIST_STATUS: Record<string, string> = {
  OPEN: '공고중',
  APPLYING: '접수중',
  CLOSED: '접수마감',
}

export type ListFiltersState = {
  region: string
  status: string
  listingType: string
  title: string
  noticeCategory: string
  postedFrom: string
  postedTo: string
}

export type HousingPanelFiltersState = {
  roomsMin: string
  areaMin: string
  areaMax: string
  priceMin: string
  priceMax: string
  workplaceAddress: string
  workplace: { lat: number; lng: number } | null
  sortByDistance: boolean
}

export function loadListFilters(): Partial<ListFiltersState> | null {
  try {
    const raw = localStorage.getItem(`${PREFIX}list-filters`)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<ListFiltersState>
    const status = parsed.status
    if (status && LEGACY_LIST_STATUS[status]) {
      return { ...parsed, status: LEGACY_LIST_STATUS[status] }
    }
    return parsed
  } catch {
    return null
  }
}

export function saveListFilters(state: ListFiltersState): void {
  try {
    localStorage.setItem(`${PREFIX}list-filters`, JSON.stringify(state))
  } catch {
    /* ignore quota */
  }
}

export function loadHousingFilters(
  announcementId: string,
): Partial<HousingPanelFiltersState> | null {
  try {
    const raw = localStorage.getItem(
      `${PREFIX}housing-filters:${announcementId}`,
    )
    if (!raw) return null
    return JSON.parse(raw) as Partial<HousingPanelFiltersState>
  } catch {
    return null
  }
}

export function saveHousingFilters(
  announcementId: string,
  state: HousingPanelFiltersState,
): void {
  try {
    localStorage.setItem(
      `${PREFIX}housing-filters:${announcementId}`,
      JSON.stringify(state),
    )
  } catch {
    /* ignore */
  }
}
