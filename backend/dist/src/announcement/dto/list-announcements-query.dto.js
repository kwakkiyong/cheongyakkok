var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsIn, IsInt, IsOptional, IsString, Matches, Max, Min } from 'class-validator';
import { ANNOUNCEMENT_STATUSES } from '../../common/announcement-status.js';
export class ListAnnouncementsQueryDto {
    region;
    status;
    listingType;
    title;
    noticeCategory;
    postedFrom;
    postedTo;
    page;
    limit;
}
__decorate([
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], ListAnnouncementsQueryDto.prototype, "region", void 0);
__decorate([
    IsOptional(),
    IsString(),
    IsIn([...ANNOUNCEMENT_STATUSES]),
    __metadata("design:type", String)
], ListAnnouncementsQueryDto.prototype, "status", void 0);
__decorate([
    IsOptional(),
    IsString(),
    IsIn(['RENT', 'SALE']),
    __metadata("design:type", String)
], ListAnnouncementsQueryDto.prototype, "listingType", void 0);
__decorate([
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], ListAnnouncementsQueryDto.prototype, "title", void 0);
__decorate([
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], ListAnnouncementsQueryDto.prototype, "noticeCategory", void 0);
__decorate([
    IsOptional(),
    Matches(/^\d{4}-\d{2}-\d{2}$/),
    __metadata("design:type", String)
], ListAnnouncementsQueryDto.prototype, "postedFrom", void 0);
__decorate([
    IsOptional(),
    Matches(/^\d{4}-\d{2}-\d{2}$/),
    __metadata("design:type", String)
], ListAnnouncementsQueryDto.prototype, "postedTo", void 0);
__decorate([
    IsOptional(),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], ListAnnouncementsQueryDto.prototype, "page", void 0);
__decorate([
    IsOptional(),
    IsInt(),
    Min(1),
    Max(100),
    __metadata("design:type", Number)
], ListAnnouncementsQueryDto.prototype, "limit", void 0);
//# sourceMappingURL=list-announcements-query.dto.js.map