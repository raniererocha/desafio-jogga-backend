import { Inject, Injectable } from '@nestjs/common';
import type { ILeadRepository } from '../repository/lead.repository';
import { CreateLeadDto } from '../dto/create-lead.dto';

@Injectable()
export class CreateLeadCase {
  constructor(
    @Inject('ILeadRepository') private readonly leadRepository: ILeadRepository,
  ) {}
  async execute(lead: CreateLeadDto) {
    const newLead = await this.leadRepository.create(lead);
    return newLead;
  }
}
