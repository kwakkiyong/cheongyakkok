-- 공고 status: 영문 레거시 → 한글 4종
UPDATE "Announcement" SET status = '공고중' WHERE status = 'OPEN';
UPDATE "Announcement" SET status = '접수중' WHERE status = 'APPLYING';
UPDATE "Announcement" SET status = '접수마감' WHERE status = 'CLOSED';
UPDATE "Announcement" SET status = '공고중' WHERE status NOT IN ('공고중', '접수중', '접수마감', '정정공고중');
