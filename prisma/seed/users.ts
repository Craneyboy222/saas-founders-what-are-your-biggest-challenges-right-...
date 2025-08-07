import { PrismaClient } from '@prisma/client';

export async function seedUsers(prisma: PrismaClient) {
  await prisma.user.createMany({
    data: [
      { name: 'Alice', email: 'alice@example.com', passwordHash: 'hashedpassword1' },
      { name: 'Bob', email: 'bob@example.com', passwordHash: 'hashedpassword2' }
    ],
    skipDuplicates: true
  });
}