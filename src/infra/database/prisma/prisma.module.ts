import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { PrismaLeadRepository } from './repository/lead.repository';

@Global()
@Module({
  providers: [
    PrismaService,
    {
      provide: 'ILeadRepository',
      useClass: PrismaLeadRepository,
    },
  ],
  exports: [
    {
      provide: 'ILeadRepository',
      useClass: PrismaLeadRepository,
    },
  ],
})
export class PrismaModule {}
