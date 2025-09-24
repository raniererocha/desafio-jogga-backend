import { PrismaClient } from '@prisma/client';
import { createInitialStatus } from './status.seed';
const prisma = new PrismaClient();
async function main() {
  await createInitialStatus(prisma);
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async () => {
    await prisma.$disconnect();
    process.exit(1);
  });
