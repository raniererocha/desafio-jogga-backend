import { LeadStatusEnum } from '../enum/lead-status.enum';
import { LeadEntity } from '../entity/lead.entity';

export interface ILeadRepository {
  create: (lead: LeadEntity) => Promise<LeadEntity>;
  list: (
    perPage: number,
    page: number,
    search: string | undefined,
    status: number | undefined
  ) => Promise<{
    page: number;
    total: number;
    data: LeadEntity[];
  }>;
  changeLeadStatus: (
    leadUuid: string,
    status: LeadStatusEnum
  ) => Promise<LeadEntity>;
}
