import { Body, Controller, Post } from '@nestjs/common';
import { CreateLeadDto } from '../dto/create-lead.dto';
import { CreateLeadCase } from '../usecases/create-lead.usecase';

@Controller('lead')
export class LeadController {
  constructor(private readonly createLeadCase: CreateLeadCase) {}

  @Post('create')
  async createLead(@Body() lead: CreateLeadDto) {
    return await this.createLeadCase.execute(lead);
  }
}
