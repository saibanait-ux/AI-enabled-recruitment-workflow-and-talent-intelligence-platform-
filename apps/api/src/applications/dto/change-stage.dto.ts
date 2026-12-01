import { IsEnum } from 'class-validator';
import { Stage } from '@prisma/client';

export class ChangeStageDto {
  @IsEnum(Stage)
  stage: Stage;
}
