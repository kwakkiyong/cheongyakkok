const PREFIX = 'cheongyakkok:'

export type HousingPanelFiltersState = {
  roomsMin: string
  areaMin: string
  areaMax: string
  workplaceAddress: string
  workplace: { lat: number; lng: number } | null
  sortByDistance: boolean
}

/** 업로드 세션별 필터 저장 키 (예: `upload`) */
export function loadHousingFilters(
  sessionKey: string,
): Partial<HousingPanelFiltersState> | null {
  try {
    const raw = localStorage.getItem(
      `${PREFIX}housing-filters:${sessionKey}`,
    )
    if (!raw) return null
    return JSON.parse(raw) as Partial<HousingPanelFiltersState>
  } catch {
    return null
  }
}

export function saveHousingFilters(
  sessionKey: string,
  state: HousingPanelFiltersState,
): void {
  try {
    localStorage.setItem(
      `${PREFIX}housing-filters:${sessionKey}`,
      JSON.stringify(state),
    )
  } catch {
    /* ignore */
  }
}
