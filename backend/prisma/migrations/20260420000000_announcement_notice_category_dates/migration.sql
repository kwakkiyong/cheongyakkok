-- 공고 유형 라벨, 게시일, 마감일
ALTER TABLE "Announcement" ADD COLUMN "noticeCategory" TEXT;
ALTER TABLE "Announcement" ADD COLUMN "postedAt" TIMESTAMP(3);
ALTER TABLE "Announcement" ADD COLUMN "applyEndAt" TIMESTAMP(3);
