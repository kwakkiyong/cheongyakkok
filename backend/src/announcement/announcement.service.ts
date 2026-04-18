import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client.js';
import { inferNoticeCategoryFromTitle } from '../common/notice-category.js';
import { isResidentialHousingNoticeTitle } from '../crawler/housing-notice-filter.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { ListAnnouncementsQueryDto } from './dto/list-announcements-query.dto.js';

function startOfKstDay(isoDate: string): Date {
  return new Date(`${isoDate}T00:00:00.000+09:00`);
}

function endOfKstDay(isoDate: string): Date {
  return new Date(`${isoDate}T23:59:59.999+09:00`);
}

@Injectable()
export class AnnouncementService {
  constructor(private readonly prisma: PrismaService) {}

  async list(query: ListAnnouncementsQueryDto) {
    const where: Prisma.AnnouncementWhereInput = {
      source: 'LH',
    };

    if (query.region?.trim()) {
      where.region = {
        contains: query.region.trim(),
        mode: 'insensitive',
      };
    }
    if (query.status) {
      where.status = query.status;
    }
    if (query.listingType) {
      where.listingType = query.listingType;
    }
    if (query.title?.trim()) {
      where.title = {
        contains: query.title.trim(),
        mode: 'insensitive',
      };
    }

    const rows = await this.prisma.announcement.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    const withCategory = rows.map((r) => ({
      ...r,
      noticeCategory:
        r.noticeCategory ?? inferNoticeCategoryFromTitle(r.title) ?? null,
    }));

    let filtered = withCategory.filter((r) =>
      isResidentialHousingNoticeTitle(r.title),
    );

    const catQ = query.noticeCategory?.trim();
    if (catQ) {
      const low = catQ.toLowerCase();
      filtered = filtered.filter((r) =>
        (r.noticeCategory ?? '').toLowerCase().includes(low),
      );
    }

    if (query.postedFrom || query.postedTo) {
      const from = query.postedFrom ? startOfKstDay(query.postedFrom) : null;
      const to = query.postedTo ? endOfKstDay(query.postedTo) : null;
      filtered = filtered.filter((r) => {
        const d = r.postedAt ?? r.createdAt;
        if (from && d < from) return false;
        if (to && d > to) return false;
        return true;
      });
    }

    const page = query.page && query.page > 0 ? query.page : 1;
    const pageSize =
      query.limit && query.limit > 0 ? Math.min(query.limit, 100) : 15;
    const total = filtered.length;
    const start = (page - 1) * pageSize;
    const items = filtered.slice(start, start + pageSize);

    return { items, total, page, pageSize };
  }

  async getById(id: string) {
    const announcement = await this.prisma.announcement.findFirst({
      where: { id, source: 'LH' },
      include: { houses: true },
    });
    if (!announcement) {
      throw new NotFoundException(`Announcement not found: ${id}`);
    }
    return announcement;
  }
}
