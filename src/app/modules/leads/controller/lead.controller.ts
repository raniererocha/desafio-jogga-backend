import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { CreateLeadDto } from '../dto/create-lead.dto';
import { CreateLeadCase } from '../usecases/create-lead.usecase';
import { ListLeadCase } from '../usecases/list-leads.usecase';
import { StartChattingCase } from '../usecases/start-chatting.usecase';
import { ChangeLeadStatusDto } from '../dto/change-lead-status.dto';
import { ChangeLeadStatusCase } from '../usecases/change-lead-status.usecase';
import { GetLastFiveUpdatesCase } from '../usecases/get-last-five-updates.usecase';
import { GetLeadsByStatusCase } from '../usecases/get-leads-by-status.usecase';

@Controller('lead')
export class LeadController {
  constructor(
    private readonly createLeadCase: CreateLeadCase,
    private readonly listLeadCase: ListLeadCase,
    private readonly startChattingCase: StartChattingCase,
    private readonly changeLeadStatusCase: ChangeLeadStatusCase,
    private readonly getLastFiveUpdatesCase: GetLastFiveUpdatesCase,
    private readonly getLeadsByStatusCase: GetLeadsByStatusCase
  ) {}

  @Post('create')
  async createLead(@Body() lead: CreateLeadDto) {
    return await this.createLeadCase.execute(lead);
  }

  @Put('change-status/:uuid')
  async changeLeadStatus(
    @Param('uuid') uuid: string,
    @Body() statusBody: ChangeLeadStatusDto
  ) {
    return await this.changeLeadStatusCase.execute(uuid, statusBody.status);
  }

  @Get('list')
  async listLeads(
    @Query('perPage') perPage: number,
    @Query('page') page: number,
    @Query('search') search: string,
    @Query('status') status: number
  ) {
    return await this.listLeadCase.execute(perPage, page, search, status);
  }

  @Patch('chat/:uuid')
  async startChattingWithLead(@Param('uuid') uuid: string) {
    return await this.startChattingCase.execute(uuid);
  }

  @Get('last-five')
  async getLastFiveUpdates() {
    return await this.getLastFiveUpdatesCase.execute();
  }

  @Get('leads-by-status')
  async getLeadsByStatus() {
    return await this.getLeadsByStatusCase.execute();
  }
}
