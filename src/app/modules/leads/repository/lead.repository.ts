import { LeadEntity, StatusEnum } from '../entity/lead.entity';

export interface ILeadRepository {
  create: (lead: LeadEntity) => Promise<LeadEntity>;
  list: () => Promise<LeadEntity[]>;
  changeLeadStatus: (
    leadUuid: string,
    status: StatusEnum,
  ) => Promise<LeadEntity>;
}
