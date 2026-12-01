import {
  IsString,
  IsOptional,
  IsUrl,
  IsEnum,
  MaxLength,
  MinLength
} from 'class-validator';

import { Stage } from '@prisma/client';

export class CreateApplicationDto {
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  roleTitle: string;

  @IsString()
  @MinLength(2)
  @MaxLength(120)
  companyName: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  location?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  source?: string;

  @IsOptional()
  @IsUrl({ require_protocol: true })
  url?: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  salaryNote?: string;

  @IsOptional()
  @IsEnum(Stage)
  stage?: Stage;

  @IsOptional()
  @IsString()
  jdText?: string;
}
