import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { JwtGuard } from '../auth/jwt.guard';
import { NlpService } from './nlp.service';

@Controller('nlp')
@UseGuards(JwtGuard)
export class NlpController {
  constructor(private service: NlpService) {}

  @Post('extract-skills')
  extract(@Body('text') text: string) {
    return this.service.extractSkills(text || '');
  }

  @Post('match-resume')
  match(@Body() body: { resume: string; job_description: string }) {
    return this.service.matchResume(
      body.resume || '',
      body.job_description || ''
    );
  }
}
