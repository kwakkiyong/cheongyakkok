var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { inferNoticeCategoryFromTitle } from '../common/notice-category.js';
import { isResidentialHousingNoticeTitle } from '../crawler/housing-notice-filter.js';
import { PrismaService } from '../prisma/prisma.service.js';
function startOfKstDay(isoDate) {
    return new Date(`${isoDate}T00:00:00.000+09:00`);
}
function endOfKstDay(isoDate) {
    return new Date(`${isoDate}T23:59:59.999+09:00`);
}
let AnnouncementService = class AnnouncementService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async list(query) {
        const where = {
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
            noticeCategory: r.noticeCategory ?? inferNoticeCategoryFromTitle(r.title) ?? null,
        }));
        let filtered = withCategory.filter((r) => isResidentialHousingNoticeTitle(r.title));
        const catQ = query.noticeCategory?.trim();
        if (catQ) {
            const low = catQ.toLowerCase();
            filtered = filtered.filter((r) => (r.noticeCategory ?? '').toLowerCase().includes(low));
        }
        if (query.postedFrom || query.postedTo) {
            const from = query.postedFrom ? startOfKstDay(query.postedFrom) : null;
            const to = query.postedTo ? endOfKstDay(query.postedTo) : null;
            filtered = filtered.filter((r) => {
                const d = r.postedAt ?? r.createdAt;
                if (from && d < from)
                    return false;
                if (to && d > to)
                    return false;
                return true;
            });
        }
        const page = query.page && query.page > 0 ? query.page : 1;
        const pageSize = query.limit && query.limit > 0 ? Math.min(query.limit, 100) : 15;
        const total = filtered.length;
        const start = (page - 1) * pageSize;
        const items = filtered.slice(start, start + pageSize);
        return { items, total, page, pageSize };
    }
    async getById(id) {
        const announcement = await this.prisma.announcement.findFirst({
            where: { id, source: 'LH' },
            include: { houses: true },
        });
        if (!announcement) {
            throw new NotFoundException(`Announcement not found: ${id}`);
        }
        return announcement;
    }
};
AnnouncementService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], AnnouncementService);
export { AnnouncementService };
//# sourceMappingURL=announcement.service.js.map