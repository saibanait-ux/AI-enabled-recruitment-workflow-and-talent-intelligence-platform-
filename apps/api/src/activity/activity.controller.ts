import {
  Controller, Get, Post, Patch, Body,
  Param, Req, UseGuards
} from '@nestjs/common';
import { Request } from 'express';
import { ActivityService } from './activity.service';
import { JwtGuard } from '../auth/jwt.guard';

interface AuthRequest extends Request {
  user: { sub: string };
}

@Controller('activity')
@UseGuards(JwtGuard)
export class ActivityController {
  constructor(private service: ActivityService) {}

  @Post('tasks')
  createTask(@Req() req: AuthRequest, @Body() body: any) {
    return this.service.createTask(req.user.sub, body);
  }

  @Get('tasks')
  getTasks(@Req() req: AuthRequest) {
    return this.service.getTasks(req.user.sub);
  }

  @Patch('tasks/:id/complete')
  completeTask(@Req() req: AuthRequest, @Param('id') id: string) {
    return this.service.completeTask(req.user.sub, id);
  }

  @Post('contacts')
  createContact(@Req() req: AuthRequest, @Body() body: any) {
    return this.service.createContact(req.user.sub, body);
  }

  @Get('contacts')
  getContacts(@Req() req: AuthRequest) {
    return this.service.getContacts(req.user.sub);
  }

  @Post('notes')
  createNote(@Req() req: AuthRequest, @Body() body: any) {
    return this.service.createNote(req.user.sub, body);
  }

  @Get('notes/:applicationId')
  getNotes(@Req() req: AuthRequest, @Param('applicationId') id: string) {
    return this.service.getNotes(req.user.sub, id);
  }
}
