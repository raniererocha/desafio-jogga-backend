import { Prisma } from '@prisma/client';
import { HistoryEntity } from 'src/app/modules/leads/entity/history.entity';
import { LeadHistoryActionEnum } from 'src/app/modules/leads/enum/lead-history-action.enum';

type LeadHistoryWithLeadName = Prisma.LeadHistoryGetPayload<{
  include: {
    lead: {
      select: {
        uuid: true;
        name: true;
      };
    };
  };
}>;

export class LeadHistoryTransform {
  static fromDb(prismaLeadHistory: LeadHistoryWithLeadName) {
    const action = prismaLeadHistory.action as LeadHistoryActionEnum;
    const text =
      action === LeadHistoryActionEnum.CREATED
        ? `Novo Lead "${prismaLeadHistory.lead.name.split(' ')[0]}" foi criado!`
        : `O status do lead "${prismaLeadHistory.lead.name.split(' ')[0]}" foi alterado de ${prismaLeadHistory.from} para ${prismaLeadHistory.to}`;
    const newHistoric = new HistoryEntity();
    newHistoric.setId(prismaLeadHistory.id);
    newHistoric.setAction(text);
    newHistoric.setCreatedAt(prismaLeadHistory.createdAt);
    newHistoric.setUpdatedAt(prismaLeadHistory.updatedAt);
    newHistoric.setDeletedAt(prismaLeadHistory.deletedAt);

    return newHistoric;
  }
}
