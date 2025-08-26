import { PrismaClient } from '@prisma/client';

export async function seedUsers(prisma: PrismaClient) {
  await prisma.users.createMany({
    data: [
      { username: 'john_doe', password_hash: 'hashed_password_1', email: 'john@example.com' },
      { username: 'jane_doe', password_hash: 'hashed_password_2', email: 'jane@example.com' }
    ]
  });
}