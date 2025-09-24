/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/restrict-template-expressions */

import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { ILeadRepository } from 'src/app/modules/leads/repository/lead.repository';
import { PrismaService } from '../prisma.service';
import { LeadTransform } from '../transformers/lead.transform';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { LeadEntity } from 'src/app/modules/leads/entity/lead.entity';
import { LeadStatusEnum } from 'src/app/modules/leads/enum/lead-status.enum';
import { LeadHistoryActionEnum } from 'src/app/modules/leads/enum/lead-history-action.enum';
import { LeadHistoryTransform } from '../transformers/leadHistory.transform';

@Injectable()
export class PrismaLeadRepository implements ILeadRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(entity: LeadEntity) {
    try {
      const lead = LeadTransform.toDb(entity);

      const response = await this.prisma.$transaction(async (tx) => {
        const response = await tx.lead.create({
          data: {
            name: lead.name,
            email: lead.email,
            phone: lead.phone,
            slug: lead.slug,
            statusId: 1,
          },
          include: {
            status: true,
          },
        });

        await tx.leadHistory.create({
          data: {
            leadId: response.id,
            action: LeadHistoryActionEnum.CREATED,
          },
        });
        return response;
      });

      return LeadTransform.fromDb(response);
    } catch (error) {
      if (error instanceof PrismaClientKnownRequestError) {
        // Erro de violação de restrição (ex: e-mail duplicado)
        if (error.code === 'P2002') {
          throw new ConflictException({
            statusCode: 409,
            message: 'Erro ao criar o lead.',
            errors: {
              field: error.meta?.target,
              message: `O ${error.meta?.target} já existe.`,
            },
          });
        }
      }

      // Para todos os outros erros não tratados, retorne um erro genérico
      throw new InternalServerErrorException({
        statusCode: 500,
        message: 'Ocorreu um erro interno no servidor.',
        errors: (error as Error).message,
      });
    }
  }

  async list(
    perPage: number,
    page: number,
    search: string | undefined,
    status: number | undefined
  ) {
    const total = await this.prisma.lead.count({
      where: {
        ...(search ? { slug: { contains: search, mode: 'insensitive' } } : {}),
        ...(status ? { statusId: status } : {}),
      },
    });
    const list = await this.prisma.lead.findMany({
      where: {
        ...(search ? { slug: { contains: search, mode: 'insensitive' } } : {}),
        ...(status ? { statusId: status } : {}),
      },
      include: {
        status: true,
      },
      orderBy: {
        id: 'desc',
      },
      take: perPage,
      skip: (page - 1) * perPage,
    });
    return {
      page,
      total: Math.ceil(total / perPage),
      data: list.map((response) => LeadTransform.fromDb(response)),
    };
  }

  async changeLeadStatus(leadUuid: string, leadStatus: LeadStatusEnum) {
    const response = await this.prisma.$transaction(async (tx) => {
      const oldLeadStatus = await tx.lead.findFirst({
        where: {
          uuid: leadUuid,
        },
        select: {
          status: { select: { name: true } },
        },
      });
      const response = await tx.lead.update({
        where: {
          uuid: leadUuid,
        },
        data: {
          statusId: leadStatus,
        },
        include: {
          status: true,
        },
      });

      await tx.leadHistory.create({
        data: {
          leadId: response.id,
          action: LeadHistoryActionEnum.STATUS_CHANGED,
          from: oldLeadStatus?.status.name,
          to: response.status.name,
        },
      });

      return response;
    });

    return LeadTransform.fromDb(response);
  }

  async listLastUpdates() {
    const lastFiveUpdates = await this.prisma.leadHistory.findMany({
      orderBy: {
        id: 'desc',
      },
      include: {
        lead: {
          select: {
            uuid: true,
            name: true,
          },
        },
      },
      take: 5,
    });

    return lastFiveUpdates.map((historic) =>
      LeadHistoryTransform.fromDb(historic)
    );
  }

  async countLeadsStatus() {
    const response = await this.prisma.status.findMany({
      select: {
        id: true,
        name: true,
        _count: {
          select: {
            leads: true,
          },
        },
      },
    });
    const formattedValues = response.map((status) => ({
      id: status.id,
      name: status.name,
      count: status._count.leads,
    }));
    return formattedValues;
  }
}
