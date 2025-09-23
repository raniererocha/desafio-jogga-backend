import { CreateLeadDto } from '../dto/create-lead.dto';
import { LeadEntity, StatusEnum } from '../entity/lead.entity';

export interface ILeadRepository {
  create: (lead: CreateLeadDto) => Promise<LeadEntity>;
  list: () => Promise<LeadEntity[]>;
  changeLeadStatus: (
    leadUuid: string,
    status: StatusEnum,
  ) => Promise<LeadEntity>;
}
