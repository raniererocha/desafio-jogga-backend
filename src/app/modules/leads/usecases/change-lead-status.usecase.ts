import { Inject, Injectable } from '@nestjs/common';
import type { ILeadRepository } from '../repository/lead.repository';
import { StatusEnum } from '../entity/lead.entity';

@Injectable()
export class ChangeLeadStatusCase {
  constructor(
    @Inject('ILeadRepository') private readonly leadRepository: ILeadRepository,
  ) {}

  async execute(uuid: string, status: StatusEnum) {
    return await this.leadRepository.changeLeadStatus(uuid, status);
  }
}
