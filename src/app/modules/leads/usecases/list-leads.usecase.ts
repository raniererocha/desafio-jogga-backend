import { Inject, Injectable } from '@nestjs/common';
import type { ILeadRepository } from '../repository/lead.repository';

@Injectable()
export class ListLeadCase {
  constructor(
    @Inject('ILeadRepository') private readonly leadRepository: ILeadRepository
  ) {}

  async execute(
    perPage: number = 10,
    page: number = 1,
    search: string | undefined = undefined,
    status: number | undefined = undefined
  ) {
    return await this.leadRepository.list(perPage, page, search, status);
  }
}
