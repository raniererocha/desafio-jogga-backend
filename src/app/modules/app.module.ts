import { Module } from '@nestjs/common';
import { LeadModule } from './leads/lead.module';
import { PrismaModule } from 'src/infra/database/prisma/prisma.module';

@Module({
  imports: [PrismaModule, LeadModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
