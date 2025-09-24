import { Module } from '@nestjs/common';
import { LeadController } from './controller/lead.controller';
import { CreateLeadCase } from './usecases/create-lead.usecase';
import { ListLeadCase } from './usecases/list-leads.usecase';
import { StartChattingCase } from './usecases/start-chatting.usecase';
import { ChangeLeadStatusCase } from './usecases/change-lead-status.usecase';
import { GetLastFiveUpdatesCase } from './usecases/get-last-five-updates.usecase';
import { GetLeadsByStatusCase } from './usecases/get-leads-by-status.usecase';

@Module({
  controllers: [LeadController],
  providers: [
    CreateLeadCase,
    ListLeadCase,
    StartChattingCase,
    ChangeLeadStatusCase,
    GetLastFiveUpdatesCase,
    GetLeadsByStatusCase,
  ],
})
export class LeadModule {}
