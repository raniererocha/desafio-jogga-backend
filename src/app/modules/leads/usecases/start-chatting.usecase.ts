import { Inject, Injectable } from '@nestjs/common';
import type { ILeadRepository } from '../repository/lead.repository';
import { StatusEnum } from '../entity/lead.entity';

@Injectable()
export class StartChattingCase {
  constructor(
    @Inject('ILeadRepository') private readonly leadRepository: ILeadRepository,
  ) {}

  async execute(uuid: string) {
    return this.leadRepository.changeLeadStatus(uuid, StatusEnum.IN_CONTACT);
  }
}
