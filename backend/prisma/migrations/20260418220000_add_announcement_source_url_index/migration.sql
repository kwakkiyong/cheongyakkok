-- 크롤 중복(URL) 조회 성능
CREATE INDEX "Announcement_source_url_idx" ON "Announcement"("source", "url");
