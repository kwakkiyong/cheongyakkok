-- AlterTable
ALTER TABLE "Announcement" ADD COLUMN "externalRef" TEXT;

-- CreateIndex
CREATE INDEX "Announcement_source_externalRef_idx" ON "Announcement"("source", "externalRef");
