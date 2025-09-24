import { Inject, Injectable } from '@nestjs/common';
import type { ILeadRepository } from '../repository/lead.repository';

@Injectable()
export class GetLastFiveUpdatesCase {
  constructor(
    @Inject('ILeadRepository') private readonly leadRepository: ILeadRepository
  ) {}

  async execute() {
    return this.leadRepository.listLastUpdates();
  }
}
