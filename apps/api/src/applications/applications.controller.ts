import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Req,
  UseGuards
} from '@nestjs/common';

import { Request } from 'express';
import { ApplicationsService } from './applications.service';
import { CreateApplicationDto } from './dto/create-application.dto';
import { UpdateApplicationDto } from './dto/update-application.dto';
import { ChangeStageDto } from './dto/change-stage.dto';
import { JwtGuard } from '../auth/jwt.guard';

interface AuthenticatedRequest extends Request {
  user: {
    sub: string;
    email: string;
  };
}

@Controller('applications')
@UseGuards(JwtGuard)
export class ApplicationsController {
  constructor(
    private applicationsService: ApplicationsService
  ) {}

  @Post()
  create(
    @Req() req: AuthenticatedRequest,
    @Body() dto: CreateApplicationDto
  ) {
    return this.applicationsService.create(
      req.user.sub,
      dto
    );
  }

  @Get()
  findAll(@Req() req: AuthenticatedRequest) {
    return this.applicationsService.findAll(
      req.user.sub
    );
  }

  @Get(':id')
  findOne(
    @Req() req: AuthenticatedRequest,
    @Param('id') id: string
  ) {
    return this.applicationsService.findOne(
      req.user.sub,
      id
    );
  }

  @Patch(':id')
  update(
    @Req() req: AuthenticatedRequest,
    @Param('id') id: string,
    @Body() dto: UpdateApplicationDto
  ) {
    return this.applicationsService.update(
      req.user.sub,
      id,
      dto
    );
  }

  @Patch(':id/stage')
  updateStage(
    @Req() req: AuthenticatedRequest,
    @Param('id') id: string,
    @Body() dto: ChangeStageDto
  ) {
    return this.applicationsService.updateStage(
      req.user.sub,
      id,
      dto.stage
    );
  }

  @Delete(':id')
  remove(
    @Req() req: AuthenticatedRequest,
    @Param('id') id: string
  ) {
    return this.applicationsService.remove(
      req.user.sub,
      id
    );
  }
}
