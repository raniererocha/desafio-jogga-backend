import { Lead, StatusEnum } from '@prisma/client';
import {
  LeadEntity,
  StatusEnum as EntityStatusEnum,
} from 'src/app/modules/leads/entity/lead.entity';
import { CreatePrismaLeadDto } from '../dto/create-prisma-lead.dto';

export class LeadTransform {
  static fromDb(prismaLead: Lead) {
    const createdLead = new LeadEntity();

    const getEntityStatusFromDb = () => {
      switch (prismaLead.status) {
        case 'CONVERTED':
          return EntityStatusEnum.CONVERTED;
        case 'IN_CONTACT':
          return EntityStatusEnum.IN_CONTACT;
        default:
          return EntityStatusEnum.NEW;
      }
    };
    createdLead.setId(prismaLead.id);
    createdLead.setUuid(prismaLead.uuid);
    createdLead.setName(prismaLead.name);
    createdLead.setEmail(prismaLead.email);
    createdLead.setPhone(prismaLead.phone);
    createdLead.setStatus(getEntityStatusFromDb());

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

  static getLeadStatusFromDb(leadStatus: EntityStatusEnum) {
    switch (leadStatus) {
      case EntityStatusEnum.CONVERTED:
        return StatusEnum.CONVERTED;
      case EntityStatusEnum.IN_CONTACT:
        return StatusEnum.IN_CONTACT;
      default:
        return StatusEnum.NEW;
    }
  }
}
