import path from 'node:path';
import type { PrismaConfig } from 'prisma';
import 'dotenv/config';

export default {
  schema: path.resolve(__dirname, 'src/infra/database/prisma/schema.prisma'),

  migrations: {
    path: path.resolve(__dirname, 'src/infra/database/prisma/migrations'),
    seed: 'ts-node src/infra/database/prisma/seeds/database.ts',
  },
} satisfies PrismaConfig;
