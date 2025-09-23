import { Module } from '@nestjs/common';
import { LeadController } from './controller/lead.controller';
import { CreateLeadCase } from './usecases/create-lead.usecase';
import { ListLeadCase } from './usecases/list-leads.usecase';

@Module({
  controllers: [LeadController],
  providers: [CreateLeadCase, ListLeadCase],
})
export class LeadModule {}
