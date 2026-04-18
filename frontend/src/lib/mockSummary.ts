import type { Announcement } from '../types/models'

export function mockAiSummary(a: Announcement): string {
  const kind = a.listingType === 'RENT' ? '임대' : '분양'
  const statusKo =
    a.status === 'OPEN'
      ? '접수 예정'
      : a.status === 'APPLYING'
        ? '접수 중'
        : '마감'
  return `${a.region} 지역 ${kind} 공고 「${a.title}」입니다. 현재 단계는 ${statusKo}이며, 자격·일정·세대 정보는 하단 탭에서 확인할 수 있습니다. (모의 AI 요약)`
}
