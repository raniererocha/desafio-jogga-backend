import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateLeadDto } from '../dto/create-lead.dto';
import { CreateLeadCase } from '../usecases/create-lead.usecase';
import { ListLeadCase } from '../usecases/list-leads.usecase';

@Controller('lead')
export class LeadController {
  constructor(
    private readonly createLeadCase: CreateLeadCase,
    private readonly listLeadCase: ListLeadCase,
  ) {}

  @Post('create')
  async createLead(@Body() lead: CreateLeadDto) {
    return await this.createLeadCase.execute(lead);
  }

  @Get('list')
  async listLeads() {
    return await this.listLeadCase.execute();
  }
}
