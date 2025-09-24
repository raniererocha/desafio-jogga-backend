import { IsEnum } from 'class-validator';
import { LeadStatusEnum } from './lead-status.enum';

export class ChangeLeadStatusDto {
  @IsEnum(LeadStatusEnum)
  status: LeadStatusEnum;
}
