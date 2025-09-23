import { Module } from '@nestjs/common';
import { LeadController } from './controller/lead.controller';

@Module({
  controllers: [LeadController],
  providers: [],
})
export class LeadModule {}
