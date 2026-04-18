import { AnnouncementService } from './announcement.service.js';
import { ListAnnouncementsQueryDto } from './dto/list-announcements-query.dto.js';
export declare class AnnouncementController {
    private readonly announcementService;
    constructor(announcementService: AnnouncementService);
    list(query: ListAnnouncementsQueryDto): Promise<{
        items: {
            noticeCategory: string | null;
            id: string;
            title: string;
            region: string;
            status: string;
            postedAt: Date | null;
            applyEndAt: Date | null;
            listingType: string;
            source: string;
            externalRef: string | null;
            url: string;
            pdfUrl: string | null;
            createdAt: Date;
        }[];
        total: number;
        page: number;
        pageSize: number;
    }>;
    getById(id: string): Promise<{
        houses: {
            id: string;
            region: string;
            announcementId: string;
            rooms: number;
            area: number;
            price: number;
            lat: number;
            lng: number;
        }[];
    } & {
        id: string;
        title: string;
        region: string;
        status: string;
        noticeCategory: string | null;
        postedAt: Date | null;
        applyEndAt: Date | null;
        listingType: string;
        source: string;
        externalRef: string | null;
        url: string;
        pdfUrl: string | null;
        createdAt: Date;
    }>;
}
