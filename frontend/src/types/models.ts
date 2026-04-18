export type Announcement = {
  id: string
  title: string
  region: string
  status: string
  noticeCategory: string | null
  postedAt: string | null
  applyEndAt: string | null
  listingType: string
  source: 'LH'
  externalRef?: string | null
  url: string
  pdfUrl: string | null
  createdAt: string
}

export type House = {
  id: string
  announcementId: string
  region: string
  rooms: number
  area: number
  price: number
  lat: number
  lng: number
}

export type AnnouncementDetail = Announcement & {
  houses: House[]
}
