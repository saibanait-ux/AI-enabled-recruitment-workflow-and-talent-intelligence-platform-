import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class NlpService {
  constructor(private config: ConfigService) {}

  async send(endpoint: string, body: object) {
    const base = this.config.get<string>('NLP_URL') || 'http://localhost:8001';

    try {
      const response = await fetch(`${base}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      if (!response.ok) {
        throw new Error('NLP service returned an error');
      }

      return await response.json();
    } catch {
      throw new ServiceUnavailableException('NLP service is unavailable');
    }
  }

  extractSkills(text: string) {
    return this.send('/extract-skills', { text });
  }

  matchResume(resume: string, job_description: string) {
    return this.send('/match-resume', { resume, job_description });
  }
}
