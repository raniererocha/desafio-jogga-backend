import { IsEnum } from 'class-validator';
import { StatusEnum } from '../entity/lead.entity';

export class ChangeLeadStatusDto {
  @IsEnum(StatusEnum)
  status: StatusEnum;
}
