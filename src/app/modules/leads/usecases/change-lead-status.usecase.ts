import { Inject, Injectable } from '@nestjs/common';
import type { ILeadRepository } from '../repository/lead.repository';
import { LeadStatusEnum } from '../enum/lead-status.enum';

@Injectable()
export class ChangeLeadStatusCase {
  constructor(
    @Inject('ILeadRepository') private readonly leadRepository: ILeadRepository,
  ) {}

  async execute(uuid: string, status: LeadStatusEnum) {
    return await this.leadRepository.changeLeadStatus(uuid, status);
  }
}
