import { Module } from '@nestjs/common';
import { LeadController } from './controller/lead.controller';
import { CreateLeadCase } from './usecases/create-lead.usecase';

@Module({
  controllers: [LeadController],
  providers: [CreateLeadCase],
})
export class LeadModule {}
