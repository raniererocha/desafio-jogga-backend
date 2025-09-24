import { Prisma } from '@prisma/client';
import { LeadEntity } from 'src/app/modules/leads/entity/lead.entity';
import { CreatePrismaLeadDto } from '../dto/create-prisma-lead.dto';
import { StatusTransform } from './status.transform';

type LeadsWithStatus = Prisma.LeadGetPayload<{
  include: { status: true };
}>;
export class LeadTransform {
  static fromDb(prismaLead: LeadsWithStatus) {
    const createdLead = new LeadEntity();

    createdLead.setId(prismaLead.id);
    createdLead.setUuid(prismaLead.uuid);
    createdLead.setName(prismaLead.name);
    createdLead.setEmail(prismaLead.email);
    createdLead.setPhone(prismaLead.phone);

    const prismaStatus = prismaLead.status;
    if (prismaStatus) {
      createdLead.setStatus(StatusTransform.fromDb(prismaStatus));
    }

    return createdLead;
  }
  static toDb(entity: LeadEntity): CreatePrismaLeadDto {
    return {
      email: entity.getEmail(),
      name: entity.getName(),
      phone: entity.getPhone(),
      slug: entity.getSlug(),
    };
  }
}
