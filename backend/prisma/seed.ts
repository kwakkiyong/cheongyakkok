import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.house.deleteMany();
  await prisma.announcement.deleteMany();

  const a1 = await prisma.announcement.create({
    data: {
      title: "[모의] 강남 래미안 행복주택 청약 공고",
      region: "서울 강남구",
      status: "접수중",
      noticeCategory: "행복주택",
      postedAt: new Date("2026-04-10T09:00:00.000Z"),
      applyEndAt: new Date("2026-04-25T18:00:00.000Z"),
      listingType: "SALE",
      source: "LH",
      externalRef: "SEED-MOCK-LH-1",
      url: "https://example.com/notice/1",
      pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    },
  });

  const a2 = await prisma.announcement.create({
    data: {
      title: "[모의] 분당 푸르지오 매입임대",
      region: "경기 성남시",
      status: "공고중",
      noticeCategory: "매입임대",
      postedAt: new Date("2026-04-12T00:00:00.000Z"),
      applyEndAt: new Date("2026-04-30T00:00:00.000Z"),
      listingType: "RENT",
      source: "LH",
      externalRef: "SEED-MOCK-LH-2",
      url: "https://example.com/notice/2",
      pdfUrl: null,
    },
  });

  await prisma.house.createMany({
    data: [
      {
        announcementId: a1.id,
        region: "서울 강남구",
        rooms: 3,
        area: 84.5,
        price: 890000000,
        lat: 37.4979,
        lng: 127.0276,
      },
      {
        announcementId: a1.id,
        region: "서울 강남구",
        rooms: 2,
        area: 59.8,
        price: 720000000,
        lat: 37.5012,
        lng: 127.0396,
      },
      {
        announcementId: a2.id,
        region: "경기 성남시",
        rooms: 2,
        area: 51.2,
        price: 450000,
        lat: 37.35,
        lng: 127.108,
      },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
    await pool.end();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
  });
