import prisma from '../lib/database';

export const getUserById = async (id: string) => {
  return prisma.user.findUnique({ where: { id } });
};

export const createUser = async (name: string, email: string, passwordHash: string) => {
  return prisma.user.create({
    data: {
      name,
      email,
      passwordHash,
    },
  });
};