import { Inject, Injectable } from '@nestjs/common';
import type { ILeadRepository } from '../repository/lead.repository';
import { CreateLeadDto } from '../dto/create-lead.dto';
import { LeadEntity } from '../entity/lead.entity';

@Injectable()
export class CreateLeadCase {
  constructor(
    @Inject('ILeadRepository') private readonly leadRepository: ILeadRepository,
  ) {}
  async execute(lead: CreateLeadDto) {
    const leadEntity = new LeadEntity();
    leadEntity.setName(lead.name);
    leadEntity.setEmail(lead.email);
    leadEntity.setPhone(lead.phone);
    const newLead = await this.leadRepository.create(leadEntity);
    return newLead;
  }
}
