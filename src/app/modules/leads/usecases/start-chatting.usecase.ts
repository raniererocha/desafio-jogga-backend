import { Inject, Injectable } from '@nestjs/common';
import type { ILeadRepository } from '../repository/lead.repository';
import { LeadStatusEnum } from '../enum/lead-status.enum';

@Injectable()
export class StartChattingCase {
  constructor(
    @Inject('ILeadRepository') private readonly leadRepository: ILeadRepository,
  ) {}

  async execute(uuid: string) {
    return this.leadRepository.changeLeadStatus(
      uuid,
      LeadStatusEnum.IN_CONTACT,
    );
  }
}
