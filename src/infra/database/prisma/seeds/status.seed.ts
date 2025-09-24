import { PrismaClient } from '@prisma/client';

export async function createInitialStatus(prisma: PrismaClient): Promise<void> {
  await prisma.status.createMany({
    data: [
      {
        id: 1,
        name: 'Novo',
      },
      {
        id: 2,
        name: 'Em Contato',
      },
      {
        id: 3,
        name: 'Convertido',
      },
    ],
    skipDuplicates: true,
  });
}
