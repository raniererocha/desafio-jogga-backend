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

@Injectable()
export class PrismaLeadRepository implements ILeadRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(entity: LeadEntity) {
    try {
      const lead = LeadTransform.toDb(entity);

      const response = await this.prisma.lead.create({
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
    const response = await this.prisma.lead.update({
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

    return LeadTransform.fromDb(response);
  }
}
