import { PrismaClient } from '@prisma/client';

export async function seedProducts(prisma: PrismaClient) {
  await prisma.family.createMany({
    data: [
      { name: 'Doe Family' },
      { name: 'Smith Family' }
    ]
  });
}