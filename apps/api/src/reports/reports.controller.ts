import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { Request } from 'express';
import { JwtGuard } from '../auth/jwt.guard';
import { ReportsService } from './reports.service';

interface AuthRequest extends Request {
  user: { sub: string };
}

@Controller('reports')
@UseGuards(JwtGuard)
export class ReportsController {
  constructor(private reportsService: ReportsService) {}

  @Get('summary')
  summary(@Req() req: AuthRequest) {
    return this.reportsService.summary(req.user.sub);
  }
}
