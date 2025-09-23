import { Module } from '@nestjs/common';
import { LeadModule } from './leads/lead.module';

@Module({
  imports: [LeadModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
