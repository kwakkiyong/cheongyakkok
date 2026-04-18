import { Controller, Get, Param, ParseUUIDPipe, Query } from '@nestjs/common';
import { AnnouncementService } from './announcement.service.js';
import { ListAnnouncementsQueryDto } from './dto/list-announcements-query.dto.js';

@Controller('announcements')
export class AnnouncementController {
  constructor(private readonly announcementService: AnnouncementService) {}

  @Get()
  list(@Query() query: ListAnnouncementsQueryDto) {
    return this.announcementService.list(query);
  }

  @Get(':id')
  getById(@Param('id', ParseUUIDPipe) id: string) {
    return this.announcementService.getById(id);
  }
}
